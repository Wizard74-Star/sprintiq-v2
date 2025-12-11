import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import CTASection from "@/components/CTASection";
import { Target, Zap, Heart, Clock, FileText, Brain } from "lucide-react";
import heroImage from "@assets/generated_images/about-us-hero.jpg";
import visionImage from "@assets/generated_images/vision.jpg";
import missionImage from "@assets/generated_images/mission.png";
import jeffImage from "@assets/generated_images/teams/jeff.png";
import davidImage from "@assets/generated_images/teams/dlin.png";
import rachaelImage from "@assets/generated_images/teams/rachael.png";
import andrewImage from "@assets/generated_images/teams/andrew.png";
import kevinImage from "@assets/generated_images/teams/kevin.png";
import dereckImage from "@assets/generated_images/teams/dereck.png";
import lillianImage from "@assets/generated_images/teams/lillian.png";
import joelImage from "@assets/generated_images/teams/joel.png";
import hanceImage from "@assets/generated_images/teams/hance.png";
import jorgeImage from "@assets/generated_images/teams/jorge.png";
import ardImage from "@assets/generated_images/teams/ardi.png";
import { UserCentricDesignSvg } from "@/components/svg/UserCentricDesignSvg";
import { InnovationSvg } from "@/components/svg/InnovationSvg";
import { GlobalAccessibilitySvg } from "@/components/svg/GlobalAccessibilitySvg";
import { DataSecuritySvg } from "@/components/svg/DataSecuritySvg";
import { CustomerSvg } from "@/components/svg/CustomerSvg";
import { TrustSecuritySvg } from "@/components/svg/TrustSecuritySvg";
import { TeamCollaborationSvg } from "@/components/svg/TeamCollaborationSvg";
import sprintiqIcon from "@assets/generated_images/icon.png";

