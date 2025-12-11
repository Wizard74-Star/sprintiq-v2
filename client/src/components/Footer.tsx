import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Twitter,
  Linkedin,
  Youtube,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SiMedium } from "react-icons/si";
import logoImage from "@assets/sprintiq-logo.png";
import { TwitterSvg } from "./svg/social/TwitterSvg";
import { LinkedinSvg } from "./svg/social/LinkedinSvg";
import { FacebookSvg } from "./svg/social/FacebookSvg";
import { InstagramSvg } from "./svg/social/InstagramSvg";
import { MediumSvg } from "./svg/social/MediumSvg";
import { YoutubeSvg } from "./svg/social/YoutubeSvg";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="col-span-1 sm:col-span-2">
            <Link href="/">
              <img
                src={logoImage}
                alt="SprintiQ Logo"
                className="h-8 sm:h-10 w-auto mb-3 sm:mb-4 hover-elevate"
                data-testid="img-footer-logo"
              />
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 pl-0 sm:pl-4">
              AI-native agile planning that eliminates busywork and amplifies
              creativity. Made with 🤍 for agile teams everywhere.
            </p>
            <div className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground pl-0 sm:pl-4">
              <p>
                <a
                  href="mailto:support@sprintiq.ai"
                  className="hover:text-foreground transition-colors break-all"
                  data-testid="footer-email"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />{" "}
                    support@sprintiq.ai
                  </div>
                </a>
              </p>
              <p>
                <a
                  href="tel:+18884425519"
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-phone"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" /> +1
                    (888) 442-5519
                  </div>
                </a>
              </p>
              <p className="max-w-xs">
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 mt-0.5" />
                  <span>107 Spring St, Seattle, WA 98104, United States</span>
                </div>
              </p>
            </div>
            <div className="mt-4 sm:mt-6 space-y-2 flex-col pl-0 sm:pl-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3">
                Social
              </h3>
              <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-twitter"
                >
                  <a
                    href="https://x.com/SprintiQAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <TwitterSvg color="#404040" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-linkedin"
                >
                  <a
                    href="https://www.linkedin.com/company/sprintiq-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedinSvg color="#404040" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-facebook"
                >
                  <a
                    href="https://www.facebook.com/SprintiQ/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <FacebookSvg color="#404040" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-instagram"
                >
                  <a
                    href="https://www.instagram.com/sprintiq.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <InstagramSvg color="#404040" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-medium"
                >
                  <a
                    href="https://sprintiq.medium.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Medium Blog"
                  >
                    <MediumSvg color="#404040" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-social-youtube"
                >
                  <a
                    href="https://www.youtube.com/@SprintiQAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <YoutubeSvg color="#404040" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Product
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/features"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-features"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/use-cases"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-use-cases"
                >
                  Use Cases
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Company
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Resources
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/faq"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-faq"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-support"
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3">
              Legal
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="footer-link-terms"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-center md:justify-end items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-right">
              © 2025 SprintiQ. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
