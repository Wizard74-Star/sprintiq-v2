import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import UseCaseCard from "@/components/UseCaseCard";
import CTASection from "@/components/CTASection";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Target,
  UserCog,
  Building2,
  Map,
  Puzzle,
  Lightbulb,
  Shield,
  Code,
  Layers,
  GitBranch,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import useCaseBg from "@assets/generated_images/use-case-bg.jpg";
import overwhelmedProductManagersImg from "@assets/generated_images/use-cases/stress-product.jpg";
import frustratedDevelopmentTeamsImg from "@assets/generated_images/use-cases/frustrated-development-teams.jpg";
import dualScrumMasterImg from "@assets/generated_images/use-cases/overwhelmed-scrum-masters.jpg";
import enterpriseComplexityImg from "@assets/generated_images/use-cases/drowning -complexity-teams.jpg";
import lostStartupsImg from "@assets/generated_images/use-cases/lost-startup.jpg";
import skillMismatchImg from "@assets/generated_images/use-cases/teams-skill-missmatch.jpg";
import beginnersImg from "@assets/generated_images/use-cases/idea.jpg";
import scopeCreepImg from "@assets/generated_images/use-cases/scope-creep.jpg";
import icScrumMasterImg from "@assets/generated_images/use-cases/individual-contributor-scrum-master.jpg";
import technicalDebtImg from "@assets/generated_images/use-cases/technical-debt-balance.jpg";
import postSeriesAImg from "@assets/generated_images/use-cases/post-series-a-startups.jpg";
import investorReportingImg from "@assets/generated_images/use-cases/investor-reporting.jpg";
import industrySaaSImg from "@assets/generated_images/use-cases/saas.jpg";
import industryFinanceImg from "@assets/generated_images/use-cases/finance.jpg";
import industryHealthcareImg from "@assets/generated_images/use-cases/healthcare.jpg";
import industryEcommerceImg from "@assets/generated_images/use-cases/e-commerce.jpg";
import ideaToProductImg from "@assets/generated_images/idea-to-reality.jpg";

