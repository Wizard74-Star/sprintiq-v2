import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { TwitterSvg } from "@/components/svg/social/TwitterSvg";
import { LinkedinSvg } from "@/components/svg/social/LinkedinSvg";
import { FacebookSvg } from "@/components/svg/social/FacebookSvg";
import { InstagramSvg } from "@/components/svg/social/InstagramSvg";
import { MediumSvg } from "@/components/svg/social/MediumSvg";
import { YoutubeSvg } from "@/components/svg/social/YoutubeSvg";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle speckles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/50 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <section className="relative py-8 sm:py-12 md:py-16 lg:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16">
            {/* Left Section - Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
                Get in Touch
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 md:mb-12">
                We'd love to talk about how we can help you.
              </p>

              {/* Contact Details */}
              <div className="space-y-4 sm:space-y-5 md:space-y-6 mb-6 sm:mb-8">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <a
                    href="mailto:support@sprintiq.ai"
                    className="text-sm sm:text-base text-foreground hover:text-primary transition-colors break-all"
                    data-testid="text-email"
                  >
                    support@sprintiq.ai
                  </a>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <p
                    className="text-sm sm:text-base text-foreground"
                    data-testid="text-address"
                  >
                    107 Spring St, Seattle, WA 98104, United States
                  </p>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <a
                    href="tel:+15551234567"
                    className="text-sm sm:text-base text-foreground hover:text-primary transition-colors"
                    data-testid="text-phone"
                  >
                    +1 (888) 442-5519
                  </a>
                </div>
              </div>

              {/* Dashed Separator */}
              <div className="border-t border-dashed border-border my-6 sm:my-8"></div>

              {/* Follow Us Section */}
              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 sm:mb-4">
                  FOLLOW US
                </h3>
                <div className="flex gap-4 sm:gap-6 md:gap-8 flex-wrap">
                  <a
                    href="https://x.com/SprintiQAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <TwitterSvg color="currentColor" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/sprintiq-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <LinkedinSvg color="currentColor" />
                  </a>
                  <a
                    href="https://www.facebook.com/SprintiQ/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <FacebookSvg color="currentColor" />
                  </a>
                  <a
                    href="https://www.instagram.com/sprintiq.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <InstagramSvg color="currentColor" />
                  </a>
                  <a
                    href="https://sprintiq.medium.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <MediumSvg color="currentColor" />
                  </a>
                  <a
                    href="https://www.youtube.com/@SprintiQAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors w-5 h-5 sm:w-6 sm:h-6 flex items-center"
                  >
                    <YoutubeSvg color="currentColor" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Section - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center"
            >
              <Card className="w-full bg-gradient-to-br from-background via-card to-muted/30 border-2 border-border shadow-2xl">
                <CardContent className="p-4 sm:p-6 md:p-8 lg:p-10">
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
