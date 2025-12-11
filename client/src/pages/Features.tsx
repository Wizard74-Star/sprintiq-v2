import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CTASection from "@/components/CTASection";
import {
  Brain,
  Zap,
  Target,
  BarChart3,
  Clock,
  AlertTriangle,
  Check,
} from "lucide-react";
import aiConceptImage from "@assets/generated_images/Team_collaboration_hero_image_ecf3eec7.png";
import workflowImage from "@assets/generated_images/Project_workflow_visualization_0acaecba.png";
import userStoryImage from "@assets/generated_images/User_story_generation_e414ec4f.png";
import sprintPlanningImage from "@assets/generated_images/Sprint_planning_dashboard_fd8eadeb.png";
import analyticsImage from "@assets/generated_images/Analytics_dashboard_74e8e0f9.png";
import teamCollaborationImage from "@assets/generated_images/Team_collaboration_view_0e80bb64.png";
import developmentImage from "@assets/generated_images/Development_team_workspace_d11abdc5.png";
import failedProjectImage from "@assets/generated_images/failed-project.jpg";
import shipyardEcosystemImage from "@assets/generated_images/shipyard.jpg";
import radarImage from "@assets/generated_images/animals/radar.jpeg";
import turboImage from "@assets/generated_images/animals/turbo.png";
import novaImage from "@assets/generated_images/animals/nova.png";
import zenImage from "@assets/generated_images/animals/zen.jpeg";
import syncImage from "@assets/generated_images/animals/sync.jpeg";
import glideImage from "@assets/generated_images/animals/glide.jpeg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Features() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const coreFeatures = [
    {
      icon: Brain,
      title: "AI-Native Story Generation",
      description:
        "Turn scattered feature requests into detailed, actionable user stories with AI trained on real-world project successes and failures.",
      features: [
        "Professional agile format (As a/I want/So that)",
        "Detailed acceptance criteria generation",
        "Multiple story variations per feature",
        "Persona-based story customization",
      ],
      image: userStoryImage,
    },
    {
      icon: Target,
      title: "Intelligent Prioritization",
      description:
        "Let your data drive your backlog. Our AI analyzes business value, complexity, dependencies, and risk to recommend optimal story ordering and backlog prioritization.",
      features: [
        "Multi-factor weighted scoring",
        "Dynamic priority updates",
        "Dependency-aware sequencing",
        "Value vs. effort optimization",
      ],
      image: sprintPlanningImage,
    },
    {
      icon: AlertTriangle,
      title: "Sprint Risk Intelligence",
      description:
        "Identify and mitigate sprint risks before they impact delivery. Our AI analyzes patterns to predict potential bottlenecks and suggests preventative actions.",
      features: [
        "Early risk detection algorithms",
        "AI-Native mitigation strategies",
        "Sprint health dashboards",
        "Velocity-based predictions",
      ],
      image: analyticsImage,
    },
    {
      icon: Zap,
      title: "AI-Native Agile Planning",
      description:
        "Intelligent recommendations for sprint capacity, task estimation, and resource allocation based on your historical data, team performance, and our AI Agent's analysis of real-world projects with 87-89% completion rates and failure prevention patterns.",
      features: [
        "Automated story point estimation",
        "Capacity planning",
        "Risk assessment",
        "Performance predictions",
      ],
      image: sprintPlanningImage,
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Comprehensive reporting and analytics dashboard with customizable metrics, burndown charts, and performance insights.",
      features: [
        "Custom dashboards",
        "Burndown charts",
        "Velocity tracking",
        "Team performance metrics",
      ],
      image: analyticsImage,
    },
    {
      icon: Clock,
      title: "Time Management",
      description:
        "Built-in time tracking, automated timesheets, and productivity insights to optimize your team's workflow.",
      features: [
        "Time tracking",
        "Automated timesheets",
        "Productivity insights",
        "Billing integration",
      ],
      image: developmentImage,
    },
  ];

  const productRoadmap = [
    {
      codename: "Radar",
      phase: "Concept Validation",
      image: radarImage,
      description:
        "Automated market research, validating business models quickly and efficiently",
      bullets: [
        "Market analysis: $47B local food market validation",
        "Competitor analysis: 12 direct competitors with strategic positioning",
        "Target personas: 3 validated user segments with pain points",
        "MVP prioritization: 8 features ranked by impact/effort matrix",
      ],
    },
    {
      codename: "Turbo",
      phase: "Agile Planning",
      image: turboImage,
      description:
        "Generate user persona based user stories and optimizes and de-risks the sprint planning",
      bullets: [
        "24 enterprise-grade user stories in proper agile format",
        "AI-optimized sprint planning with velocity predictions",
        "Automated risk assessment and mitigation strategies",
      ],
    },
    {
      codename: "Nova",
      phase: "AI Agents",
      image: novaImage,
      description:
        "Master AI agent coordinator, orchestrating all other agents",
      bullets: [
        "Master AI agent coordinator, orchestrating all other agents",
        "AI-Native decision-making and workflow automation",
        "Voice command integration for hands-free interaction",
      ],
    },
    {
      codename: "Zen",
      phase: "UI/UX Generation",
      image: zenImage,
      description:
        "Generate ready-to-use designs, streamlining UI/UX design and development",
      bullets: [
        "Complete design system with brand-aware guidelines",
        "12 responsive screen designs with accessibility compliance",
        "Interactive prototype with validated user flows",
      ],
    },
    {
      codename: "Sync",
      phase: "Development",
      image: syncImage,
      description:
        "Converts designs to full-stack applications, reducing coding time",
      bullets: [
        "Production-ready React/Node.js application",
        "Optimized database schema with secure API endpoints",
        "Integrated payment processing and authentication",
      ],
    },
    {
      codename: "Glide",
      phase: "Deployment",
      image: glideImage,
      description:
        "Automates deployment, ensuring fast and reliable product launches",
      bullets: [
        "Automated production deployment on multiple platforms",
        "CI/CD pipeline with monitoring and alerting",
        "Performance optimization and auto-scaling configuration",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner Section with Parallax */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={aiConceptImage}
            alt="AI-powered agile product team collaborating"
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-8 sm:py-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm sm:text-base md:text-lg lg:text-xl font-semibold mb-3 sm:mb-4 px-2"
          >
            SprintiQ Inc. - Pioneering AI-Native Agile Product Development
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-6 px-4"
          >
            From Concept to Deployment in Days, Not Months
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
          >
            The World's First Complete
            <br />
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
              AI-Native Product Development Platform
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4"
          >
            Automate the entire product development workflow from concept to
            deployment
          </motion.p>
        </div>
      </motion.section>

      {/* Features Header */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 bg-card relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
            data-testid="text-page-title"
          >
            Powerful Features for AI-Native Agile Planning
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4"
          >
            SprintiQ combines cutting-edge AI technology with proven agile
            methodologies to deliver the most advanced sprint planning platform
            available.
          </motion.p>
        </div>
      </motion.section>

      {/* Core Features Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {coreFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20 md:mb-24 ${
                index === coreFeatures.length - 1 ? "mb-0" : ""
              }`}
            >
              {/* Image - alternates sides */}
              <div
                className={
                  index % 2 === 0 ? "order-2 lg:order-1" : "order-2 lg:order-2"
                }
              >
                <motion.div
                  whileHover={{
                    scale: 1.05,
                    rotateY: index % 2 === 0 ? 5 : -5,
                  }}
                  transition={{ duration: 0.3 }}
                  className="perspective-1000"
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="rounded-lg shadow-xl w-full"
                  />
                </motion.div>
              </div>

              {/* Content */}
              <div
                className={
                  index % 2 === 0 ? "order-1 lg:order-2" : "order-1 lg:order-1"
                }
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="mb-4 sm:mb-6"
                >
                  <div className="relative overflow-hidden">
                    <span
                      className="float-left text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none mr-2 sm:mr-3 text-primary"
                      style={{ lineHeight: "0.8" }}
                    >
                      {feature.title.charAt(0)}
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold inline-block text-primary">
                      {feature.title.substring(1)}
                    </h2>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="text-sm sm:text-base md:text-lg text-muted-foreground mt-2"
                    >
                      {feature.description}
                    </motion.p>
                    <div className="clear-both"></div>
                  </div>
                </motion.div>
                <motion.ul
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-2 sm:space-y-3 list-none"
                >
                  {feature.features.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      variants={itemVariants}
                      className="flex items-start gap-2"
                    >
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base text-muted-foreground">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Agile Product Development Problem Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 relative overflow-hidden px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto border-gray-500 border-2 border-solid rounded-2xl sm:rounded-3xl">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                  The Agile Product Development Problem
                </h2>

                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl">
                  Average product takes 6-18 months to develop & deploy
                </p>
                <motion.ul
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-3 sm:space-y-4 mt-6 sm:mt-8"
                >
                  {[
                    {
                      title: "Concept & Planning",
                      description:
                        "Over 40% of time consumed with market research, business model validation, and story creation.",
                    },
                    {
                      title: "Design & Prototyping",
                      description:
                        "Stories don't translate to consistent designs with design-to-development handoff breaking workflows.",
                    },
                    {
                      title: "Development & Coding",
                      description:
                        "Backend/frontend development disconnected and designs rarely match implementation. Lack of synchronization between development teams.",
                    },
                    {
                      title: "Deployment & Monitoring",
                      description:
                        "Platform-specific deployment requires expertise and scaling is based on intuition. Lack of standardized deployment processes and subjective scaling decisions.",
                    },
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      variants={itemVariants}
                      className="space-y-1.5 sm:space-y-2"
                    >
                      <h3 className="text-lg sm:text-xl font-bold">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Real-World Impact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-500"
                >
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
                    Real-World Impact
                  </h3>
                  <p className="text-base sm:text-lg">
                    68% of software projects fail from poor coordination,
                    wasting hundreds of millions of dollars.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="px-4 sm:px-6 md:px-0"
            >
              <motion.img
                src={failedProjectImage}
                alt="Pastors collaborating at whiteboard"
                width={600}
                height={600}
                className="w-full h-auto rotate-[5deg] rounded-2xl sm:rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* The SprintiQ Solution Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 bg-card relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2">
              The SprintiQ Solution
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
              AI-Native automation that transforms months into days
            </p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            {[
              {
                title: "AI-Native Story Generation",
                description:
                  "Transform scattered requirements into detailed, actionable user stories in seconds",
                benefit: "Reduces planning time by 80%",
                image: userStoryImage,
              },
              {
                title: "Intelligent Sprint Planning",
                description:
                  "Automated capacity estimation and risk assessment based on team performance",
                benefit: "Improves sprint success rate by 95%",
                image: sprintPlanningImage,
              },
              {
                title: "Seamless Team Collaboration",
                description:
                  "Real-time collaboration tools that keep everyone aligned and productive",
                benefit: "Eliminates coordination bottlenecks",
                image: teamCollaborationImage,
              },
              {
                title: "Automated Workflow Integration",
                description:
                  "Connect with existing tools and automate the entire development pipeline",
                benefit: "Reduces deployment time by 90%",
                image: workflowImage,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -8 }}
                className="bg-card border rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group"
              >
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-primary font-bold text-lg sm:text-xl mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base mb-2 sm:mb-3">
                    {item.description}
                  </p>
                  <p className="text-primary font-semibold text-sm sm:text-base">
                    {item.benefit}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 relative overflow-hidden px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-xl overflow-hidden">
                <img
                  src={shipyardEcosystemImage}
                  alt="Shipyard Ecosystem"
                  width={600}
                  height={800}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4 sm:space-y-6">
                <div className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-primary uppercase tracking-wider">
                  The Shopify of Agile Product Development
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-bold mb-2 sm:mb-3 md:mb-4">
                  Shipyard Ecosystem: Complete Workflow Automation
                </h2>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Product Roadmap Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-primary/80">
              Product Roadmap
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2">
              See what's coming next and help shape the future of SprintiQ
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Explore the strategic initiatives our AI agents are delivering
              next across the product lifecycle.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
          >
            {productRoadmap.map((stage, index) => (
              <motion.div
                key={stage.codename}
                variants={itemVariants}
                className="group h-full"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-border/60 bg-card shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
                  <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                    <motion.img
                      src={stage.image}
                      alt={`${stage.codename} - ${stage.phase}`}
                      className="h-full w-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/10 bg-white/70 px-2 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm font-medium text-foreground backdrop-blur">
                      <span className="font-semibold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{stage.codename}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 sm:gap-4 p-4 sm:p-6">
                    <div className="space-y-1.5 sm:space-y-2 text-left">
                      <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-primary/80">
                        {stage.phase}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                        {stage.codename}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {stage.description}
                      </p>
                    </div>
                    <ul className="mt-1 sm:mt-2 space-y-1.5 sm:space-y-2 text-left">
                      {stage.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-primary flex-shrink-0"></span>
                          <span className="leading-relaxed flex-1">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <CTASection
        title="Experience the Future of Agile Planning"
        description="See how SprintiQ's AI-powered features can transform your team's productivity and delivery velocity."
        primaryCTA="Start Free Trial"
        secondaryCTA="Request Demo"
      />
    </div>
  );
}
