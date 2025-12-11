import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export default function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    privacyAccepted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.firstName.trim()) {
      toast({
        title: "First Name Required",
        description: "Please enter your first name.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.lastName.trim()) {
      toast({
        title: "Last Name Required",
        description: "Please enter your last name.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.email.trim()) {
      toast({
        title: "Email Required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.subject.trim()) {
      toast({
        title: "Subject Required",
        description: "Please enter a subject.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.message.trim()) {
      toast({
        title: "Message Required",
        description: "Please enter your message.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.privacyAccepted) {
      toast({
        title: "Privacy Policy Required",
        description: "Please accept the Privacy Policy to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Parse response as JSON
      let data;
      const contentType = response.headers.get("content-type");
      const text = await response.text();

      // Try to parse as JSON
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        // If parsing fails, it's not JSON
        console.error(
          "Failed to parse response as JSON. Response:",
          text.substring(0, 200)
        );
        console.error("Content-Type:", contentType);
        console.error("Status:", response.status);

        if (response.status === 404) {
          throw new Error(
            "Contact form endpoint not found. Please check server configuration."
          );
        } else if (response.status >= 500) {
          throw new Error("Server error. Please try again later.");
        } else {
          throw new Error("Server returned an invalid response format.");
        }
      }

      // Check if response indicates an error
      if (!response.ok) {
        throw new Error(data.error || data.details || "Failed to send message");
      }

      toast({
        title: "Message sent!",
        description: data.message || "We'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        subject: "",
        message: "",
        privacyAccepted: false,
      });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* First Name and Last Name - Side by Side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Input
            placeholder="First Name"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            required
            className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
            data-testid="input-first-name"
          />
        </div>
        <div className="space-y-2">
          <Input
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            required
            className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
            data-testid="input-last-name"
          />
        </div>
      </div>

      {/* Email Address */}
      <div className="space-y-2">
        <Input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
          data-testid="input-email"
        />
      </div>

      {/* Company */}
      <div className="space-y-2">
        <Input
          placeholder="Company"
          value={formData.company}
          onChange={(e) =>
            setFormData({ ...formData, company: e.target.value })
          }
          className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
          data-testid="input-company"
        />
      </div>

      {/* Subject */}
      <div className="space-y-2">
        <Input
          placeholder="Subject"
          value={formData.subject}
          onChange={(e) =>
            setFormData({ ...formData, subject: e.target.value })
          }
          required
          className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
          data-testid="input-subject"
        />
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Textarea
          placeholder="Message"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          required
          rows={6}
          className="resize-none bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
          data-testid="input-message"
        />
      </div>

      {/* Privacy Policy Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={formData.privacyAccepted}
          onCheckedChange={(checked) =>
            setFormData({ ...formData, privacyAccepted: checked === true })
          }
          className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary mt-1"
        />
        <Label
          htmlFor="privacy"
          className="text-sm text-foreground cursor-pointer leading-relaxed"
        >
          I agree to the{" "}
          <a
            href="#"
            className="underline hover:text-primary transition-colors"
          >
            Privacy Policy
          </a>
        </Label>
      </div>

      {/* Send Button and Attachment */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="px-8 h-12 text-base font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          data-testid="button-submit"
        >
          {isSubmitting ? "Sending..." : "Send a message"}
        </Button>
      </div>
    </form>
  );
}