export default function UseCases() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.12,
        ease: "easeOut",
      },
    }),
  };
  const industryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.1 + index * 0.08,
        ease: "easeOut",
      },
    }),
  };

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

  const useCases = [
    {
      icon: Users,
      title: "Overwhelmed Product Managers",
      description:
        "Stop wasting 50% of your time writing stories—SprintiQ auto-generates detailed, accurate plans in minutes.",
      problem:
        "Tired of spending entire afternoons writing user stories and accumulating planning debt?",
      solution:
        "AI generates professional stories in 2 minutes using your team's historical data.",
      benefits: [
        "87% more accurate story point estimation using patent-pending algorithms.",
        "Generate 5 user stories in the time it takes to write 1.",
        "Automated acceptance criteria that actually make sense.",
        "Predict sprint velocity with 94% accuracy.",
        "Eliminate planning debt with AI-native backlog management.",
      ],
      metrics: [
        { value: "75%", label: "Time Saved" },
        { value: "5x faster", label: "Efficiency" },
        { value: "87%", label: "Accuracy" },
      ],
      image: overwhelmedProductManagersImg,
      imageAlt: "Frustrated product manager reviewing user stories at a desk",
    },
    {
      icon: Target,
      title: "Frustrated Development Teams",
      description:
        "End the guessing game of story points with estimates rooted in your team's actual performance.",
      problem:
        "Sick of inaccurate story points that derail your sprints and create planning debt?",
      solution:
        "AI estimates based on your team's actual velocity and complexity patterns.",
      benefits: [
        "Story point accuracy improved by 89% using patent-pending algorithms.",
        "Automated dependency detection prevents 73% of blockers.",
        "Clear task breakdowns eliminate scope creep.",
        "Real-time progress tracking with predictive analytics.",
        "Reduce planning debt with intelligent sprint optimization.",
      ],
      metrics: [
        { value: "60%", label: "Time Saved" },
        { value: "3x faster", label: "Efficiency" },
        { value: "89%", label: "Accuracy" },
      ],
      image: frustratedDevelopmentTeamsImg,
      imageAlt: "Developers collaborating on sprint planning in an office",
    },
    {
      icon: UserCog,
      title: "Dual Scrum Master & Dev",
      description:
        "Transform chaotic sprint planning into smooth, data-driven ceremonies with intelligent automation.",
      problem:
        "Exhausted from endless sprint planning meetings that create planning debt?",
      solution: "AI handles the planning while you focus on team success.",
      benefits: [
        "Automated sprint planning reduces meeting time by 80%.",
        "AI identifies risks before they become problems.",
        "Team capacity optimization prevents overcommitment.",
        "Ceremony automation keeps teams focused on delivery.",
        "Eliminate planning debt with patent-pending optimization algorithms.",
      ],
      metrics: [
        { value: "80%", label: "Time Saved" },
        { value: "4x faster", label: "Efficiency" },
        { value: "98%", label: "Accuracy" },
      ],
      image: dualScrumMasterImg,
      imageAlt:
        "Scrum master automating sprint ceremonies with analytics dashboard",
    },
    {
      icon: Building2,
      title: "Enterprise Teams Drowning in Complexity",
      description:
        "Scale agile practices without the chaos using enterprise-grade AI-native insights.",
      problem:
        "Struggling to coordinate multiple teams and projects while accumulating planning debt?",
      solution:
        "AI orchestrates complex workflows while maintaining visibility and control.",
      benefits: [
        "Multi-team coordination with intelligent dependency mapping.",
        "Enterprise-grade security with SOC 2 compliance.",
        "Advanced analytics reveal hidden bottlenecks.",
        "Custom workflows adapt to your organization's needs.",
        "Patent-pending algorithms eliminate enterprise planning debt.",
      ],
      metrics: [
        { value: "70%", label: "Time Saved" },
        { value: "6x faster", label: "Efficiency" },
        { value: "99.9%", label: "Accuracy" },
      ],
      image: enterpriseComplexityImg,
      imageAlt: "Enterprise program leaders reviewing multi-team dependencies",
    },
    {
      icon: Map,
      title: "Lost Startups Without Direction",
      description:
        "Turn chaos into clarity with AI-generated roadmaps and sprint plans for first-time founders.",
      problem:
        "Don't know where to start or how to prioritize your product without creating planning debt?",
      solution: "AI creates your first sprint plan in minutes, not weeks.",
      benefits: [
        "AI creates clear product roadmaps from scattered ideas.",
        "Automated prioritization based on market impact data.",
        "Step-by-step sprint planning for first-time founders.",
        "Real-time progress tracking keeps teams motivated.",
        "Patent-pending algorithms prevent planning debt from day one.",
      ],
      metrics: [
        { value: "85%", label: "Time Saved" },
        { value: "10x faster", label: "Efficiency" },
        { value: "92%", label: "Accuracy" },
      ],
      image: lostStartupsImg,
      imageAlt: "Startup founders collaborating on an AI-generated roadmap",
    },
    {
      icon: Puzzle,
      title: "Teams with Skill Mismatches",
      description:
        "Bridge capability gaps with intelligent task allocation and proactive coaching insights.",
      problem:
        "Team members struggling with tasks beyond their skills and creating planning debt?",
      solution:
        "AI assigns work based on actual capabilities and growth potential.",
      benefits: [
        "AI matches tasks to team member capabilities automatically.",
        "Skill gap analysis identifies training needs.",
        "Balanced workload distribution prevents burnout.",
        "Cross-training recommendations improve team resilience.",
        "Patent-pending algorithms reduce planning debt through smart allocation.",
      ],
      metrics: [
        { value: "65%", label: "Time Saved" },
        { value: "4x faster", label: "Efficiency" },
        { value: "91%", label: "Accuracy" },
      ],
      image: skillMismatchImg,
      imageAlt:
        "Team reviewing AI recommendations for skill-based work distribution",
    },
    {
      icon: Lightbulb,
      title: "Beginners Turning Ideas into Reality",
      description:
        "Democratize product development with AI-guided planning that makes complex projects simple.",
      problem:
        "Have an idea but don't know how to start building it without accumulating planning debt?",
      solution:
        "AI transforms your vision into a step-by-step development plan.",
      benefits: [
        "AI breaks down complex ideas into simple, actionable tasks.",
        "Guided sprint planning for first-time developers.",
        "Automated best practices prevent common mistakes.",
        "Progress tracking keeps beginners motivated and on track.",
        "Patent-pending algorithms eliminate planning debt for beginners.",
      ],
      metrics: [
        { value: "90%", label: "Time Saved" },
        { value: "15x faster", label: "Efficiency" },
        { value: "88%", label: "Accuracy" },
      ],
      image: beginnersImg,
      imageAlt: "First-time builders following AI-guided sprint plan",
    },
    {
      icon: Shield,
      title: "Teams Struggling with Scope Creep",
      description:
        "Maintain focus with AI that protects against runaway requirements while staying adaptable.",
      problem:
        "Projects that keep growing beyond the original scope and creating planning debt?",
      solution:
        "AI maintains project boundaries while adapting to necessary changes.",
      benefits: [
        "AI identifies scope creep before it derails projects.",
        "Automated change impact analysis quantifies trade-offs.",
        "Smart requirement prioritization keeps focus.",
        "Real-time progress alerts prevent delays.",
        "Patent-pending algorithms prevent planning debt accumulation.",
      ],
      metrics: [
        { value: "70%", label: "Time Saved" },
        { value: "5x faster", label: "Efficiency" },
        { value: "95%", label: "Accuracy" },
      ],
      image: scopeCreepImg,
      imageAlt: "Product team analyzing scope changes inside SprintiQ",
    },
    {
      icon: Code,
      title: "Individual Contributor Dev Scrum Masters",
      description:
        "Lead your team and ship code simultaneously by automating operational overhead.",
      problem:
        "Struggling to balance coding and team leadership while managing planning debt?",
      solution:
        "AI automates sprint management so you can code and lead effectively.",
      benefits: [
        "Git integration automatically links stories to commits.",
        "Code-aware metrics track technical debt and test coverage.",
        "Automated ceremonies with velocity forecasts.",
        "Developer dashboards gamify sprint goals.",
        "Patent-pending algorithms reduce administrative overhead by 70%.",
      ],
      metrics: [
        { value: "70%", label: "Time Saved" },
        { value: "25% faster", label: "Efficiency" },
        { value: "85%", label: "Accuracy" },
      ],
      image: icScrumMasterImg,
      imageAlt: "Developer-scrum master reviewing AI-powered dashboards",
    },
    {
      icon: Layers,
      title: "Technical Debt Balance Management",
      description:
        "Manage features and technical debt together with data-driven dual-track planning.",
      problem:
        "Can't justify technical debt work to stakeholders while managing planning debt?",
      solution:
        "AI provides objective data for technical investment discussions.",
      benefits: [
        "Dual-track planning for features and technical improvements.",
        "Impact analysis shows technical debt effect on velocity.",
        "Executive reports with technical investment ROI.",
        "Data-driven capacity planning for technical debt.",
        "Patent-pending algorithms secure 30% sprint capacity for technical debt.",
      ],
      metrics: [
        { value: "60%", label: "Time Saved" },
        { value: "30%", label: "Sprint Capacity Secured" },
        { value: "90%", label: "Accuracy" },
      ],
      image: technicalDebtImg,
      imageAlt: "Engineering leadership reviewing technical debt analytics",
    },
    {
      icon: GitBranch,
      title: "Post Series A Startups",
      description:
        "Scale from 15 to 45 engineers while maintaining delivery velocity and investor confidence.",
      problem:
        "Struggling to coordinate multiple teams and report to investors while managing planning debt?",
      solution:
        "AI orchestrates complex workflows and automates investor reporting.",
      benefits: [
        "Cross-team dependency mapping and critical path analysis.",
        "Synchronized sprint planning with milestone tracking.",
        "Gradual rollout with change management tracking.",
        "Automated board deck generation with KPIs.",
        "Patent-pending algorithms reduce coordination overhead by 50%.",
      ],
      metrics: [
        { value: "80%", label: "Time Saved" },
        { value: "3x growth", label: "Efficiency" },
        { value: "95%", label: "Accuracy" },
      ],
      image: postSeriesAImg,
      imageAlt: "Scaling startup aligning cross-team plans in SprintiQ",
    },
    {
      icon: BarChart3,
      title: "Investor Reporting Automation",
      description:
        "Automate quarterly board preparation with predictive analytics that inspire confidence.",
      problem:
        "Spending weeks preparing board decks while managing planning debt?",
      solution:
        "AI generates comprehensive investor reports with predictive analytics.",
      benefits: [
        "Executive dashboards with automated board deck generation.",
        "Predictive analytics based on historical velocity and backlog.",
        "Risk assessment with quantified impact analysis.",
        "Competitive positioning against industry benchmarks.",
        "Patent-pending algorithms reduce board preparation time by 80%.",
      ],
      metrics: [
        { value: "80%", label: "Time Saved" },
        { value: "95% confidence", label: "Forecast Certainty" },
        { value: "90%", label: "Accuracy" },
      ],
      image: investorReportingImg,
      imageAlt: "Executive reviewing automated investor-ready board deck",
    },
  ];
  const industryHighlights = [
    {
      number: "01",
      title: "SaaS & Technology",
      description: "Ship features 3x faster with AI-optimized sprint planning.",
      stat: "3x faster delivery",
      tags: ["SaaS & Technology", "SaaS"],
      image: industrySaaSImg,
      imageAlt: "Product team reviewing AI-optimized release roadmap",
    },
    {
      number: "02",
      title: "Financial Services",
      description: "Maintain compliance while accelerating development cycles.",
      stat: "50% faster compliance",
      tags: ["Financial Services", "FinTech"],
      image: industryFinanceImg,
      imageAlt: "Financial services leaders analyzing compliance dashboards",
    },
    {
      number: "03",
      title: "Healthcare",
      description:
        "Deliver patient-critical systems with zero tolerance for errors.",
      stat: "99.9% accuracy",
      tags: ["Healthcare", "Life Sciences"],
      image: industryHealthcareImg,
      imageAlt:
        "Healthcare team coordinating patient-critical software delivery",
    },
    {
      number: "04",
      title: "E-commerce",
      description:
        "Optimize customer experience with data-driven feature prioritization.",
      stat: "2x customer satisfaction",
      tags: ["E-commerce", "Digital Retail"],
      image: industryEcommerceImg,
      imageAlt:
        "E-commerce specialists optimizing customer journeys on dashboards",
    },
  ];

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
            src={useCaseBg}
            alt="Pricing background image"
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
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
            data-testid="text-page-title"
          >
            Use Cases for every team
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto mb-3 px-4">
            Tired of endless sprint planning meetings? Stressed by inaccurate
            story points? SprintiQ eliminates the chaos of traditional Scrum
            with AI-Native precision.
          </p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm sm:text-base md:text-lg lg:text-xl font-semibold mb-4 px-4"
          >
            Turn your project management stress into success with data-driven
            accuracy.
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 sm:py-16 md:py-24 bg-card relative overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2">
            Perfect for every role
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
            Whether you're a product manager, developer, scrum master, or
            enterprise leader, SprintiQ adapts to your workflow and enhances
            your productivity.
          </p>
        </motion.div>
        <section className="py-12 sm:py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={index}
                >
                  <UseCaseCard {...useCase} index={index} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24 bg-muted/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-2 rounded-2xl sm:rounded-3xl bg-primary text-primary-foreground p-6 sm:p-8 md:p-12 shadow-lg relative overflow-hidden"
            >
              <div className="absolute -bottom-16 -right-12 h-64 w-64 rounded-full bg-primary-foreground/15 blur-3xl" />
              <div className="relative z-10 space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2 sm:gap-3 text-primary-foreground/80 uppercase tracking-[0.35em] text-xs sm:text-sm font-semibold">
                  <span className="h-0.5 w-6 sm:w-8 bg-primary-foreground/60 rounded-full" />
                  Industries
                  <span className="h-0.5 w-6 sm:w-8 bg-primary-foreground/60 rounded-full" />
                </div>
                <div className="space-y-3 sm:space-y-4">
                  <h2
                    className="text-2xl sm:text-3xl md:text-4xl font-bold"
                    data-testid="text-industries-heading"
                  >
                    Trusted by Leading Industries
                  </h2>
                  <p className="text-base sm:text-lg text-primary-foreground/95 leading-relaxed">
                    SprintiQ adapts to the unique needs of different industries,
                    providing specialized solutions for your specific
                    challenges.
                  </p>
                  <p className="text-primary-foreground/85 leading-relaxed text-xs sm:text-sm md:text-base max-w-2xl">
                    Whether you&apos;re accelerating SaaS releases, securing
                    financial workflows, delivering patient-critical systems, or
                    harmonizing large retail programs, SprintiQ gives every team
                    a proven AI playbook.
                  </p>
                </div>
              </div>
            </motion.div>

            {industryHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                variants={industryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
              >
                <div className="h-full rounded-2xl sm:rounded-3xl border border-border bg-background p-4 sm:p-6 md:p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
                  {highlight.image && (
                    <div className="mb-4 sm:mb-6">
                      <img
                        src={highlight.image}
                        alt={highlight.imageAlt ?? highlight.title}
                        className="h-32 sm:h-40 w-full rounded-xl sm:rounded-2xl object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-4 mb-3 sm:mb-4">
                    <div>
                      <h3 className="mt-2 sm:mt-3 text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
                        {highlight.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6">
                    {highlight.description}
                  </p>
                  <div>
                    <span className="text-lg sm:text-xl text-primary">
                      {highlight.stat}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
                  From idea to reality
                </h2>

                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl">
                  Even beginners can turn an idea into reality – ideas become
                  reality. SprintiQ democratizes product development with
                  AI-guided planning.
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
                      title:
                        "AI breaks down complex ideas into simple, actionable tasks",
                      description:
                        "Over 40% of time consumed with market research, business model validation, and story creation. Significant bottlenecks in foundational work and upfront analysis.",
                    },
                    {
                      title: "Guided sprint planning for first-time developers",
                      description:
                        "Stories don't translate to consistent designs with design-to-development handoff breaking workflows. Disconnect between design specifications and implementation.",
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
                      <h3 className="text-sm sm:text-base flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />{" "}
                        {item.title}
                      </h3>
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
                  <h3 className="text-lg sm:text-xl font-bold">
                    No Experience Required
                  </h3>

                  <span className="text-sm sm:text-base text-primary mb-2 sm:mb-3 block">
                    AI guides you through every step
                  </span>
                  <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3">
                    "I had an idea for an app but no clue how to build it.
                    SprintiQ broke down my vision into simple steps and guided
                    me through my first sprint. Now I'm shipping features like a
                    pro!"
                  </p>
                  <div className="flex divide-x divide-border pt-4 sm:pt-6">
                    {[
                      { value: "90%", label: "Time Saved" },
                      { value: "15x", label: "Efficiency" },
                      { value: "88%", label: "Accuracy" },
                    ].map((metric, idx) => (
                      <div
                        key={idx}
                        className="flex-1 text-center py-3 sm:py-4 px-1 sm:px-2"
                        data-testid={`text-metric-${idx}`}
                      >
                        <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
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
                src={ideaToProductImg}
                alt="Idea to reality"
                width={600}
                height={600}
                className="w-full h-auto rotate-[5deg] rounded-2xl sm:rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <CTASection
        title="Stop stressing about sprint planning"
        description="Join 10,000+ teams who've eliminated the chaos of traditional Scrum. Get AI-Native accuracy, automated planning, and stress-free sprints."
        primaryCTA="Start Free Trial"
        secondaryCTA="Contact Us"
      />
    </div>
  );
}
