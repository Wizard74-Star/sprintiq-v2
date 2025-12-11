import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { supabase } from "./supabase";
import { Resend } from "resend";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Blog API endpoint - Get all blogs from insights table
  app.get("/api/blogs", async (req, res) => {
    try {
      const search = req.query.search as string | undefined;
      const filter = req.query.filter as string | undefined;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 6;
      const offset = (page - 1) * limit;

      let query = supabase
        .from("insights")
        .select("*", { count: "exact" })
        .is("deleted_at", null) // Filter out soft-deleted items
        .order("post_date", { ascending: false });

      // Apply search filter
      if (search && search.trim()) {
        const searchTerm = search.trim();
        const searchPattern = `%${searchTerm}%`;
        console.log("Search term:", searchTerm);
        console.log("Search pattern:", searchPattern);

        // Use or() with proper Supabase PostgREST syntax
        // Format: column.operator.value,column.operator.value
        // The % wildcards are included in the pattern for ilike queries
        // Note: excerpt field doesn't exist in insights table, only description
        const orCondition = `title.ilike.${searchPattern},description.ilike.${searchPattern},category.ilike.${searchPattern}`;
        console.log("OR condition:", orCondition);
        query = query.or(orCondition);
      }

      // Apply category filter
      if (filter && filter !== "All") {
        query = query.eq("category", filter);
      }

      // Apply pagination
      query = query.range(offset, offset + limit - 1);

      const { data, error, count } = await query;

      if (error) {
        console.error("Error fetching blogs:", error);
        return res.status(500).json({
          error: error.message || "Unknown error",
          code: error.code,
          details: "Failed to fetch from insights table.",
          hint: "Make sure: 1) The insights table exists in Supabase, 2) RLS policies allow read access, 3) The table has the required columns (title, description, post_date, category)",
        });
      }

      res.json({
        blogs: data || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      });
    } catch (error) {
      console.error("Error in /api/blogs:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Internal server error",
        details: "An unexpected error occurred while fetching blogs",
      });
    }
  });

  // Blog API endpoint - Get latest blog
  app.get("/api/blogs/latest", async (req, res) => {
    try {
      const { data, error } = await supabase
        .from("insights")
        .select("*")
        .is("deleted_at", null)
        .eq("published", true)
        .order("post_date", { ascending: false })
        .limit(1)
        .single();

      if (error) {
        console.error("Error fetching latest blog:", error);
        if (error.code === "PGRST116") {
          return res.status(404).json({ error: "No blog found" });
        }
        return res.status(500).json({
          error: error.message,
          details: "Failed to fetch latest blog from insights table",
        });
      }

      if (!data) {
        return res.status(404).json({ error: "No blog found" });
      }

      res.json({ blog: data });
    } catch (error) {
      console.error("Error in /api/blogs/latest:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Internal server error",
      });
    }
  });

  // Blog API endpoint - Get single blog by ID from insights table
  app.get("/api/blogs/:id", async (req, res) => {
    try {
      const blogId = req.params.id;

      if (!blogId) {
        return res.status(400).json({ error: "Blog ID is required" });
      }

      // Try to find by insight_id first (primary key for insights table)
      // Filter out soft-deleted items
      let { data, error } = await supabase
        .from("insights")
        .select("*")
        .eq("insight_id", blogId)
        .is("deleted_at", null)
        .single();

      // If not found by insight_id, try id column
      if (error && error.code === "PGRST116") {
        const result = await supabase
          .from("insights")
          .select("*")
          .eq("id", blogId)
          .is("deleted_at", null)
          .single();
        data = result.data;
        error = result.error;
      }

      if (error) {
        console.error("Error fetching blog:", error);
        if (error.code === "PGRST116") {
          // No rows returned
          return res.status(404).json({ error: "Blog not found" });
        }
        return res.status(500).json({
          error: error.message,
          details: "Failed to fetch from insights table",
        });
      }

      if (!data) {
        return res.status(404).json({ error: "Blog not found" });
      }

      res.json({ blog: data });
    } catch (error) {
      console.error("Error in /api/blogs/:id:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Internal server error",
      });
    }
  });

  // Contact Form API endpoint - Send email via Resend and save to Supabase
  app.post("/api/contact", async (req, res) => {
    try {
      const {
        firstName,
        lastName,
        email,
        company,
        subject,
        message,
        privacyAccepted,
      } = req.body;

      // Validate required fields
      if (!firstName || !lastName || !email || !subject || !message) {
        return res.status(400).json({
          error: "Missing required fields",
          details:
            "First name, last name, email, subject, and message are required",
        });
      }

      // Validate privacy policy acceptance
      if (!privacyAccepted) {
        return res.status(400).json({
          error: "Privacy policy not accepted",
          details: "You must agree to the Privacy Policy to submit the form",
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: "Invalid email format",
        });
      }

      // Save to Supabase
      const { error: dbError } = await supabase
        .from("contact_messages")
        .insert([
          {
            first_name: firstName,
            last_name: lastName,
            email,
            company: company || null,
            subject,
            message,
          },
        ]);

      if (dbError) {
        console.error("Error saving to Supabase:", dbError);
        return res.status(500).json({
          error: "Failed to save message to database",
          details: dbError.message || "Database error occurred",
        });
      }

      // Initialize Resend
      const resendApiKey = process.env.RESEND_API_KEY;
      if (!resendApiKey) {
        console.error("RESEND_API_KEY is not set in environment variables");
        return res.status(500).json({
          error: "Email service not configured",
          details: "Please contact the administrator",
        });
      }

      const resend = new Resend(resendApiKey);

      // Send email via Resend (matching origin route format)
      const { error: emailError } = await resend.emails.send({
        from: "SprintiQ Contact <no-reply@sprintiq.ai>",
        to: ["support@sprintiq.ai"],
        subject: `[Contact Form] ${subject}`,
        replyTo: email,
        text: `Name: ${firstName} ${lastName}\nEmail: ${email}${
          company ? `\nCompany: ${company}` : ""
        }\n\nMessage:\n${message}`,
      });

      if (emailError) {
        console.error("Error sending email via Resend:", emailError);
        return res.status(500).json({
          error: "Failed to send email",
          details: emailError.message || "Unknown error occurred",
        });
      }

      console.log("Contact form submitted and email sent successfully");

      // Return JSON with proper content-type header
      return res
        .status(200)
        .setHeader("Content-Type", "application/json")
        .json({
          success: true,
          message: "Message sent successfully.",
        });
    } catch (error) {
      console.error("Error in /api/contact:", error);
      // Ensure we always return JSON, even for unexpected errors
      return res.status(500).json({
        error: error instanceof Error ? error.message : "Internal server error",
        details: "An unexpected error occurred while processing your request",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
