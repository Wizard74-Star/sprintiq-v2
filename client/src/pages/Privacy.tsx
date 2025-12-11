import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Lock, Eye, FileText } from "lucide-react";
import privacyHero from "@assets/generated_images/privacy.jpg";

export default function Privacy() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const sections = [
    { id: "introduction", title: "Introduction", icon: FileText },
    { id: "information", title: "Information We Collect", icon: Eye },
    { id: "usage", title: "How We Use Your Information", icon: Lock },
    { id: "ai", title: "AI and Data Usage", icon: Shield },
    { id: "sharing", title: "Information Sharing", icon: FileText },
    { id: "security", title: "Data Security", icon: Shield },
    { id: "retention", title: "Data Retention", icon: Lock },
    { id: "cookies", title: "Cookies and Tracking", icon: Eye },
    { id: "third-party", title: "Third-Party Services", icon: FileText },
    { id: "transfers", title: "International Transfers", icon: Lock },
    { id: "children", title: "Children's Privacy", icon: Shield },
    { id: "rights", title: "Your Privacy Rights", icon: Eye },
    { id: "changes", title: "Changes to Policy", icon: FileText },
    { id: "contact", title: "Contact Us", icon: FileText },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={privacyHero}
            alt="Privacy and security background"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent animate-gradient"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => {
            const width =
              typeof window !== "undefined" ? window.innerWidth : 1920;
            const height =
              typeof window !== "undefined" ? window.innerHeight : 1080;
            return (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/20 rounded-full"
                initial={{
                  x: Math.random() * width,
                  y: Math.random() * height,
                }}
                animate={{
                  y: [null, Math.random() * height],
                  x: [null, Math.random() * width],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-8 sm:py-12 md:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
              data-testid="text-page-title"
            >
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-3 sm:mb-4 px-4">
              Your privacy and data security are our top priorities
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Last updated: November 11, 2025
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Content Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Table of Contents - Sticky Sidebar */}
            <div className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-24">
                <div className="bg-card border rounded-lg p-4 sm:p-6 shadow-sm">
                  <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Table of Contents
                  </h3>
                  <nav className="space-y-1.5 sm:space-y-2">
                    {sections.map((section, index) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className="w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors flex items-center gap-2 group"
                        >
                          <Icon className="h-3 w-3 sm:h-4 sm:w-4 opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                          <span className="truncate">
                            {index + 1}. {section.title}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none prose-headings:scroll-mt-24 prose-p:text-sm sm:prose-p:text-base md:prose-p:text-lg prose-ul:text-sm sm:prose-ul:text-base md:prose-ul:text-lg prose-li:text-sm sm:prose-li:text-base md:prose-li:text-lg">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2
                    id="introduction"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    1. Introduction
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    At SprintiQ.ai ("we", "our", or "us"), we are committed to
                    protecting your privacy and ensuring the security of your
                    personal information. This Privacy Policy explains how we
                    collect, use, disclose, and safeguard your information when
                    you use our AI-native agile planning and story generation
                    platform.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    This policy applies to all users of our website, mobile
                    applications, and services (collectively, the "Service"). By
                    using our Service, you consent to the data practices
                    described in this policy.
                  </p>

                  <h2
                    id="information"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    2. Information We Collect
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We collect several types of information to provide and
                    improve our Service:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Personal Information
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Name and email address when you create an account</li>
                    <li>Company name and job title</li>
                    <li>
                      Payment information (processed securely by our payment
                      providers)
                    </li>
                    <li>Profile information and preferences</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Usage Information
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>How you interact with our Service</li>
                    <li>Features you use and pages you visit</li>
                    <li>Performance data and error logs</li>
                    <li>Device information and browser type</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Content Information
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>User stories and project requirements you input</li>
                    <li>AI-generated content and your feedback on it</li>
                    <li>Project data and team collaboration information</li>
                    <li>Integration data from connected platforms</li>
                  </ul>

                  <h2
                    id="usage"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    3. How We Use Your Information
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We use the collected information for the following purposes:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Service Provision
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Provide and maintain our AI-Native story generation
                      service
                    </li>
                    <li>Process your requests and generate user stories</li>
                    <li>Manage your account and subscription</li>
                    <li>Provide customer support and respond to inquiries</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Service Improvement
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Improve our AI models and algorithms</li>
                    <li>Analyze usage patterns to enhance user experience</li>
                    <li>Develop new features and functionality</li>
                    <li>Conduct research and analytics</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Communication
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Send important service updates and notifications</li>
                    <li>Provide technical support and assistance</li>
                    <li>Send marketing communications (with your consent)</li>
                    <li>
                      Respond to legal requests and compliance requirements
                    </li>
                  </ul>

                  <h2
                    id="ai"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    4. AI and Data Usage
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Our AI-Native features require careful handling of your
                    data. Here's how we use your information with our AI
                    systems:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    AI Model Training
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We may use aggregated, anonymized data to improve our AI
                      models
                    </li>
                    <li>
                      Your specific project content is never used to train
                      models that serve other customers
                    </li>
                    <li>
                      All personal identifiers are removed before any training
                      data is used
                    </li>
                    <li>
                      You can opt out of contributing to AI model improvement in
                      your privacy settings
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Content Processing
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Your project requirements are processed to generate
                      relevant user stories
                    </li>
                    <li>
                      We maintain strict data isolation between different
                      customers
                    </li>
                    <li>
                      AI-generated content is created specifically for your use
                      case
                    </li>
                    <li>
                      Your feedback on AI suggestions helps improve future
                      recommendations
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Data Retention
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Your project data is retained for the duration of your
                      account
                    </li>
                    <li>Training data is retained only in anonymized form</li>
                    <li>You can request deletion of your data at any time</li>
                    <li>
                      Data is permanently deleted within 30 days of account
                      closure
                    </li>
                  </ul>

                  <h2
                    id="sharing"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    5. Information Sharing and Disclosure
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We do not sell, trade, or rent your personal information to
                    third parties. We may share your information in the
                    following limited circumstances:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Service Providers
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Cloud hosting and infrastructure providers</li>
                    <li>Payment processing services</li>
                    <li>Customer support and analytics tools</li>
                    <li>Email and communication services</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Legal Requirements
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Comply with applicable laws and regulations</li>
                    <li>Respond to legal requests and court orders</li>
                    <li>Protect our rights, property, and safety</li>
                    <li>Investigate potential violations of our terms</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Business Transfers
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      In the event of a merger, acquisition, or sale of assets
                    </li>
                    <li>With your explicit consent for specific purposes</li>
                    <li>To protect against fraud and security threats</li>
                  </ul>

                  <h2
                    id="security"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    6. Data Security
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We implement comprehensive security measures to protect your
                    information:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Technical Safeguards
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>AES-256 encryption for data at rest and in transit</li>
                    <li>Secure HTTPS connections for all communications</li>
                    <li>Multi-factor authentication options</li>
                    <li>Regular security audits and penetration testing</li>
                    <li>Secure API endpoints with rate limiting</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Organizational Measures
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Access controls and role-based permissions</li>
                    <li>Employee security training and background checks</li>
                    <li>Incident response procedures</li>
                    <li>Regular security assessments and updates</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Data Protection
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Automatic backups and disaster recovery</li>
                    <li>Data isolation between customers</li>
                    <li>Secure data centers with physical security</li>
                    <li>Monitoring and alerting systems</li>
                  </ul>

                  <h2
                    id="retention"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    7. Data Retention and Deletion
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We retain your information only as long as necessary to
                    provide our services and comply with legal obligations:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Retention Periods
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Account Data: Retained while your account is active</li>
                    <li>
                      Project Content: Retained until you delete it or close
                      your account
                    </li>
                    <li>
                      Usage Logs: Retained for 12 months for security and
                      analytics
                    </li>
                    <li>
                      Payment Information: Retained as required by financial
                      regulations
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Your Rights
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Access and download your data at any time</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Delete specific projects or your entire account</li>
                    <li>Export your data in portable formats</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Deletion Process
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Account deletion requests are processed within 30 days
                    </li>
                    <li>Data is permanently removed from our systems</li>
                    <li>Backup data is deleted within 90 days</li>
                    <li>
                      You will receive confirmation when deletion is complete
                    </li>
                  </ul>

                  <h2
                    id="cookies"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    8. Cookies and Tracking Technologies
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We use cookies and similar technologies to enhance your
                    experience and analyze service usage:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Types of Cookies
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Essential Cookies: Required for basic service
                      functionality
                    </li>
                    <li>
                      Performance Cookies: Help us understand how you use our
                      service
                    </li>
                    <li>
                      Functional Cookies: Remember your preferences and settings
                    </li>
                    <li>
                      Analytics Cookies: Provide insights into service usage
                      patterns
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Third-Party Services
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Google Analytics for website analytics</li>
                    <li>Stripe for payment processing</li>
                    <li>Intercom for customer support</li>
                    <li>Cloudflare for security and performance</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Cookie Management
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      You can control cookies through your browser settings
                    </li>
                    <li>
                      Essential cookies cannot be disabled as they're required
                      for service operation
                    </li>
                    <li>
                      Disabling certain cookies may affect service functionality
                    </li>
                    <li>
                      We provide cookie preferences in your account settings
                    </li>
                    <li>You can manage your cookie preferences</li>
                  </ul>

                  <h2
                    id="third-party"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    9. Third-Party Services and Integrations
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Our service integrates with various third-party platforms
                    and services:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Project Management Platforms
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Jira, Azure DevOps, Linear, Asana, GitHub Issues</li>
                    <li>ClickUp, Trello, Monday.com, and others</li>
                    <li>Data shared only with your explicit authorization</li>
                    <li>
                      Integration tokens are encrypted and securely stored
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Service Providers
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>AWS for cloud infrastructure and hosting</li>
                    <li>OpenAI for AI model services</li>
                    <li>Stripe for payment processing</li>
                    <li>SendGrid for email communications</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Data Protection
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      All third-party services are vetted for security
                      compliance
                    </li>
                    <li>
                      Data processing agreements are in place where required
                    </li>
                    <li>
                      We monitor third-party service security and compliance
                    </li>
                    <li>You can disconnect integrations at any time</li>
                  </ul>

                  <h2
                    id="transfers"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    10. International Data Transfers
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Your data may be transferred to and processed in countries
                    other than your own:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Data Locations
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Primary data centers located in the United States</li>
                    <li>Backup and disaster recovery in multiple regions</li>
                    <li>CDN services distributed globally for performance</li>
                    <li>
                      Third-party services may be located in various countries
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Legal Framework
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Compliance with GDPR for EU residents</li>
                    <li>
                      Standard Contractual Clauses for international transfers
                    </li>
                    <li>Adequacy decisions where applicable</li>
                    <li>Local data protection laws compliance</li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Your Rights
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Right to know where your data is processed</li>
                    <li>Right to request data transfer to another service</li>
                    <li>
                      Right to lodge complaints with supervisory authorities
                    </li>
                    <li>
                      Right to compensation for data protection violations
                    </li>
                  </ul>

                  <h2
                    id="children"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    11. Children's Privacy
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Our Service is not intended for children under the age of
                    13:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We do not knowingly collect personal information from
                      children under 13
                    </li>
                    <li>
                      If we become aware that we have collected such
                      information, we will delete it immediately
                    </li>
                    <li>
                      Parents or guardians should contact us if they believe
                      their child has provided personal information
                    </li>
                    <li>
                      Our Service is designed for business and professional use
                    </li>
                  </ul>

                  <h2
                    id="rights"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    12. Your Privacy Rights
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Depending on your location, you may have the following
                    privacy rights:
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Access and Control
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Right to Access: Request a copy of your personal
                      information
                    </li>
                    <li>
                      Right to Rectification: Correct inaccurate or incomplete
                      information
                    </li>
                    <li>
                      Right to Erasure: Request deletion of your personal
                      information
                    </li>
                    <li>
                      Right to Portability: Receive your data in a portable
                      format
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Processing Control
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Right to Restrict Processing: Limit how we use your
                      information
                    </li>
                    <li>
                      Right to Object: Object to certain types of processing
                    </li>
                    <li>
                      Right to Withdraw Consent: Withdraw consent for processing
                    </li>
                    <li>
                      Right to Data Portability: Transfer your data to another
                      service
                    </li>
                  </ul>

                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Automated Decision Making
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Right to human review of automated decisions</li>
                    <li>Right to contest automated processing results</li>
                    <li>Right to explanation of how decisions are made</li>
                    <li>Right to opt out of automated processing</li>
                  </ul>

                  <h2
                    id="changes"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    13. Changes to This Privacy Policy
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We may update this Privacy Policy from time to time to
                    reflect changes in our practices or applicable laws:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We will notify you of material changes via email or in-app
                      notification
                    </li>
                    <li>
                      Minor changes will be posted on this page with an updated
                      date
                    </li>
                    <li>
                      Continued use of our Service after changes constitutes
                      acceptance
                    </li>
                    <li>
                      You can review the current policy at any time on this page
                    </li>
                  </ul>

                  <h2
                    id="contact"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    14. Contact Us
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    If you have any questions about this Privacy Policy or our
                    data practices, please contact us:
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    Contact Information
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Email: support@sprintiq.ai
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Support: support@sprintiq.ai
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    We will respond to your inquiry within 30 days and provide
                    any requested information or assistance.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
