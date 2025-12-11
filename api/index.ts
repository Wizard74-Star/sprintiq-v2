import "dotenv/config";
import express, { type Request, Response, NextFunction } from "express";
import type { Express } from "express";
import { createServer } from "http";
import { storage } from "../server/storage";
import { supabase } from "../server/supabase";
import { Resend } from "resend";

const app = express();

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown
  }
}

app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      console.log(logLine);
    }
  });

  next();
});

// Register routes directly (adapted from server/routes.ts)
async function registerRoutes(app: Express) {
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
        .is("deleted_at", null)
        .order("post_date", { ascending: false });

      if (search && search.trim()) {
        const searchTerm = search.trim();
        const searchPattern = `%${searchTerm}%`;
        const orCondition = `title.ilike.${searchPattern},description.ilike.${searchPattern},category.ilike.${searchPattern}`;
        query = query.or(orCondition);
      }

      if (filter && filter !== "All") {
        query = query.eq("category", filter);
      }

      query = query.range(offset, offset + limit - 1);

      const { data, error, count } = await query;

      if (error) {
        console.error("Error fetching blogs:", error);
        return res.status(500).json({
          error: error.message || "Unknown error",
          code: error.code,
          details: "Failed to fetch from insights table.",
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

  // Blog API endpoint - Get single blog by ID
  app.get("/api/blogs/:id", async (req, res) => {
    try {
      const blogId = req.params.id;

      if (!blogId) {
        return res.status(400).json({ error: "Blog ID is required" });
      }

      let { data, error } = await supabase
        .from("insights")
        .select("*")
        .eq("insight_id", blogId)
        .is("deleted_at", null)
        .single();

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

  // Contact Form API endpoint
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

      if (!firstName || !lastName || !email || !subject || !message) {
        return res.status(400).json({
          error: "Missing required fields",
          details: "First name, last name, email, subject, and message are required",
        });
      }

      if (!privacyAccepted) {
        return res.status(400).json({
          error: "Privacy policy not accepted",
          details: "You must agree to the Privacy Policy to submit the form",
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: "Invalid email format",
        });
      }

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

      const resendApiKey = process.env.RESEND_API_KEY;
      if (!resendApiKey) {
        console.error("RESEND_API_KEY is not set in environment variables");
        return res.status(500).json({
          error: "Email service not configured",
          details: "Please contact the administrator",
        });
      }

      const resend = new Resend(resendApiKey);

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

      return res
        .status(200)
        .setHeader("Content-Type", "application/json")
        .json({
          success: true,
          message: "Message sent successfully.",
        });
    } catch (error) {
      console.error("Error in /api/contact:", error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : "Internal server error",
        details: "An unexpected error occurred while processing your request",
      });
    }
  });
}

// Initialize routes
let appInitialized = false;
let initPromise: Promise<void> | null = null;

async function initializeApp() {
  if (appInitialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await registerRoutes(app);

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";

      res.status(status).json({ message });
      console.error(err);
    });

    appInitialized = true;
  })();

  return initPromise;
}

// Export the handler for Vercel
// Vercel serverless functions expect (req, res) signature
export default async function handler(req: Request, res: Response) {
  await initializeApp();
  
  // Handle the request with Express app
  return new Promise<void>((resolve, reject) => {
    app(req, res, (err?: any) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