export default function About() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const team = [
    {
      name: "Andrew",
      role: "Chief Engineer",
      roleText: "Chief",
      bio: "Leading technical architecture and engineering excellence with expertise in scalable systems and AI-native development",
      image: andrewImage,
    },
    {
      name: "Ardi",
      role: "Chief Engineer",
      roleText: "Chief",
      bio: "Leading technical architecture and engineering excellence with expertise in scalable systems and AI-native development",
      image: ardImage,
    },
    {
      name: "Kevin",
      role: "Senior Front-End and UI/UX Engineer",
      roleText: "UI/UX",
      bio: "Spearheading front-end technologies to deliver intuitive, high-performance systems, and innovative AI-integrated UI/UX solutions.",
      image: kevinImage,
    },
    {
      name: "Dereck",
      role: "Senior Backend Engineer with AI and MCP Expertise",
      roleText: "Backend",
      bio: "Excelling in backend development, AI integration, and Microsoft Certified Professional (MCP) skills to build robust, efficient, and intelligent systems.",
      image: dereckImage,
    },
    {
      name: "Lillian",
      role: "Marketing Specialist",
      roleText: "Market",
      bio: "Driving brand awareness and market positioning for SprintiQ's AI-native agile planning platform",
      image: lillianImage,
    },
    {
      name: "Joel",
      role: "Social Media Strategist",
      roleText: "Social",
      bio: "Building community engagement and thought leadership across digital platforms to amplify SprintiQ's mission",
      image: joelImage,
    },
    {
      name: "Hance",
      role: "Agentic AI Systems Engineer",
      roleText: "AI",
      bio: "Developing autonomous AI agents and intelligent systems that transform traditional project management workflows",
      image: hanceImage,
    },
    {
      name: "Jorge",
      role: "Agentic AI Systems Engineer",
      roleText: "AI",
      bio: "Creating intelligent automation solutions that eliminate busywork and enhance team productivity",
      image: jorgeImage,
    },
  ];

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
  return (
    <div className="min-h-screen">
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImage}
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
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-8 sm:py-12 md:py-16 lg:py-20">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
            data-testid="text-page-title"
          >
            About SprintiQ
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground px-4">
            We're on a mission to transform how teams collaborate and deliver
            exceptional results. Our story began with a simple belief: project
            management should empower, not overwhelm.
          </p>
          <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                10K+
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Active Teams
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                50K+
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Projects Completed
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                99.9%
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">Uptime</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                4.9/5
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Customer Rating
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Header - spans two columns on large screens */}
            <div className="lg:col-span-2 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 bg-primary shadow-xl">
              <div className="flex items-center gap-2 sm:gap-3 text-white uppercase tracking-[0.35em] text-[10px] sm:text-xs font-semibold">
                <span className="h-0.5 w-4 sm:w-6 bg-white rounded-full" />
                About SprintiQ
                <span className="h-0.5 w-4 sm:w-6 bg-white rounded-full" />
              </div>
              <h2
                className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 mt-3 sm:mt-4 text-white"
                data-testid="text-story-heading"
              >
                We're Ending Planning Debt Forever
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-white mb-3 sm:mb-4 ">
                SprintiQ exists because 67% of sprints fail unnecessarily
              </p>
              <p className="text-base sm:text-base md:text-lg text-white/80">
                Every week, product teams waste 40 hours in planning meetings
                that produce sprints with a 33% failure rate. We built SprintiQ
                to prevent these disasters before they happen with 90% accuracy.
              </p>
            </div>

            {/* Vertical column housing both narratives */}
            <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 bg-card border border-border shadow-lg space-y-6 sm:space-y-8 md:space-y-10 lg:row-span-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  The Problem We Saw
                </h3>
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
                  <p>
                    SprintiQ started because we were fed up with how broken
                    agile planning had become. Our founding team kept seeing
                    product managers wasting nearly half their time writing user
                    stories instead of focusing on tasks that truly mattered,
                    such as strategy and customer engagement.
                  </p>
                </div>
              </div>

              <hr className="my-6 sm:my-8" />

              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  The AI Revolution Gap
                </h3>
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
                  <p>
                    And here's the crazy part: while AI was revolutionizing
                    everything else, sprint planning was still stuck in the
                    stone age—people making decisions based on hunches, drowning
                    in spreadsheets and sticky notes, and treating sophisticated
                    project management tools like fancy to-do lists.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom row cards contained within a two-column grid */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 bg-card border border-border shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  The Old Way
                </h3>
                <ul className="space-y-3 sm:space-y-4">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Hours writing user stories
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Manual spreadsheet management
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Gut-feeling decisions
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Fancy to-do lists
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 bg-card border border-border shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  The SprintiQ Way
                </h3>
                <ul className="space-y-3 sm:space-y-4">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      AI-Native story generation
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Intelligent planning
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Data-driven decisions
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">
                      Focus on what matters
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  Our Founding Vision
                </h2>

                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl">
                  Building the first AI-native agile planning platform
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
                      title: "The Opportunity We Saw",
                      description:
                        "We started SprintiQ because we were tired of watching brilliant product people get buried under boring busywork. Product managers were spending nearly half their time writing user stories and prioritizing backlogs instead of focusing on strategy and building amazing products.",
                    },
                    {
                      title: "AI-Native from the Ground Up",
                      description:
                        "The founders saw an opportunity to build the first AI-native agile planning platform. Not just another project management tool with AI features bolted on, SprintiQ is an AI-Native application designed to make agile planning intelligent and product development effortless, from the ground up.",
                    },
                    {
                      title: "Automated best practices prevent common mistakes",
                      description:
                        "Backend/frontend development disconnected and designs rarely match implementation. Lack of synchronization between development teams.",
                    },
                    {
                      title:
                        "Progress tracking keeps beginners motivated and on track",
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
                src={visionImage}
                alt="Idea to reality"
                width={600}
                height={600}
                className="w-full h-auto rotate-[5deg] rounded-2xl sm:rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={missionImage}
                alt="Happy team building products"
                className="w-full h-auto rounded-xl sm:rounded-2xl"
              />
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 sm:space-y-8"
            >
              <div>
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
                  data-testid="text-mission-heading"
                >
                  Our Mission
                </h2>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary mb-4 sm:mb-6">
                  Happy people build happy products!
                </p>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                  We make it our mission to empower agile product teams to focus
                  on what matters most: solving real problems and delighting
                  users. By transforming agile planning from traditional
                  busywork into intelligent, effortless workflows, we unlock
                  your creativity and accelerate innovation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {[
                  {
                    icon: <UserCentricDesignSvg color="#209268" />,
                    title: "User-Centric Design",
                  },
                  {
                    icon: <InnovationSvg color="#209268" />,
                    title: "Continuous Innovation",
                  },
                  {
                    icon: <GlobalAccessibilitySvg color="#209268" />,
                    title: "Global Accessibility",
                  },
                  {
                    icon: <DataSecuritySvg color="#209268" />,
                    title: "Data Security",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <div className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">
                      {item.title}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2"
              data-testid="text-values-heading"
            >
              Our Values
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              The principles that guide everything we do and every decision we
              make
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                icon: <CustomerSvg color="#9810FA" />,
                title: "Customer First",
                description:
                  "Every decision we make starts with our customers. We listen, learn, and build solutions that truly matter.",

                bgColor: "bg-purple-50",
                iconColor: "text-purple-600",
              },
              {
                icon: <TrustSecuritySvg color="#209268" />,
                title: "Trust & Security",
                description:
                  "We protect your data like it's our own. Security and privacy are built into everything we do.",
                bgColor: "bg-emerald-50",
                iconColor: "text-emerald-600",
              },
              {
                icon: <InnovationSvg color="#0084D1" />,
                title: "Continuous Innovation",
                description:
                  "We're always pushing boundaries, exploring new technologies, and improving our platform.",
                bgColor: "bg-sky-50",
                iconColor: "text-sky-600",
              },
              {
                icon: <TeamCollaborationSvg color="#F54A00" />,
                title: "Team Collaboration",
                description:
                  "Great things happen when teams work together. We build tools that bring people closer.",
                bgColor: "bg-orange-50",
                iconColor: "text-orange-600",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-xl sm:rounded-2xl p-6 sm:p-8 bg-card shadow-lg hover:shadow-xl transition-shadow ${value.bgColor}`}
              >
                <div className="flex flex-col items-start gap-3 sm:gap-4">
                  <div
                    className={`h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center flex-shrink-0 ${value.bgColor}`}
                  >
                    {value.icon}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 ${value.iconColor}`}
                    >
                      {value.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base text-muted-foreground leading-relaxed`}
                    >
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2"
              data-testid="text-founders-heading"
            >
              Our Founders
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              The visionary leaders behind SprintiQ who are transforming agile
              planning through AI-native innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Dr. Jeff Nagy",
                image: jeffImage,
                role: "Founder & CEO",
                roleText: "Founder",
                bio: "Discovered that 73% of sprint failures are preventable based on cognitive architectures and neuroscience.",
              },
              {
                name: "David Lin",
                image: davidImage,
                role: "CTO & Co-founder",
                roleText: "CTO",
                bio: "Built the multi-agent AI architecture that achieves 90% prediction accuracy. Previously scaled crypto wallet app.",
              },
              {
                name: "Rachael Long",
                image: rachaelImage,
                role: "COO & Co-founder",
                roleText: "COO",
                bio: "Analyzed 10,000+ failed sprints to identify the patterns that predict disasters. A product manager who experienced these failures firsthand.",
              },
            ].map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden relative group"
              >
                {/* Image Section - Top 60-65% */}
                <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden bg-gray-200">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full bg-gray-200 cursor-pointer object-cover transition-transform duration-500 ease-out -translate-x-12 group-hover:translate-x-0"
                  />
                  {/* Glasses Magic Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"></div>
                  {/* Watermark Text */}
                  <div className="absolute -bottom-2 -right-2">
                    <span
                      className="text-white text-4xl sm:text-5xl md:text-6xl font-bold block rotate-180"
                      style={{
                        textOrientation: "mixed",
                        writingMode: "vertical-rl",
                      }}
                    >
                      {founder.roleText}
                    </span>
                  </div>
                </div>

                {/* Circular Button Overlapping Sections */}
                <div className="absolute left-12 sm:left-16 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="h-[48px] w-[48px] sm:h-[64px] sm:w-[64px] rounded-full bg-white flex items-center justify-center shadow-lg">
                    <img
                      src={sprintiqIcon}
                      alt="SprintiQ Icon"
                      className="h-9 w-9 sm:h-12 sm:w-12"
                    />
                  </div>
                </div>

                {/* Text Section - Bottom */}
                <div className="pt-6 sm:pt-8  px-4 sm:px-6 bg-background">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
                    {founder.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    / {founder.role} /
                  </p>
                </div>
                <div className="pt-2 sm:pt-4 pb-4 sm:pb-6 px-4 sm:px-6 bg-background">
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {founder.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-2"
              data-testid="text-team-heading"
            >
              Meet Our Leadership Team
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground px-4">
              Experienced leaders passionate about transforming agile planning
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden relative group"
              >
                {/* Image Section - Top 60-65% */}
                <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden bg-gray-200">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full bg-gray-200 cursor-pointer object-cover transition-transform duration-500 ease-out -translate-x-12 group-hover:translate-x-0"
                  />
                  {/* Glasses Magic Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"></div>
                  {/* Watermark Text */}
                  <div className="absolute -bottom-2 -right-2 sm:-right-3">
                    <span
                      className="text-white text-start text-4xl sm:text-5xl md:text-6xl font-bold block rotate-180"
                      style={{
                        textOrientation: "mixed",
                        writingMode: "vertical-rl",
                      }}
                    >
                      {member.roleText}
                    </span>
                  </div>
                </div>

                {/* Circular Button Overlapping Sections */}
                <div className="absolute left-12 sm:left-16 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="h-[48px] w-[48px] sm:h-[64px] sm:w-[64px] rounded-full bg-white flex items-center justify-center shadow-lg">
                    <img
                      src={sprintiqIcon}
                      alt="SprintiQ Icon"
                      className="h-9 w-9 sm:h-12 sm:w-12"
                    />
                  </div>
                </div>

                {/* Text Section - Bottom */}
                <div className="pt-6 sm:pt-8 pb-4 sm:pb-6 px-4 sm:px-6 bg-background">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
                    {member.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    / {member.role} /
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="We're passionate about eliminating busywork from agile planning"
        description="Contact us to see SprintiQ in action. We'd love to hear from you."
        primaryCTA="Get Started Free"
        secondaryCTA="Contact Us"
      />
    </div>
  );
}
