import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FileText,
  Layers,
  UserCheck,
  FlaskConical,
  Shield,
  Plug,
  Lock,
  Cpu,
  RefreshCw,
  UserX,
  AlertTriangle,
  Scale,
  MessageCircle,
  Gavel,
  BookOpen,
  PenSquare,
  Info,
  Rocket,
  History,
} from "lucide-react";
import termsHero from "@assets/generated_images/terms.jpg";

export default function Terms() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const sections = [
    { id: "acceptance", title: "Acceptance of Terms", icon: FileText },
    { id: "service", title: "Description of Service", icon: Layers },
    {
      id: "eligibility",
      title: "Eligibility and Account Registration",
      icon: UserCheck,
    },
    {
      id: "beta-plans",
      title: "Beta Program and Subscription Plans",
      icon: FlaskConical,
    },
    { id: "acceptable-use", title: "Acceptable Use Policy", icon: Shield },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      icon: PenSquare,
    },
    { id: "integrations", title: "Third-Party Integrations", icon: Plug },
    { id: "privacy", title: "Privacy and Data Protection", icon: Lock },
    { id: "ai", title: "AI and Algorithmic Processing", icon: Cpu },
    {
      id: "modifications",
      title: "Service Modifications and Updates",
      icon: RefreshCw,
    },
    { id: "termination", title: "Account Termination", icon: UserX },
    {
      id: "disclaimers",
      title: "Disclaimers and Warranties",
      icon: AlertTriangle,
    },
    { id: "liability", title: "Limitation of Liability", icon: Scale },
    { id: "indemnification", title: "Indemnification", icon: Shield },
    { id: "disputes", title: "Dispute Resolution", icon: MessageCircle },
    { id: "governing-law", title: "Governing Law", icon: Gavel },
    { id: "general", title: "General Provisions", icon: BookOpen },
    { id: "contact", title: "Contact Information", icon: Info },
    {
      id: "beta-provisions",
      title: "Beta Program Specific Provisions",
      icon: Rocket,
    },
    { id: "updates", title: "Updates and Modifications", icon: History },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={termsHero}
            alt="SprintiQ terms background"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent animate-gradient"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>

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
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-3 sm:mb-4 px-4">
              Understand the guidelines governing your use of SprintiQ&apos;s
              AI-native planning platform.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Last updated: June 23, 2025
            </p>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-24">
                <div className="bg-card border rounded-lg p-4 sm:p-6 shadow-sm">
                  <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Table of Contents
                  </h3>
                  <nav className="space-y-1.5 sm:space-y-2 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1 scrollbar-thin">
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

            <div className="lg:col-span-3">
              <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none prose-headings:scroll-mt-24 prose-p:text-sm sm:prose-p:text-base md:prose-p:text-lg prose-ul:text-sm sm:prose-ul:text-base md:prose-ul:text-lg prose-li:text-sm sm:prose-li:text-base md:prose-li:text-lg">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2
                    id="acceptance"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    1. Acceptance of Terms
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Welcome to SprintiQ, an AI-native agile planning and story
                    generation platform operated by SprintiQ
                    (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or
                    &quot;our&quot;). These Terms of Service (&quot;Terms&quot;)
                    govern your use of our website, mobile application, and
                    related services (collectively, the &quot;Service&quot;).
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    By accessing or using SprintiQ, you (&quot;User,&quot;
                    &quot;you,&quot; or &quot;your&quot;) agree to be bound by
                    these Terms and our Privacy Policy. If you do not agree to
                    these Terms, you may not access or use the Service.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    These Terms contain important information about your legal
                    rights, remedies, and obligations, including mandatory
                    arbitration and class action waiver provisions in Section
                    15.
                  </p>

                  <h2
                    id="service"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    2. Description of Service
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    2.1 Platform Overview
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    SprintiQ is a SaaS platform that provides:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      AI-native user story generation using Claude AI technology
                    </li>
                    <li>Intelligent backlog prioritization and management</li>
                    <li>Sprint planning and capacity management tools</li>
                    <li>Story dependency visualization and management</li>
                    <li>
                      Integration with third-party project management platforms
                    </li>
                    <li>Analytics and reporting capabilities</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    2.2 AI-Native Features
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Our Service utilizes artificial intelligence to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Generate user stories based on project requirements</li>
                    <li>
                      Suggest story prioritization based on configurable
                      criteria
                    </li>
                    <li>Estimate story points and complexity</li>
                    <li>Identify potential risks and mitigation strategies</li>
                    <li>
                      Recommend sprint compositions and capacity allocation
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    2.3 Service Availability
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    We strive to maintain 99.9% uptime but do not guarantee
                    uninterrupted service availability. We may temporarily
                    suspend the Service for maintenance, updates, or other
                    operational reasons, providing reasonable notice when
                    possible.
                  </p>

                  <h2
                    id="eligibility"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    3. Eligibility and Account Registration
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    3.1 Eligibility Requirements
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    To use SprintiQ, you must:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Be at least 18 years old or have reached the age of
                      majority in your jurisdiction
                    </li>
                    <li>
                      Have the legal capacity to enter into binding agreements
                    </li>
                    <li>
                      Not be prohibited from using the Service under applicable
                      laws
                    </li>
                    <li>
                      Provide accurate and complete registration information
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    3.2 Account Registration
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      You must create an account to access most features of the
                      Service
                    </li>
                    <li>
                      You are responsible for maintaining the confidentiality of
                      your account credentials
                    </li>
                    <li>
                      You agree to notify us immediately of any unauthorized use
                      of your account
                    </li>
                    <li>
                      You may not share your account or allow others to access
                      the Service through your account
                    </li>
                    <li>
                      You are responsible for all activities that occur under
                      your account
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    3.3 Business and Team Accounts
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Team administrators are responsible for managing user
                      access and permissions
                    </li>
                    <li>
                      Business accounts may have additional terms and
                      requirements
                    </li>
                    <li>
                      Account administrators must ensure all team members comply
                      with these Terms
                    </li>
                  </ul>

                  <h2
                    id="beta-plans"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    4. Beta Program and Subscription Plans
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    4.1 Beta Program Terms
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Beta Program Participation: SprintiQ is currently in Beta
                    testing phase. By participating, you acknowledge:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      The Service is provided on an &quot;as-is&quot; basis for
                      testing and evaluation purposes
                    </li>
                    <li>
                      Beta features may be incomplete, contain bugs, or function
                      differently than described
                    </li>
                    <li>
                      Your feedback and usage data will help us improve the
                      platform for general availability
                    </li>
                    <li>
                      Beta access may be limited and subject to availability
                    </li>
                    <li>
                      We may reset, modify, or discontinue Beta features at any
                      time with notice
                    </li>
                    <li>
                      Beta participants receive early access to new features and
                      priority support
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Service Limitations:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Unlimited stories and projects during Beta period</li>
                    <li>Team size limited to 5 members</li>
                    <li>
                      Full bi-directional integration with Jira and Azure DevOps
                      (import and export)
                    </li>
                    <li>
                      Additional integrations limited to basic export only
                    </li>
                    <li>Enhanced Beta support with priority response times</li>
                    <li>Data export capabilities are available at all times</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    4.2 Beta Pricing and Future Plans
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Pricing:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Free Beta Access: $0/month during Beta period (typically 6
                      months)
                    </li>
                    <li>
                      Beta Features: Unlimited stories and projects, up to 5
                      team members
                    </li>
                    <li>
                      Beta Perks: 30% lifetime discount on future paid plans for
                      Beta participants
                    </li>
                    <li>
                      Early Access: Priority access to new features and
                      integrations
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Post-Beta Service Tiers (planned launch pricing):
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Free Tier: $0 – 30 stories/month, basic features</li>
                    <li>
                      Starter Tier: $19/user/month – 300 stories/month,
                      integrations
                    </li>
                    <li>
                      Professional Tier: $49/user/month – Unlimited stories,
                      advanced AI
                    </li>
                    <li>
                      Enterprise Tier: $99/user/month – Custom features, SSO,
                      dedicated support
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    4.3 Transition from Beta to General Availability
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta to Production Migration:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      All Beta user data will be preserved during transition to
                      general availability
                    </li>
                    <li>
                      Beta users will receive 15 days advance notice before
                      transition
                    </li>
                    <li>
                      Beta participants qualify for lifetime 30% discount on
                      Starter and Professional tiers
                    </li>
                    <li>No credit card required during Beta period</li>
                    <li>
                      Optional upgrade to paid plans available during Beta for
                      additional features
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Post-Beta Billing:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Billing begins only after general availability launch
                    </li>
                    <li>
                      Beta users can continue with Free tier or upgrade to paid
                      plans
                    </li>
                    <li>
                      Annual subscriptions receive additional 15% discount
                    </li>
                    <li>
                      All fees are non-refundable except as required by law
                    </li>
                  </ul>

                  <h2
                    id="acceptable-use"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    5. Acceptable Use Policy
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    5.1 Permitted Uses
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    You may use SprintiQ for:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Creating and managing user stories for software
                      development projects
                    </li>
                    <li>Sprint planning and agile project management</li>
                    <li>Team collaboration and project organization</li>
                    <li>
                      Business purposes consistent with the Service&apos;s
                      intended functionality
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    5.2 Beta-Specific Prohibited Activities
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    In addition to general prohibited activities, Beta users may
                    not:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Share Beta access credentials with non-authorized users
                    </li>
                    <li>
                      Publicly review or benchmark the Service during Beta
                      without prior written consent
                    </li>
                    <li>
                      Use the Service for production or mission-critical
                      applications during Beta
                    </li>
                    <li>
                      Attempt to reverse engineer Beta features or algorithms
                    </li>
                    <li>
                      Share confidential Beta features or roadmap information
                      publicly
                    </li>
                    <li>
                      Use automated tools to stress-test Beta infrastructure
                    </li>
                    <li>Violate Beta user limits of 5 team members</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    5.3 Beta Feedback and Improvement
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Beta users are encouraged to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Provide constructive feedback through in-app feedback
                      tools
                    </li>
                    <li>
                      Report bugs and issues promptly through designated
                      channels
                    </li>
                    <li>Participate in user research sessions and surveys</li>
                    <li>Test new features and provide usability feedback</li>
                    <li>Engage respectfully with the Beta community</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    5.4 Content Standards
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    All content you submit must:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Be accurate and not misleading</li>
                    <li>Not infringe on intellectual property rights</li>
                    <li>
                      Not contain offensive, discriminatory, or inappropriate
                      material
                    </li>
                    <li>Comply with applicable laws and regulations</li>
                    <li>
                      Not include confidential information of third parties
                      without authorization
                    </li>
                  </ul>

                  <h2
                    id="intellectual-property"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    6. Intellectual Property Rights
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    6.1 Our Intellectual Property
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    SprintiQ and all related technology, software, content, and
                    materials are owned by us or our licensors. This includes:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>The SprintiQ platform, software, and algorithms</li>
                    <li>Trademarks, logos, and branding materials</li>
                    <li>AI models, training data, and generated outputs</li>
                    <li>Documentation, tutorials, and support materials</li>
                    <li>All improvements and derivative works</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    6.2 Your Content
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    You retain ownership of content you create or upload
                    (&quot;User Content&quot;), including:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Project information and requirements</li>
                    <li>User stories and acceptance criteria</li>
                    <li>Custom templates and configurations</li>
                    <li>Team and organizational data</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    6.3 License Grants
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    <strong>To You:</strong> We grant you a limited,
                    non-exclusive, non-transferable license to use SprintiQ
                    during your subscription period, subject to these Terms.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    <strong>To Us:</strong> You grant us a worldwide,
                    non-exclusive license to use your User Content to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Provide and improve the Service</li>
                    <li>Generate AI-native recommendations and insights</li>
                    <li>Create aggregated and anonymized analytics</li>
                    <li>Ensure platform security and compliance</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    6.4 AI-Generated Content
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Stories and content generated by our AI features are
                      provided for your use
                    </li>
                    <li>
                      You may edit, modify, and use AI-generated content for
                      your projects
                    </li>
                    <li>
                      We do not claim ownership of specific AI outputs created
                      for your account
                    </li>
                    <li>
                      AI-generated content is provided &quot;as-is&quot; without
                      warranties
                    </li>
                  </ul>

                  <h2
                    id="integrations"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    7. Third-Party Integrations
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    7.1 Platform Integrations
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    SprintiQ integrates with third-party platforms including:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Jira (Atlassian)</li>
                    <li>Azure DevOps (Microsoft)</li>
                    <li>Linear</li>
                    <li>Asana</li>
                    <li>GitHub</li>
                    <li>ClickUp</li>
                    <li>Trello (Atlassian)</li>
                    <li>Monday.com</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    7.2 Third-Party Terms
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Your use of integrated platforms is subject to their
                      respective terms of service
                    </li>
                    <li>
                      We are not responsible for third-party platform
                      availability or functionality
                    </li>
                    <li>
                      Integration features may change based on third-party API
                      modifications
                    </li>
                    <li>
                      You must have valid accounts and permissions for
                      integrated platforms
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    7.3 Beta Integration Limitations
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Platform Integrations: During the Beta period,
                    integrations include:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Jira (Atlassian) – Full bi-directional sync (import and
                      export)
                    </li>
                    <li>
                      Azure DevOps (Microsoft) – Full bi-directional sync
                      (import and export)
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Jira and Azure DevOps Beta Features:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Import existing user stories and work items from connected
                      platforms
                    </li>
                    <li>
                      Export SprintiQ-generated stories to create new
                      issues/work items
                    </li>
                    <li>
                      Real-time sync status monitoring and conflict resolution
                    </li>
                    <li>
                      Field mapping customization for seamless data transfer
                    </li>
                    <li>Bulk operations for efficient data management</li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Post-Beta Integration Roadmap:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Linear, Asana, GitHub, ClickUp, Trello, Monday.com
                      integrations planned for general availability
                    </li>
                    <li>
                      Enhanced integration features based on Beta user feedback
                    </li>
                    <li>
                      Enterprise integrations available with paid plans
                      post-Beta
                    </li>
                    <li>
                      Custom integration development for Enterprise customers
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Integration Disclaimers:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Integration reliability may vary during Beta testing
                    </li>
                    <li>
                      Data sync failures may occur and will be addressed
                      promptly
                    </li>
                    <li>
                      Integration features may change based on user feedback
                    </li>
                    <li>
                      We recommend backing up important data before using Beta
                      integrations
                    </li>
                  </ul>

                  <h2
                    id="privacy"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    8. Privacy and Data Protection
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    8.1 Privacy Policy
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    Our collection, use, and protection of personal information
                    is governed by our Privacy Policy, which is incorporated
                    into these Terms by reference.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    8.2 Data Security
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    We implement industry-standard security measures including:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Encryption of data in transit and at rest</li>
                    <li>Regular security audits and assessments</li>
                    <li>Access controls and authentication measures</li>
                    <li>
                      Incident response and breach notification procedures
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    8.3 Data Location and Transfer
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Your data may be processed and stored in various countries
                    </li>
                    <li>
                      We comply with applicable data protection laws including
                      GDPR and CCPA
                    </li>
                    <li>
                      International data transfers are protected by appropriate
                      safeguards
                    </li>
                    <li>
                      You consent to necessary data transfers for Service
                      provision
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    8.4 Data Retention
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We retain your data as long as your account is active
                    </li>
                    <li>
                      Data may be retained for legitimate business purposes
                      after account termination
                    </li>
                    <li>
                      You may request data deletion subject to legal and
                      operational requirements
                    </li>
                    <li>
                      Aggregated and anonymized data may be retained
                      indefinitely
                    </li>
                  </ul>

                  <h2
                    id="ai"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    9. AI and Algorithmic Processing
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    9.1 AI Technology
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    SprintiQ uses advanced AI technology, including:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Large language models for story generation</li>
                    <li>Machine learning algorithms for prioritization</li>
                    <li>Natural language processing for content analysis</li>
                    <li>Predictive analytics for risk assessment</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    9.2 AI Limitations and Disclaimers
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      AI-generated content is not guaranteed to be accurate or
                      error-free
                    </li>
                    <li>
                      Human review and validation of AI outputs is recommended
                    </li>
                    <li>
                      AI suggestions are advisory and should not replace
                      professional judgment
                    </li>
                    <li>
                      We continuously improve AI models but cannot eliminate all
                      errors
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    9.3 Beta-Specific AI Limitations
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta AI Features: During the Beta period, AI functionality
                    includes:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Unlimited story generation with advanced AI algorithms
                    </li>
                    <li>
                      Intelligent prioritization with customizable weighting
                    </li>
                    <li>Advanced persona-based story generation</li>
                    <li>
                      Automated story point estimation and dependency detection
                    </li>
                    <li>AI-native agile planning and risk assessment</li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta AI Disclaimers:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      AI models are continuously being trained and improved
                      during Beta
                    </li>
                    <li>
                      Story generation quality may vary as we optimize
                      algorithms
                    </li>
                    <li>
                      Beta AI suggestions are for testing and feedback purposes
                      only
                    </li>
                    <li>
                      Production-grade AI features will be available in general
                      release
                    </li>
                    <li>
                      We may reset or modify AI behavior based on Beta feedback
                    </li>
                  </ul>

                  <h2
                    id="modifications"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    10. Service Modifications and Updates
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    10.1 Right to Modify
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    We reserve the right to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Add, modify, or remove Service features</li>
                    <li>Update user interfaces and functionality</li>
                    <li>Change API endpoints and integration methods</li>
                    <li>Implement new security measures</li>
                    <li>Modify pricing for new subscriptions</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    10.2 Notice of Changes
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Material changes will be communicated via email or
                      platform notifications
                    </li>
                    <li>Pricing changes require 30 days advance notice</li>
                    <li>
                      Feature deprecations will include reasonable transition
                      periods
                    </li>
                    <li>
                      Emergency security updates may be implemented without
                      advance notice
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    10.3 Backward Compatibility
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We strive to maintain backward compatibility when possible
                    </li>
                    <li>
                      API changes will include versioning and deprecation
                      notices
                    </li>
                    <li>
                      Migration tools and documentation will be provided when
                      feasible
                    </li>
                    <li>
                      Legacy features may be sunset with appropriate notice
                      periods
                    </li>
                  </ul>

                  <h2
                    id="termination"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    11. Account Termination
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    11.1 Termination by You
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      You may cancel your subscription at any time through your
                      account settings
                    </li>
                    <li>
                      Cancellation takes effect at the end of your current
                      billing period
                    </li>
                    <li>
                      No refunds are provided for unused subscription time
                    </li>
                    <li>You may export your data before account termination</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    11.2 Termination by Us
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    We may suspend or terminate your account immediately if you:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Violate these Terms or our Acceptable Use Policy</li>
                    <li>Fail to pay subscription fees</li>
                    <li>Engage in fraudulent or illegal activities</li>
                    <li>Pose a security risk to our platform or other users</li>
                    <li>
                      Use the Service in ways that harm our business or
                      reputation
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    11.3 Beta Program Termination
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    End of Beta Program:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Beta program will conclude upon general availability
                      launch (estimated 6 months)
                    </li>
                    <li>
                      Beta users will receive 30 days advance notice of Beta
                      program conclusion
                    </li>
                    <li>
                      All Beta user data will be preserved and migrated to
                      production systems
                    </li>
                    <li>
                      Beta users must choose a subscription plan or accept Free
                      tier limitations
                    </li>
                    <li>
                      Failure to select a plan results in automatic enrollment
                      in Free tier
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Early Beta Termination:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      We reserve the right to conclude Beta program early with
                      30 days notice
                    </li>
                    <li>
                      Beta access may be revoked for violation of Beta-specific
                      terms
                    </li>
                    <li>
                      Individual Beta access may be terminated for misuse or
                      abuse
                    </li>
                    <li>
                      Upon Beta termination, standard subscription terms apply
                    </li>
                  </ul>

                  <h2
                    id="disclaimers"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    12. Disclaimers and Warranties
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    12.1 Service Disclaimer
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    <strong>
                      THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS
                      AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND.
                    </strong>
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    WE EXPRESSLY DISCLAIM ALL WARRANTIES, INCLUDING:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
                    </li>
                    <li>NON-INFRINGEMENT OF THIRD-PARTY RIGHTS</li>
                    <li>ACCURACY, COMPLETENESS, OR RELIABILITY OF CONTENT</li>
                    <li>UNINTERRUPTED OR ERROR-FREE OPERATION</li>
                    <li>SECURITY OR PRIVACY PROTECTION</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    12.2 AI and Content Disclaimers
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      AI-generated content may contain errors, biases, or
                      inaccuracies
                    </li>
                    <li>
                      We do not warrant the quality or suitability of AI outputs
                      for any purpose
                    </li>
                    <li>
                      Users should review and validate all generated content
                    </li>
                    <li>
                      AI recommendations are advisory and not professional
                      advice
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    12.3 Beta Service Disclaimers
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    <strong>
                      BETA-SPECIFIC DISCLAIMERS: THE BETA SERVICE IS PROVIDED
                      FOR TESTING AND EVALUATION PURPOSES ONLY.
                    </strong>
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    IN ADDITION TO OTHER DISCLAIMERS, WE SPECIFICALLY DISCLAIM:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>PRODUCTION-READINESS OF BETA FEATURES</li>
                    <li>RELIABILITY OF BETA INTEGRATIONS AND DATA SYNC</li>
                    <li>COMPLETENESS OF BETA FUNCTIONALITY</li>
                    <li>STABILITY OF BETA USER INTERFACE AND WORKFLOWS</li>
                    <li>ACCURACY OF BETA AI ALGORITHMS AND SUGGESTIONS</li>
                    <li>AVAILABILITY GUARANTEES DURING BETA PERIOD</li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta User Acknowledgment:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Beta features may not function as intended or described
                    </li>
                    <li>
                      Data loss, though unlikely, is possible during Beta
                      testing
                    </li>
                    <li>
                      Service interruptions may occur more frequently than in
                      production
                    </li>
                    <li>
                      Beta feedback is voluntary but highly valued for product
                      improvement
                    </li>
                    <li>
                      Beta access is a privilege that may be revoked for misuse
                    </li>
                  </ul>

                  <h2
                    id="liability"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    13. Limitation of Liability
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    13.1 Limitation of Damages
                  </h3>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE
                      LIABLE FOR:
                    </li>
                    <li>
                      INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                      DAMAGES
                    </li>
                    <li>
                      LOST PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITIES
                    </li>
                    <li>BUSINESS INTERRUPTION OR SYSTEM DOWNTIME</li>
                    <li>THIRD-PARTY CLAIMS OR ACTIONS</li>
                    <li>DAMAGES RESULTING FROM AI-GENERATED CONTENT</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    13.2 Maximum Liability
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM OR RELATED
                    TO THE SERVICE SHALL NOT EXCEED THE AMOUNTS PAID BY YOU FOR
                    THE SERVICE IN THE 12 MONTHS PRECEDING THE CLAIM.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    13.3 Exceptions
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    These limitations do not apply to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Gross negligence or willful misconduct</li>
                    <li>Death or personal injury caused by our negligence</li>
                    <li>Liability that cannot be excluded by applicable law</li>
                    <li>Our indemnification obligations under these Terms</li>
                  </ul>

                  <h2
                    id="indemnification"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    14. Indemnification
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    You agree to indemnify, defend, and hold harmless SprintiQ,
                    its affiliates, officers, directors, employees, and agents
                    from and against any claims, liabilities, damages, losses,
                    costs, or expenses (including reasonable attorney fees)
                    arising from or relating to:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Your use of the Service</li>
                    <li>Your violation of these Terms</li>
                    <li>Your User Content or data</li>
                    <li>
                      Your violation of applicable laws or third-party rights
                    </li>
                    <li>Your negligent or wrongful conduct</li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    This indemnification obligation survives termination of
                    these Terms and your use of the Service.
                  </p>

                  <h2
                    id="disputes"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    15. Dispute Resolution
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    15.1 Informal Resolution
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    Before initiating formal proceedings, you agree to attempt
                    to resolve disputes through direct communication with our
                    support team at support@sprintiq.ai.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    15.2 Binding Arbitration
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Any dispute, claim, or controversy arising from or relating
                    to these Terms or the Service shall be resolved through
                    binding arbitration rather than in court, except as
                    specified below.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Arbitration Rules:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Arbitration will be conducted by an arbitration
                      organization of our choice
                    </li>
                    <li>
                      The arbitration will be held in Missouri or conducted
                      remotely
                    </li>
                    <li>The arbitration will be conducted in English</li>
                    <li>
                      The arbitrator&apos;s decision will be final and binding
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    15.3 Class Action Waiver
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    YOU AGREE THAT DISPUTES WILL BE RESOLVED ON AN INDIVIDUAL
                    BASIS AND WAIVE YOUR RIGHT TO PARTICIPATE IN CLASS ACTIONS,
                    COLLECTIVE ARBITRATIONS, OR REPRESENTATIVE PROCEEDINGS.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    15.4 Exceptions
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    The following disputes are not subject to arbitration:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Disputes in small claims court within jurisdictional
                      limits
                    </li>
                    <li>Intellectual property disputes</li>
                    <li>Injunctive relief requests</li>
                    <li>
                      Disputes that cannot be arbitrated under applicable law
                    </li>
                  </ul>

                  <h2
                    id="governing-law"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    16. Governing Law
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    These Terms are governed by and construed in accordance with
                    the laws of Missouri, without regard to conflict of law
                    principles. Any legal action not subject to arbitration must
                    be brought in the state or federal courts located in
                    Missouri.
                  </p>

                  <h2
                    id="general"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    17. General Provisions
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.1 Entire Agreement
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    These Terms, together with our Privacy Policy and any
                    additional terms referenced herein, constitute the entire
                    agreement between you and SprintiQ regarding the Service.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.2 Modification
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We may modify these Terms at any time by posting the updated
                    version on our website. Material changes will be
                    communicated via email or platform notifications. Continued
                    use of the Service after changes constitutes acceptance of
                    the modified Terms.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.3 Severability
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    If any provision of these Terms is found to be
                    unenforceable, the remaining provisions will remain in full
                    force and effect, and the unenforceable provision will be
                    modified to be enforceable while preserving its original
                    intent.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.4 No Waiver
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    Our failure to enforce any provision of these Terms does not
                    constitute a waiver of that provision or any other
                    provision.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.5 Assignment
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    You may not assign or transfer your rights under these Terms
                    without our written consent. We may assign these Terms to
                    any affiliate or successor entity.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.6 Force Majeure
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    We are not liable for any failure or delay in performance
                    due to circumstances beyond our reasonable control,
                    including natural disasters, government actions, or
                    third-party service failures.
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    17.7 Survival
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    Provisions that by their nature should survive termination
                    will remain in effect after these Terms end, including
                    intellectual property rights, disclaimers, limitations of
                    liability, and dispute resolution.
                  </p>

                  <h2
                    id="contact"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    18. Contact Information
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    For questions about these Terms or the Service, please
                    contact us:
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    SprintiQ Support
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Email: support@sprintiq.ai
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 sm:mb-4">
                    For legal notices: <br />
                    Email: support@sprintiq.ai
                  </p>

                  <h2
                    id="beta-provisions"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    19. Beta Program Specific Provisions
                  </h2>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    19.1 Beta User Rights and Responsibilities
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta User Benefits:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Free access to SprintiQ during Beta period (no credit card
                      required)
                    </li>
                    <li>
                      Unlimited stories and projects with up to 5 team members
                    </li>
                    <li>
                      Full bi-directional integration with Jira and Azure DevOps
                    </li>
                    <li>30% lifetime discount on future paid plans</li>
                    <li>Early access to new features and integrations</li>
                    <li>
                      Direct communication channel with product development team
                    </li>
                    <li>
                      Priority consideration for feature requests and feedback
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta User Responsibilities:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Provide constructive feedback through designated channels
                    </li>
                    <li>Report bugs and issues in a timely manner</li>
                    <li>Participate in user research when requested</li>
                    <li>Maintain confidentiality of unreleased features</li>
                    <li>
                      Use the Service responsibly and within stated limitations
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    19.2 Beta Data and Privacy
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Data Handling:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      All Beta user data will be preserved through general
                      availability transition
                    </li>
                    <li>
                      Beta usage data helps improve AI algorithms and user
                      experience
                    </li>
                    <li>
                      Anonymized Beta feedback may be used for marketing and
                      case studies
                    </li>
                    <li>
                      Beta users may opt out of certain data collection
                      practices
                    </li>
                    <li>
                      Data export functionality remains available throughout
                      Beta period
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Beta Confidentiality:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Beta features and roadmap information should not be shared
                      publicly
                    </li>
                    <li>
                      Beta users may discuss general experiences but not
                      specific unreleased features
                    </li>
                    <li>
                      Screenshots of Beta features should not be shared without
                      permission
                    </li>
                    <li>
                      Beta user feedback may be quoted in marketing materials
                      (with consent)
                    </li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    19.3 Beta Support and Communication
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-1.5 sm:mb-2">
                    Beta Support Channels:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Dedicated Beta support email: support@sprintiq.ai</li>
                    <li>In-app feedback and bug reporting tools</li>
                    <li>Monthly Beta user surveys and feedback sessions</li>
                    <li>
                      Optional participation in user interviews and testing
                      sessions
                    </li>
                    <li>
                      Beta community access for peer support and discussion
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Communication Preferences:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>Weekly product updates and release notes</li>
                    <li>Monthly Beta program newsletters</li>
                    <li>
                      Advance notice of new features and testing opportunities
                    </li>
                    <li>Direct access to product team for critical issues</li>
                  </ul>
                  <h3 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3">
                    19.4 Beta Program Evolution
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Feature Development:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Beta features may change significantly based on user
                      feedback
                    </li>
                    <li>
                      New features will be gradually rolled out to Beta users
                    </li>
                    <li>
                      Feature deprecation will include advance notice and
                      migration paths
                    </li>
                    <li>
                      Beta user input directly influences product roadmap
                      priorities
                    </li>
                    <li>
                      General availability features may differ from Beta
                      versions
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Graduation to General Availability:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Beta program estimated duration: 6 months from launch
                    </li>
                    <li>
                      30-day notice before transition to general availability
                    </li>
                    <li>Seamless data migration and account transition</li>
                    <li>
                      Continued access to Beta-exclusive benefits post-launch
                    </li>
                    <li>
                      Option to upgrade to paid plans or continue with Free tier
                    </li>
                  </ul>

                  <h2
                    id="updates"
                    className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 scroll-mt-20 sm:scroll-mt-24"
                  >
                    20. Updates and Modifications
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-semibold mb-1.5 sm:mb-2">
                    Version History:
                  </p>
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-muted-foreground space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    <li>
                      Version 1.0: 23 June 2025 – Initial Terms of Service
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    We will maintain a record of material changes to these Terms
                    and notify users of significant updates as required by law
                    and our commitment to transparency.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6">
                    Last Updated: 23 June 2025
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
                    By using SprintiQ, you acknowledge that you have read,
                    understood, and agree to be bound by these Terms of Service.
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
