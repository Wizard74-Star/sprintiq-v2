import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CTASection from "@/components/CTASection";
import ScrollCube from "@/components/ScrollCube";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Zap,
  Brain,
  Users,
  Target,
  TrendingUp,
  ArrowRight,
  Quote,
} from "lucide-react";
import JiraSvg from "@/components/svg/app/JiraSvg";
import GithubSvg from "@/components/svg/app/GithubSvg";
import SlackSvg from "@/components/svg/app/SlackSvg";
import TrelloSvg from "@/components/svg/app/TrelloSvg";
import AsanaSvg from "@/components/svg/app/AsanaSvg";
import NotionSvg from "@/components/svg/app/NotionSvg";
import { ClickUpSvg } from "@/components/svg/app/ClickUpSvg";
import { MondaySvg } from "@/components/svg/app/MondaySvg";
import { AirtableSvg } from "@/components/svg/app/AirtableSvg";
import LinearSvg from "@/components/svg/app/LinearSvg";
import FigmaSvg from "@/components/svg/app/FigmaSvg";
import ZapierSvg from "@/components/svg/app/ZapierSvg";
import GoogleDriveSvg from "@/components/svg/app/GoogleDriveSvg";
import MSteamsSvg from "@/components/svg/app/MSteamsSvg";
import SalesforceSvg from "@/components/svg/app/SalesforceSvg";

import dashboardImage from "@assets/generated_images/AI_sprint_planning_dashboard_db04b0df.png";
import sprintPlanningImage from "@assets/generated_images/Sprint_planning_dashboard_fd8eadeb.png";
import analyticsImage from "@assets/generated_images/Analytics_dashboard_74e8e0f9.png";
import teamCollaborationImage from "@assets/generated_images/Team_collaboration_view_0e80bb64.png";
import sprintiqLogo from "@assets/sprintiq (1)_1762423827337.png";
import jenniferImage from "@assets/stock_images/professional_busines_2b4229d2.jpg";
import michaelImage from "@assets/stock_images/professional_busines_378c3e3a.jpg";
import sarahImage from "@assets/stock_images/professional_busines_224e1b42.jpg";

// Company logos
import usdaLogo from "@assets/generated_images/companies/usda.svg";
import theVaLogo from "@assets/generated_images/companies/the_va.png";
import stanfordLogo from "@assets/generated_images/companies/stanford.png";
import otsukaLogo from "@assets/generated_images/companies/otsuka.svg";
import ibmLogo from "@assets/generated_images/companies/ibm.png";
import beejernLogo from "@assets/generated_images/companies/beejern.svg";
import bahLogo from "@assets/generated_images/companies/bah.svg";
import a4dLogo from "@assets/generated_images/companies/a4d.png";
import ubisoftLogo from "@assets/generated_images/companies/ubisoft.png";
import { GanttSvg } from "@/components/svg/pm/GanttSvg";
import { SprintSvg } from "@/components/svg/pm/SprintSvg";
import { IntegrationSvg } from "@/components/svg/pm/IntegrationSvg";
import { AISvg } from "@/components/svg/pm/AISvg";
import { BacklogSvg } from "@/components/svg/pm/BacklogSvg";
import { CollaborationSvg } from "@/components/svg/pm/CollaborationSvg";
import { SecuritySvg } from "@/components/svg/pm/SecuritySvg";
import { WhatSvg } from "@/components/svg/WhatSvg";
import { QuestionSvg } from "@/components/svg/QuestionSvg";

const heroVersions = [
  {
    title: "Predict Sprint Disasters 3 Weeks Early",
    subtitle: "Join 200+ teams preventing death spirals with AI",
  },
  {
    title: "Stop Planning. Start Shipping.",
    subtitle: "AI that prevents 90% of sprint failures before they happen",
  },
  {
    title: "Your AI Native PM Team",
    subtitle: "Replace 3 PMs with 1 + SprintiQ. Save $470K/year.",
  },
];

// Animated Counter Component
function AnimatedMetric({
  number,
  label,
  index,
  isVisible,
  numberClassName = "text-3xl md:text-4xl font-bold text-primary mb-2",
  labelClassName = "text-sm text-muted-foreground font-medium",
  testIdPrefix = "metric",
  numberStyle,
  labelStyle,
}: {
  number: string;
  label: string;
  index: number;
  isVisible: boolean;
  numberClassName?: string;
  labelClassName?: string;
  testIdPrefix?: string;
  numberStyle?: React.CSSProperties;
  labelStyle?: React.CSSProperties;
}) {
  const parseNumber = (str: string) => {
    const hasPlus = str.includes("+");
    const hasDollar = str.includes("$");
    const hasPercent = str.includes("%");
    const hasM = str.includes("M");

    const numStr = str.replace(/[^0-9.]/g, "");
    const value = parseFloat(numStr);

    return { value, hasPlus, hasDollar, hasPercent, hasM };
  };

  const { value, hasPlus, hasDollar, hasPercent, hasM } = parseNumber(number);
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isVisible && !hasAnimated.current) {
      hasAnimated.current = true;
      const duration = 2000; // 2 seconds
      const startTime = Date.now();
      const startValue = 0;
      const endValue = value;

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (endValue - startValue) * easeOut;

        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(endValue);
        }
      };

      // Start animation after a small delay
      setTimeout(() => {
        requestAnimationFrame(animate);
      }, 300 + index * 100);
    }
  }, [isVisible, value, index]);

  const formatNumber = (num: number) => {
    let formatted = "";

    if (hasDollar) formatted += "$";

    if (hasM) {
      formatted += Math.round(num).toLocaleString();
      formatted += "M";
    } else if (hasPercent) {
      formatted += Math.round(num).toLocaleString();
      formatted += "%";
    } else {
      formatted += Math.round(num).toLocaleString();
    }

    if (hasPlus) formatted += "+";

    return formatted;
  };

  return (
    <div className="text-center" data-testid={testIdPrefix}>
      <div
        className={numberClassName}
        style={numberStyle}
        data-testid={`text-${testIdPrefix}-number`}
      >
        {formatNumber(displayValue)}
      </div>
      <div
        className={labelClassName}
        style={labelStyle}
        data-testid={`text-${testIdPrefix}-label`}
      >
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);
  const [currentVersion, setCurrentVersion] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<number>>(
    new Set()
  );
  const [integrationProgress, setIntegrationProgress] = useState(0);
  const [aiPlatformProgress, setAiPlatformProgress] = useState(0);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [expandedTestimonial, setExpandedTestimonial] = useState<number | null>(
    0
  );
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const integrationContainerRef = useRef<HTMLDivElement>(null);
  const aiPlatformSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ticking = false;
    let currentProgress = 0;

    const easeOutCubic = (x: number): number => {
      return 1 - Math.pow(1 - x, 3);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const viewportHeight = window.innerHeight;
          const parallaxDuration = viewportHeight * 2;

          const rawProgress = Math.min(scrolled / parallaxDuration, 1);
          const easedProgress = easeOutCubic(rawProgress);

          currentProgress = easedProgress;
          setScrollY(scrolled);
          setHeroScrollProgress(easedProgress);

          const newVersion = Math.floor(easedProgress * 3);
          const clampedVersion = Math.min(newVersion, 2);

          if (clampedVersion !== currentVersion) {
            setIsAnimating(true);
            setTimeout(() => {
              setCurrentVersion(clampedVersion);
              setIsAnimating(false);
            }, 150);
          }

          sectionRefs.current.forEach((section, index) => {
            if (section) {
              const rect = section.getBoundingClientRect();
              const isVisible =
                rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
              if (isVisible && !visibleSections.has(index)) {
                setVisibleSections((prev) => new Set(prev).add(index));
              }
            }
          });

          // AI Platform section parallax (similar to hero and integration)
          if (aiPlatformSectionRef.current) {
            const container = aiPlatformSectionRef.current;
            const containerRect = container.getBoundingClientRect();
            const containerTop = containerRect.top + scrolled;
            const viewportHeight = window.innerHeight;

            // Calculate progress: starts when container enters viewport
            const scrollStart = containerTop - viewportHeight + 600;
            const scrollEnd = containerTop + containerRect.height;
            const scrollRange = scrollEnd - scrollStart;

            const rawProgress = (scrolled - scrollStart) / scrollRange;
            const clampedProgress = Math.max(0, Math.min(1, rawProgress));
            const easedProgress = easeOutCubic(clampedProgress);

            setAiPlatformProgress(easedProgress);

            // Determine active feature index (0, 1, or 2)
            const featureIndex = Math.floor(easedProgress * 3);
            const clampedFeatureIndex = Math.min(featureIndex, 2);
            setActiveFeatureIndex(clampedFeatureIndex);
          }

          // Integration section parallax (similar to hero)
          if (integrationContainerRef.current) {
            const container = integrationContainerRef.current;
            const containerRect = container.getBoundingClientRect();
            const containerTop = containerRect.top + scrolled;
            const viewportHeight = window.innerHeight;

            // Calculate progress: starts when container enters viewport
            const scrollStart = containerTop - viewportHeight;
            const scrollEnd = containerTop + containerRect.height;
            const scrollRange = scrollEnd - scrollStart;

            const rawProgress = (scrolled - scrollStart) / scrollRange;
            const clampedProgress = Math.max(0, Math.min(1, rawProgress));
            const easedProgress = easeOutCubic(clampedProgress);

            setIntegrationProgress(easedProgress);
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleSections, currentVersion]);
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Sprint Planning",
      description:
        "Leverage machine learning to automatically optimize sprint workloads and predict delivery timelines with unprecedented accuracy.",
      features: [
        "Automated workload optimization",
        "Delivery timeline predictions",
        "Machine learning algorithms",
        "Historical data analysis",
      ],
    },
    {
      icon: Sparkles,
      title: "Intelligent Task Distribution",
      description:
        "AI algorithms analyze team skills and capacity to recommend optimal task assignments for maximum productivity.",
      features: [
        "Skill-based matching",
        "Capacity analysis",
        "Optimal task assignments",
        "Productivity optimization",
      ],
    },
    {
      icon: Zap,
      title: "Automated Workflow",
      description:
        "Streamline repetitive tasks with intelligent automation, freeing your team to focus on high-value work.",
      features: [
        "Intelligent automation",
        "Repetitive task elimination",
        "Workflow streamlining",
        "High-value work focus",
      ],
    },
    {
      icon: Target,
      title: "Predictive Analytics",
      description:
        "Get data-driven insights into sprint velocity, bottlenecks, and team performance trends.",
      features: [
        "Sprint velocity insights",
        "Bottleneck identification",
        "Performance trend analysis",
        "Data-driven recommendations",
      ],
    },
    {
      icon: Users,
      title: "Real-Time Collaboration",
      description:
        "Keep your entire team synchronized with live updates, comments, and collaborative planning tools.",
      features: [
        "Live updates",
        "Team synchronization",
        "Collaborative planning",
        "Real-time comments",
      ],
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description:
        "AI learns from your team's patterns to provide increasingly accurate recommendations over time.",
      features: [
        "Pattern learning",
        "Accuracy improvement",
        "Adaptive recommendations",
        "Performance optimization",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Parallax container - provides scroll height */}
      <div className="relative" style={{ height: "calc(100vh + 200vh)" }}>
        {/* Hero section - sticky during parallax */}
        <section
          ref={heroRef}
          className="sticky top-16 h-[calc(100vh-4rem)] overflow-visible"
          style={{
            zIndex: 10,
          }}
        >
          {/* Base solid background */}
          <div className="absolute inset-0 bg-background z-0"></div>

          {/* Elegant radial gradient wash */}
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(1200px_600px at 80% -10%, rgba(59,130,246,0.12), transparent 60%), radial-gradient(800px_400px at 10% 10%, rgba(59,130,246,0.10), transparent 55%)",
            }}
          ></div>

          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 z-10"
            style={{
              opacity: 0.12,
              backgroundImage:
                "linear-gradient(rgba(120,120,120,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(120,120,120,0.35) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          ></div>

          {/* Soft angle glow from top-right */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent z-10"></div>

          {/* Animated background accents */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
            <div
              className="absolute w-[520px] h-[520px] bg-primary/15 rounded-full blur-3xl"
              style={{
                top: `${40 + heroScrollProgress * 90}px`,
                right: `${-120 + heroScrollProgress * 70}px`,
              }}
            />
            <div
              className="absolute w-[420px] h-[420px] bg-primary/10 rounded-full blur-3xl"
              style={{
                top: `${280 - heroScrollProgress * 70}px`,
                left: `${-60 - heroScrollProgress * 50}px`,
              }}
            />
            <div
              className="absolute w-[320px] h-[320px] bg-primary/20 rounded-full blur-3xl"
              style={{
                bottom: `${120 + heroScrollProgress * 90}px`,
                right: `${120 - heroScrollProgress * 30}px`,
              }}
            />
            {/* Sparkle dots */}
            <div className="absolute left-[8%] top-[22%] w-1 h-1 bg-primary/60 rounded-full shadow-[0_0_12px_theme(colors.primary/0.6)]"></div>
            <div className="absolute left-[62%] top-[18%] w-1 h-1 bg-primary/60 rounded-full shadow-[0_0_12px_theme(colors.primary/0.6)]"></div>
            <div className="absolute left-[78%] top-[56%] w-1 h-1 bg-primary/60 rounded-full shadow-[0_0_12px_theme(colors.primary/0.6)]"></div>
          </div>
          {/* Hero content */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-0 h-full flex items-center z-30">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center w-full py-8 sm:py-12 md:py-16 lg:py-24">
              {/* Left: Copy */}
              <div className="space-y-6 sm:space-y-8 lg:pr-8">
                <div className="space-y-4 sm:space-y-6">
                  {/* Badge */}
                  <div
                    className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-background/80 backdrop-blur border border-primary/20 shadow-sm"
                    data-testid="hero-badge"
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wide">
                      AI-Powered Sprint Planning
                    </span>
                  </div>

                  {/* Title */}
                  <h1
                    className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight transition-all duration-150 ease-out ${
                      isAnimating
                        ? "opacity-0 translate-y-2"
                        : "opacity-100 translate-y-0"
                    }`}
                    data-testid="text-hero-title"
                    style={{ willChange: "opacity, transform" }}
                  >
                    <span className="bg-gradient-to-b from-foreground to-foreground/80 bg-clip-text text-transparent">
                      {heroVersions[currentVersion].title}
                    </span>
                  </h1>

                  {/* Subtitle */}
                  <p
                    className={`text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed transition-all duration-150 ease-out ${
                      isAnimating ? "opacity-0" : "opacity-100"
                    }`}
                    data-testid="text-hero-subtitle"
                    style={{ willChange: "opacity" }}
                  >
                    {heroVersions[currentVersion].subtitle}
                  </p>

                  {/* Accent underline */}
                  <div className="h-1 w-20 sm:w-24 rounded-full bg-gradient-to-r from-primary to-primary/20"></div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                  <Link href="/pricing" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="group w-full sm:w-auto min-h-11 sm:min-h-12 px-6 sm:px-8 text-sm sm:text-base font-semibold shadow-[0_10px_30px_-12px_theme(colors.primary/0.45)]"
                      data-testid="button-hero-cta-primary"
                    >
                      Start 3-Day Free Trial
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/pricing" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto min-h-11 sm:min-h-12 px-6 sm:px-8 text-sm sm:text-base font-semibold bg-background/70 backdrop-blur border-foreground/10"
                      data-testid="button-hero-cta-secondary"
                    >
                      See Pricing
                    </Button>
                  </Link>
                </div>

                {/* Trust metrics as glass bar */}
                <div className="pt-4 sm:pt-6" data-testid="trust-bar">
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-8 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-background/60 backdrop-blur border">
                    <AnimatedMetric
                      number="200+"
                      label="Product Teams"
                      index={0}
                      isVisible={true}
                      numberClassName="text-xl sm:text-2xl md:text-3xl font-bold text-primary"
                      labelClassName="text-[10px] sm:text-xs md:text-sm text-muted-foreground mt-1"
                      testIdPrefix="trust-metric-teams"
                    />
                    <AnimatedMetric
                      number="80%"
                      label="Sprint Success Rate"
                      index={1}
                      isVisible={true}
                      numberClassName="text-xl sm:text-2xl md:text-3xl font-bold text-primary"
                      labelClassName="text-[10px] sm:text-xs md:text-sm text-muted-foreground mt-1"
                      testIdPrefix="trust-metric-success"
                    />
                    <AnimatedMetric
                      number="$112M"
                      label="Saved"
                      index={2}
                      isVisible={true}
                      numberClassName="text-xl sm:text-2xl md:text-3xl font-bold text-primary"
                      labelClassName="text-[10px] sm:text-xs md:text-sm text-muted-foreground mt-1"
                      testIdPrefix="trust-metric-savings"
                    />
                  </div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground italic pt-2 sm:pt-3 flex items-center gap-1.5 sm:gap-2">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    No credit card required
                  </p>
                </div>
              </div>

              {/* Right: Visual */}
              <div className="relative lg:block">
                <div className="absolute -inset-6 bg-gradient-to-r from-primary/15 to-primary/5 rounded-3xl blur-3xl opacity-50"></div>
                <div className="relative rounded-3xl p-2 ">
                  <div className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-primary/60 blur-lg opacity-50"></div>
                  <div className="absolute -bottom-3 -right-3 h-6 w-6 rounded-full bg-primary/60 blur-lg opacity-50"></div>

                  <ScrollCube scrollProgress={heroScrollProgress} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Trust Bar - Scrolling Logos */}
      <section
        className="py-6 sm:py-8 md:py-12 bg-muted/30 border-y overflow-hidden relative"
        style={{ zIndex: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6">
          <p className="text-center text-xs sm:text-sm text-muted-foreground font-medium">
            Trusted by innovative teams at
          </p>
        </div>
        <div className="relative overflow-hidden w-full">
          <div className="flex animate-marquee items-center will-change-transform whitespace-nowrap">
            {/* First set of logos */}
            {[
              { src: usdaLogo, alt: "USDA" },
              { src: theVaLogo, alt: "The VA" },
              { src: stanfordLogo, alt: "Stanford" },
              { src: otsukaLogo, alt: "Otsuka" },
              { src: ibmLogo, alt: "IBM" },
              { src: beejernLogo, alt: "Beejern" },
              { src: bahLogo, alt: "BAH" },
              { src: a4dLogo, alt: "A4D" },
              { src: ubisoftLogo, alt: "Ubisoft" },
            ].map((company, index) => (
              <div
                key={`logo-1-${index}`}
                className="flex-shrink-0 mx-4 sm:mx-6 md:mx-8 lg:mx-12 flex items-center justify-center"
              >
                <img
                  src={company.src}
                  alt={company.alt}
                  className="h-6 sm:h-8 md:h-10 lg:h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {[
              { src: usdaLogo, alt: "USDA" },
              { src: theVaLogo, alt: "The VA" },
              { src: stanfordLogo, alt: "Stanford" },
              { src: otsukaLogo, alt: "Otsuka" },
              { src: ibmLogo, alt: "IBM" },
              { src: beejernLogo, alt: "Beejern" },
              { src: bahLogo, alt: "BAH" },
              { src: a4dLogo, alt: "A4D" },
              { src: ubisoftLogo, alt: "Ubisoft" },
            ].map((company, index) => (
              <div
                key={`logo-2-${index}`}
                className="flex-shrink-0 mx-4 sm:mx-6 md:mx-8 lg:mx-12 flex items-center justify-center"
              >
                <img
                  src={company.src}
                  alt={company.alt}
                  className="h-6 sm:h-8 md:h-10 lg:h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <div
        className="relative bg-background"
        style={{
          zIndex: 20,
        }}
      >
        <section
          ref={(el) => (sectionRefs.current[2] = el as HTMLDivElement | null)}
          className="py-12 sm:py-16 md:py-24 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${
                visibleSections.has(2)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
                data-testid="text-transform-heading"
              >
                Transform Your Agile Planning
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto px-4">
                AI-native agile planning that reduces planning time by 80% and
                improves sprint success rates by 95%
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  title: "AI Story Generation",
                  description:
                    "Transform scattered requirements into detailed, actionable user stories in seconds with AI trained on real-world project successes.",
                  bullets: [
                    "Professional agile format (As a/I want/So that)",
                    "Detailed acceptance criteria generation",
                    "Multiple story variations per feature",
                    "Persona-based story customization",
                  ],
                  metric: "80% faster story creation",
                  icon: <AISvg color="#9810FA" />,
                  bgColor: "bg-purple-50",
                  iconColor: "text-purple-600",
                  buttonBg: "bg-purple-100",
                  buttonText: "text-purple-600",
                },
                {
                  title: "Smart Sprint Planning",
                  description:
                    "Intelligent capacity estimation and risk assessment based on team performance and historical data.",
                  bullets: [
                    "Automated story point estimation",
                    "Capacity planning",
                    "Risk assessment",
                    "Performance predictions",
                  ],
                  metric: "95% sprint success rate",
                  icon: <SprintSvg color="#2563eb" />,
                  bgColor: "bg-blue-50",
                  iconColor: "text-blue-600",
                  buttonBg: "bg-blue-100",
                  buttonText: "text-blue-600",
                },
                {
                  title: "Backlog Prioritization",
                  description:
                    "AI-Native prioritization that considers business value, complexity, and dependencies automatically.",
                  bullets: [
                    "Multi-factor weighted scoring",
                    "Dynamic priority updates",
                    "Dependency-aware sequencing",
                    "Value vs. effort optimization",
                  ],
                  metric: "3x faster prioritization",
                  icon: <BacklogSvg color="#0092B8" />,
                  bgColor: "bg-cyan-50",
                  iconColor: "text-cyan-600",
                  buttonBg: "bg-cyan-100",
                  buttonText: "text-cyan-600",
                },
                {
                  title: "Real-time Collaboration",
                  description:
                    "Keep everyone aligned with real-time updates, comments, and progress tracking across all sprints.",
                  bullets: [
                    "Real-time updates",
                    "Team comments and discussions",
                    "Progress tracking",
                    "Notification system",
                  ],
                  metric: "Eliminate coordination delays",
                  icon: <CollaborationSvg color="#F54A00" />,
                  bgColor: "bg-orange-50",
                  iconColor: "text-orange-600",
                  buttonBg: "bg-orange-100",
                  buttonText: "text-orange-600",
                },
                {
                  title: "Enterprise Security",
                  description:
                    "Bank-level security with SOC 2 compliance, data encryption, and enterprise-grade reliability.",
                  bullets: [
                    "SOC 2 compliance",
                    "Data encryption at rest and in transit",
                    "99.9% uptime guarantee",
                    "Enterprise-grade reliability",
                  ],
                  metric: "99.9% uptime guarantee",
                  icon: <SecuritySvg color="#E60076" />,
                  bgColor: "bg-pink-50",
                  iconColor: "text-pink-600",
                  buttonBg: "bg-pink-100",
                  buttonText: "text-pink-600",
                },
                {
                  title: "Core Integrations",
                  description:
                    "Connect with Jira, GitHub, Slack, and 100+ tools for a unified agile workflow experience.",
                  bullets: [
                    "130+ one-click integrations",
                    "Jira, GitHub, Slack",
                    "Google Sheets and Excel",
                    "Zero setup time",
                  ],
                  metric: "Zero setup time",
                  icon: <IntegrationSvg color="#009966" />,
                  bgColor: "bg-emerald-50",
                  iconColor: "text-emerald-600",
                  buttonBg: "bg-emerald-100",
                  buttonText: "text-emerald-600",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className={`relative overflow-hidden transition-all border-0 duration-700 group shadow-md hover:shadow-lg flex flex-col h-full ${
                    visibleSections.has(2)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  } ${item.bgColor}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  data-testid={`card-transform-${index}`}
                >
                  <CardHeader className="relative p-4 sm:p-6 flex-1 flex flex-col">
                    <div
                      className={`h-12 w-12 sm:h-16 sm:w-16 rounded-xl  flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-all duration-300`}
                    >
                      {item.icon}
                    </div>
                    <CardTitle
                      className={`text-xl sm:text-2xl font-bold mb-2 sm:mb-3 ${item.iconColor}`}
                      data-testid={`text-transform-title-${index}`}
                    >
                      {item.title}
                    </CardTitle>
                    <CardDescription
                      className="text-sm sm:text-base leading-relaxed text-gray-700 mb-3 sm:mb-4"
                      data-testid={`text-transform-description-${index}`}
                    >
                      {item.description}
                    </CardDescription>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {item.bullets.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="flex items-start gap-2 text-xs sm:text-sm text-gray-600"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 rounded-full ${item.iconColor} bg-current flex-shrink-0`}
                          ></span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0 mt-auto">
                    <button
                      className={`${item.buttonBg} ${item.buttonText} hover:opacity-90 font-medium rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 w-full inline-flex items-center justify-center transition-opacity no-default-hover-elevate text-xs sm:text-sm`}
                      data-testid={`button-explore-${index}`}
                    >
                      {item.metric}
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* AI Platform Parallax Container */}
        <div
          ref={aiPlatformSectionRef}
          className="relative"
          style={{ height: "calc(100vh + 200vh)" }}
        >
          <section
            ref={(el) => (sectionRefs.current[1] = el as HTMLDivElement | null)}
            className="sticky top-0 h-screen bg-background overflow-hidden"
          >
            <div className="h-full flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
                <div
                  className={`transition-all duration-700 ${
                    visibleSections.has(1)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-12"
                  }`}
                >
                  <h2
                    className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6"
                    data-testid="text-ai-platform-heading"
                  >
                    The Most Advanced AI-Native Agile Platform
                  </h2>
                  <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6">
                    SprintiQ combines cutting-edge artificial intelligence with
                    proven agile methodologies to deliver unprecedented insights
                    into your team's performance.
                  </p>
                  <ul className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                    {[
                      {
                        title: "Smart Sprint Optimization",
                        desc: "AI analyzes historical data to recommend optimal sprint capacity and task distribution.",
                        image: sprintPlanningImage,
                      },
                      {
                        title: "Predictive Insights",
                        desc: "Know exactly when your sprint will complete with AI-powered timeline predictions.",
                        image: analyticsImage,
                      },
                      {
                        title: "Continuous Learning",
                        desc: "The platform gets smarter with every sprint, adapting to your team's unique workflow.",
                        image: teamCollaborationImage,
                      },
                    ].map((item, index) => {
                      const isActive = activeFeatureIndex === index;
                      const scale = isActive ? 1.15 : 1;
                      const opacity = isActive ? 1 : 0.6;

                      return (
                        <li
                          key={index}
                          className={`flex items-start gap-3 transition-all duration-500 ${
                            visibleSections.has(1)
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-8"
                          }`}
                          style={{
                            transitionDelay: `${(index + 1) * 150}ms`,
                            transform: `scale(${scale})`,
                            opacity: opacity,
                            transformOrigin: "left center",
                          }}
                        >
                          <div
                            className={`h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 hover-elevate transition-all duration-300 ${
                              isActive ? "bg-primary/20 scale-125" : ""
                            }`}
                          >
                            <ArrowRight
                              className={`h-4 w-4 text-primary transition-all duration-300 ${
                                isActive ? "scale-110" : ""
                              }`}
                            />
                          </div>
                          <div className="flex-1">
                            <h3
                              className={`font-semibold mb-1 transition-all duration-300 text-sm sm:text-base ${
                                isActive
                                  ? "text-primary text-base sm:text-lg"
                                  : ""
                              }`}
                            >
                              {item.title}
                            </h3>
                            <p
                              className={`text-xs sm:text-sm text-muted-foreground transition-all duration-300 ${
                                isActive ? "text-sm sm:text-base" : ""
                              }`}
                            >
                              {item.desc}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <Link href="/features">
                    <Button
                      variant="outline"
                      data-testid="button-explore-features"
                      className="group"
                    >
                      Explore All Features
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
                <div
                  className={`relative transition-all duration-700 pl-0 sm:pl-6 lg:pl-12 ${
                    visibleSections.has(1)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-12"
                  }`}
                  style={{ transitionDelay: "400ms" }}
                >
                  <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl blur-2xl opacity-50"></div>
                  <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border border-primary/20 min-h-[250px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[500px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeFeatureIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="w-full h-full"
                      >
                        <img
                          src={
                            activeFeatureIndex === 0
                              ? sprintPlanningImage
                              : activeFeatureIndex === 1
                              ? analyticsImage
                              : teamCollaborationImage
                          }
                          alt={
                            activeFeatureIndex === 0
                              ? "Smart Sprint Optimization"
                              : activeFeatureIndex === 1
                              ? "Predictive Insights"
                              : "Continuous Learning"
                          }
                          className="w-full h-auto object-cover rounded-lg"
                          data-testid="img-feature-dashboard"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Integration Parallax Container */}
        <div
          ref={integrationContainerRef}
          className="relative"
          style={{ height: "calc(100vh + 200vh)" }}
        >
          <section
            ref={(el) => (sectionRefs.current[3] = el as HTMLDivElement | null)}
            className="sticky top-0 h-screen bg-card overflow-hidden"
          >
            <div className="absolute inset-0 opacity-5">
              <div
                className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse"
                style={{ animationDuration: "12s" }}
              ></div>
            </div>

            <div className="h-full flex flex-col items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div
                className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${
                  visibleSections.has(3)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 mt-8 sm:mt-12 px-2"
                  data-testid="text-integrations-heading"
                >
                  Works with Your Agile Tools
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                  Connect SprintiQ with your existing agile workflow tools. No
                  disruption to your current process.
                </p>
              </div>

              {/* Parallax Integration Animation */}
              <div className="relative h-[400px] sm:h-[500px] flex items-center justify-center flex-1 w-full max-w-5xl">
                {/* SprintiQ Center Logo */}
                <div
                  className="absolute z-10 transition-all duration-1000"
                  style={{
                    opacity: integrationProgress,
                    transform: `scale(${0.5 + integrationProgress * 0.5})`,
                  }}
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="relative p-3 sm:p-4 bg-background/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl border-2 border-primary/30">
                      <img
                        src={sprintiqLogo}
                        alt="SprintiQ Logo"
                        className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Tool Icons */}
                {[
                  {
                    name: "Jira",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <JiraSvg />
                      </div>
                    ),
                    scatterAngle: 350,
                    scatterDistance: 320,
                    gatherDistance: 150,
                  },
                  {
                    name: "Github",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <GithubSvg />
                      </div>
                    ),
                    scatterAngle: 70,
                    scatterDistance: 280,
                    gatherDistance: 125,
                  },
                  {
                    name: "Slack",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <SlackSvg />
                      </div>
                    ),
                    scatterAngle: 130,
                    scatterDistance: 350,
                    gatherDistance: 175,
                  },
                  {
                    name: "Trello",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <TrelloSvg />
                      </div>
                    ),
                    scatterAngle: 190,
                    scatterDistance: 240,
                    gatherDistance: 140,
                  },
                  {
                    name: "Asana",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <AsanaSvg />
                      </div>
                    ),
                    scatterAngle: 245,
                    scatterDistance: 310,
                    gatherDistance: 160,
                  },
                  {
                    name: "Notion",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <NotionSvg />
                      </div>
                    ),
                    scatterAngle: 305,
                    scatterDistance: 290,
                    gatherDistance: 145,
                  },
                  {
                    name: "ClickUp",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <ClickUpSvg />
                      </div>
                    ),
                    scatterAngle: 40,
                    scatterDistance: 360,
                    gatherDistance: 130,
                  },
                  {
                    name: "Monday",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <MondaySvg />
                      </div>
                    ),
                    scatterAngle: 160,
                    scatterDistance: 560,
                    gatherDistance: 265,
                  },
                  {
                    name: "Airtable",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <AirtableSvg />
                      </div>
                    ),
                    scatterAngle: 280,
                    scatterDistance: 400,
                    gatherDistance: 205,
                  },
                  {
                    name: "Linear",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <LinearSvg />
                      </div>
                    ),
                    scatterAngle: 25,
                    scatterDistance: 540,
                    gatherDistance: 255,
                  },
                  {
                    name: "Figma",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <FigmaSvg />
                      </div>
                    ),
                    scatterAngle: 100,
                    scatterDistance: 230,
                    gatherDistance: 110,
                  },
                  {
                    name: "Zapier",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <ZapierSvg />
                      </div>
                    ),
                    scatterAngle: 215,
                    scatterDistance: 530,
                    gatherDistance: 270,
                  },
                  {
                    name: "Google Drive",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <GoogleDriveSvg />
                      </div>
                    ),
                    scatterAngle: 180,
                    scatterDistance: 520,
                    gatherDistance: 320,
                  },
                  {
                    name: "MS Teams",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <MSteamsSvg />
                      </div>
                    ),
                    scatterAngle: 315,
                    scatterDistance: 650,
                    gatherDistance: 315,
                  },
                  {
                    name: "Salesforce",
                    icon: ({
                      className,
                      style,
                    }: {
                      className?: string;
                      style?: React.CSSProperties;
                    }) => (
                      <div className={className} style={style}>
                        <SalesforceSvg />
                      </div>
                    ),
                    scatterAngle: 55,
                    scatterDistance: 580,
                    gatherDistance: 280,
                  },
                ].map((tool, index) => {
                  // Use tool-specific distances (random for each tool)
                  const scatterRadius = tool.scatterDistance;
                  const gatherRadius = tool.gatherDistance;

                  // Scattered position (far from center)
                  const scatterX =
                    Math.cos((tool.scatterAngle * Math.PI) / 180) *
                    scatterRadius;
                  const scatterY =
                    Math.sin((tool.scatterAngle * Math.PI) / 180) *
                    scatterRadius;

                  // Gathered position (close to center in a circle)
                  const gatherX =
                    Math.cos((tool.scatterAngle * Math.PI) / 180) *
                    gatherRadius;
                  const gatherY =
                    Math.sin((tool.scatterAngle * Math.PI) / 180) *
                    gatherRadius;

                  // Smooth interpolate based on progress
                  const currentX =
                    scatterX + (gatherX - scatterX) * integrationProgress;
                  const currentY =
                    scatterY + (gatherY - scatterY) * integrationProgress;

                  return (
                    <div
                      key={index}
                      className="absolute will-change-transform"
                      style={{
                        transform: `translate(${currentX}px, ${currentY}px)`,
                        opacity: visibleSections.has(3) ? 1 : 0,
                        transition: "opacity 0.7s ease-out",
                        transitionDelay: `${index * 100}ms`,
                      }}
                      data-testid={`integration-${tool.name.toLowerCase()}`}
                    >
                      <div className="flex flex-col w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 items-center justify-center p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border bg-background hover-elevate transition-all duration-300 group shadow-lg">
                        <div className="relative mb-1 sm:mb-2">
                          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          {tool.icon({
                            className:
                              "h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 relative transition-transform duration-300 group-hover:scale-110",
                          })}
                        </div>
                        <span className="font-semibold text-[10px] sm:text-xs text-center group-hover:text-primary transition-colors duration-300 whitespace-nowrap">
                          {tool.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`text-center mt-8 sm:mt-12 transition-all duration-700 ${
                  visibleSections.has(3)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: "600ms",
                  opacity: integrationProgress > 0.7 ? 1 : 0,
                }}
              >
                <p className="text-muted-foreground mb-3 sm:mb-4 text-xs sm:text-sm px-4">
                  Plus 100+ more integrations with Zapier, Make, and our REST
                  API
                </p>
                <Link href="/features">
                  <Button
                    variant="outline"
                    size="lg"
                    className="group text-sm sm:text-base"
                    data-testid="button-view-integrations"
                  >
                    View All Integrations
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>

        <section
          ref={(el) => (sectionRefs.current[5] = el as HTMLDivElement | null)}
          className="py-12 sm:py-16 md:py-24 bg-card"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${
                visibleSections.has(5)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
                data-testid="text-testimonials-heading"
              >
                How Teams Transform with SprintiQ
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                Real results from real teams using AI-powered sprint planning
              </p>
            </div>

            <div className="mb-8 sm:mb-12 md:mb-16">
              <div
                className={`flex flex-col md:flex-row gap-4 sm:gap-6 ${
                  expandedTestimonial !== null ? "items-start" : "items-stretch"
                }`}
              >
                {[
                  {
                    image: jenniferImage,
                    quote:
                      "89% sprint completion seemed impossible. We hit 91% in our first month.",
                    author: "Jennifer Martinez",
                    role: "Scrum Master",
                    label: "Scrum Masters",
                    description:
                      "Empower your team to work faster, exceed quota, and achieve business results.",
                    bgColor: "bg-pink-500",
                    iconBg: "bg-blue-400",
                    iconText: "B<",
                  },
                  {
                    image: michaelImage,
                    quote:
                      "Death spiral detection literally saved our Series B. We caught a major failure 3 sprints early.",
                    author: "Michael Chen",
                    role: "VP Product",
                    label: "Product Leaders",
                    description:
                      "Drive employee performance, engagement, and retention — with the metrics to prove it.",
                    bgColor: "bg-green-500",
                    iconBg: "bg-blue-600",
                    iconText: "k",
                  },
                  {
                    image: sarahImage,
                    quote:
                      "Running 12 teams with 2 PMs. SprintiQ replaced our entire planning department.",
                    author: "Sarah Williams",
                    role: "Chief Product Officer",
                    label: "Executives",
                    description:
                      "Build and run talent management programs that scale your impact without growing headcount.",
                    bgColor: "bg-purple-500",
                    iconBg: "bg-blue-400",
                    iconText: "U",
                  },
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    className={`relative transition-all duration-500 ease-in-out ${
                      expandedTestimonial === index
                        ? "md:flex-[2] w-full"
                        : expandedTestimonial !== null
                        ? "md:flex-1 opacity-70"
                        : "md:flex-1"
                    }`}
                    style={{
                      transitionProperty: "flex, width, opacity",
                    }}
                  >
                    {expandedTestimonial === index && (
                      // Expanded testimonial view
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className={`relative overflow-hidden rounded-t-2xl transition-all duration-700 ${
                          visibleSections.has(5)
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-12"
                        }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                        data-testid={`card-testimonial-expanded-${index}`}
                      >
                        <div className="flex flex-col md:flex-row bg-emerald-900 rounded-2xl overflow-hidden">
                          {/* Left side - Headshot */}
                          <div className="relative md:w-64 flex-shrink-0 transition-all duration-500 ease-in-out">
                            <div
                              className={`relative h-full min-h-[300px] ${testimonial.bgColor} flex items-center justify-center overflow-hidden`}
                            >
                              <img
                                src={testimonial.image}
                                alt={testimonial.author}
                                className="w-full h-full object-cover"
                                style={{
                                  imageRendering: "auto",
                                  backfaceVisibility: "hidden",
                                  transform: "translateZ(0)",
                                }}
                              />
                              {/* Icon overlay */}
                              <div
                                className={`absolute bottom-4 left-4 ${testimonial.iconBg} w-12 h-12 rounded-lg flex items-center justify-center shadow-lg`}
                              >
                                <span className="text-white font-bold text-lg">
                                  {testimonial.iconText}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Right side - Testimonial content */}
                          <div className="flex-1 p-4 sm:p-5 md:p-6 flex flex-col justify-between">
                            <div className="relative flex-1">
                              {/* Opening quote mark */}
                              <Quote className="absolute -top-1 -left-1 sm:-top-2 sm:-left-2 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white/20 rotate-180" />

                              <p
                                className="text-white text-base sm:text-lg md:text-xl leading-relaxed mt-8 sm:mt-10 md:mt-12 relative z-10"
                                data-testid={`text-testimonial-quote-${index}`}
                              >
                                {testimonial.quote}
                              </p>

                              <Quote className="absolute -bottom-2 -right-1 sm:-bottom-4 sm:-right-2 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white/20" />
                              {/* Closing quote mark */}
                            </div>

                            <div className="mt-6 sm:mt-8 md:mt-10">
                              <p
                                className="text-white font-bold text-lg sm:text-xl mb-1"
                                data-testid={`text-testimonial-author-${index}`}
                              >
                                {testimonial.author}
                              </p>
                              <p
                                className="text-white/80 text-sm sm:text-base"
                                data-testid={`text-testimonial-role-${index}`}
                              >
                                {testimonial.role}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Label and description below */}
                        <div className="mt-3 sm:mt-4">
                          <p className="font-bold text-lg sm:text-xl mb-1 sm:mb-2">
                            {testimonial.label}
                          </p>
                          <p className="text-muted-foreground text-sm sm:text-base">
                            {testimonial.description}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {expandedTestimonial !== index && (
                      // Compact card view
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className={`relative cursor-pointer transition-all duration-500 ease-in-out hover:scale-105 ${
                          visibleSections.has(5)
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-12"
                        }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                        onClick={() => {
                          // If clicking the same card that's open, close it
                          // Otherwise, open the clicked card (which will close the previous one)
                          setExpandedTestimonial(
                            expandedTestimonial === index ? null : index
                          );
                        }}
                        data-testid={`card-testimonial-compact-${index}`}
                      >
                        <div className="relative rounded-2xl overflow-hidden">
                          {/* Headshot with colored background */}
                          <div
                            className={`relative aspect-[3/4] ${testimonial.bgColor} flex overflow-hidden`}
                          >
                            <img
                              src={testimonial.image}
                              alt={testimonial.author}
                              className="w-full h-full object-cover"
                              style={{
                                imageRendering: "auto",
                                backfaceVisibility: "hidden",
                                transform: "translateZ(0)",
                              }}
                            />
                            {/* Icon overlay at bottom */}
                            <div
                              className={`absolute bottom-4 left-4 ${testimonial.iconBg} w-12 h-12 rounded-lg flex items-center justify-center shadow-lg`}
                            >
                              <span className="text-white font-bold text-lg">
                                {testimonial.iconText}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Label below */}
                        <div className="mt-3 sm:mt-4 ml-2 sm:ml-4">
                          <p className="font-semibold text-lg sm:text-xl">
                            {testimonial.label}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Bar */}
            <div
              className={`grid grid-cols-2 md:grid-cols-4 items-center justify-center gap-0 transition-all duration-700 ${
                visibleSections.has(5)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              {[
                { number: "200+", label: "Product Teams" },
                { number: "127", label: "Death Spirals Prevented" },
                { number: "$254M", label: "Disasters Avoided" },
                { number: "80%", label: "Avg Success Rate" },
              ].map((metric, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-center ${
                    index < 3 && index % 2 === 0
                      ? "border-r"
                      : index === 1
                      ? "md:border-r"
                      : ""
                  } ${index < 2 ? "border-b md:border-b-0" : ""}`}
                >
                  <div className="flex flex-col items-center py-4 sm:py-6 px-2">
                    <AnimatedMetric
                      number={metric.number}
                      label={metric.label}
                      index={index}
                      isVisible={visibleSections.has(5)}
                      numberClassName="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2"
                      labelClassName="text-[10px] sm:text-xs md:text-sm font-medium text-center"
                      numberStyle={{
                        color: "#209268",
                      }}
                      labelStyle={{
                        color: "#374151",
                      }}
                      testIdPrefix="metric"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon Features Section */}
        <section
          ref={(el) => (sectionRefs.current[6] = el as HTMLDivElement | null)}
          className="py-12 sm:py-16 md:py-24 bg-muted/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
                visibleSections.has(6)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
                data-testid="text-roadmap-heading"
              >
                Coming Soon
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
                Features we're building based on customer feedback. Explore the
                strategic initiatives our AI agents are delivering next across
                the product lifecycle.
              </p>
              {/* Decorative Colored Line */}
              <div className="flex justify-center items-center gap-0 max-w-md mx-auto">
                <div className="h-1 flex-1 bg-blue-500 rounded-l-full"></div>
                <div className="h-1 flex-1 bg-green-500"></div>
                <div className="h-1 flex-1 bg-orange-500"></div>
                <div className="h-1 flex-1 bg-cyan-500 rounded-r-full"></div>
              </div>
            </div>

            {/* Zig-Zag Arrow Banner Design */}
            <div className="relative max-w-6xl mx-auto mb-8 sm:mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-2 md:px-4">
                {[
                  {
                    number: "01",
                    title: "ROI Calculator",
                    description:
                      "Calculate your exact savings and payback period with our intelligent ROI calculator. Get detailed insights into how SprintiQ transforms your team's productivity.",
                    bgColor: "bg-blue-500",
                    borderColor: "border-blue-500",
                    textColor: "text-blue-500",
                    badgePosition: "top",
                    order: 1,
                  },
                  {
                    number: "02",
                    title: "Einstein Intelligence",
                    description:
                      "Advanced AI that learns from your patterns and adapts to your team's unique workflow. Experience personalized recommendations that improve over time.",
                    bgColor: "bg-emerald-500",
                    borderColor: "border-emerald-500",
                    textColor: "text-emerald-500",
                    badgePosition: "bottom",
                    order: 2,
                  },
                  {
                    number: "03",
                    title: "Mobile Apps",
                    description:
                      "Plan sprints and track velocity anywhere with our native mobile applications. Stay connected to your projects on iOS and Android devices.",
                    bgColor: "bg-orange-500",
                    borderColor: "border-orange-500",
                    textColor: "text-orange-500",
                    badgePosition: "top",
                    order: 3,
                  },
                  {
                    number: "04",
                    title: "Slack Bot Integration",
                    description:
                      "Generate stories directly in Slack with our intelligent bot. Seamlessly integrate SprintiQ into your team's daily communication workflow.",
                    bgColor: "bg-cyan-500",
                    borderColor: "border-cyan-500",
                    textColor: "text-cyan-500",
                    badgePosition: "bottom",
                    order: 4,
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.number}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                    }}
                    className={`relative ${
                      feature.order % 2 === 1 ? "md:mt-0" : "md:mt-20 md:-mt-12"
                    }`}
                    data-testid={`card-roadmap-${index}`}
                  >
                    {/* Number Badge */}
                    <div
                      className={`absolute ${
                        feature.badgePosition === "top"
                          ? "top-0 -translate-y-1/2 left-3 sm:left-4 md:left-6"
                          : "bottom-0 translate-y-1/2 right-3 sm:right-4 md:right-6"
                      } z-10`}
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-white ${feature.borderColor} border-2 sm:border-3 md:border-4 flex items-center justify-center shadow-lg`}
                      >
                        <span
                          className={`text-base sm:text-lg md:text-xl font-bold ${feature.textColor}`}
                        >
                          {feature.number}
                        </span>
                      </div>
                    </div>

                    {/* Arrow Banner */}
                    <div className="relative">
                      <div
                        className={`${feature.bgColor} text-white rounded-lg p-4 sm:p-6 md:p-8 relative overflow-visible group hover:shadow-xl transition-shadow duration-300`}
                        style={{
                          clipPath:
                            "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)",
                        }}
                      >
                        <h3
                          className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3"
                          data-testid={`text-roadmap-title-${index}`}
                        >
                          {feature.title}
                        </h3>
                        <p
                          className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed"
                          data-testid={`text-roadmap-description-${index}`}
                        >
                          {feature.description}
                        </p>

                        {/* Arrow Pointer (Right Side) - Only show for first 3 items */}
                        {index < 3 && (
                          <div
                            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-[25px] border-t-transparent border-b-[25px] border-b-transparent border-l-[30px]"
                            style={{
                              borderLeftColor: feature.bgColor.includes("blue")
                                ? "#3b82f6"
                                : feature.bgColor.includes("orange")
                                ? "#f97316"
                                : feature.bgColor.includes("yellow")
                                ? "#eab308"
                                : "#06b6d4",
                            }}
                          ></div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          ref={(el) => (sectionRefs.current[4] = el as HTMLDivElement | null)}
          className="py-12 sm:py-16 md:py-24 bg-card"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${
                visibleSections.has(4)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
                data-testid="text-faq-heading"
              >
                Common Questions
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                Everything you need to know before starting
              </p>
            </div>

            <div
              className={`max-w-5xl mx-auto transition-all duration-700 ${
                visibleSections.has(4)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <Accordion
                type="single"
                collapsible
                className="space-y-3 sm:space-y-4"
              >
                {[
                  {
                    question: "Why is Professional $40 more than Starter?",
                    answer: (
                      <>
                        Professional prevents "death spirals" worth{" "}
                        <strong>$2M+</strong> with <strong>90%</strong>{" "}
                        accuracy. One prevented disaster pays for 2,400 years of
                        service.
                      </>
                    ),
                  },
                  {
                    question: "Is 300 stories enough in Starter?",
                    answer: (
                      <>
                        300 stories = <strong>75/week</strong>. That's 3x what
                        most teams need. Focus on quality, not quantity.
                      </>
                    ),
                  },
                  {
                    question: "Can I change tiers anytime?",
                    answer:
                      "Yes! Upgrade anytime and we'll prorate your payment. Most teams start with Starter, prove the ROI in 30 days, then upgrade to Professional for unlimited scale.",
                  },
                  {
                    question: "30-day money-back guarantee?",
                    answer:
                      "Yes, even after your trial. We're that confident you'll see immediate value",
                  },
                  {
                    question: "Why only 3 days for the trial?",
                    answer: (
                      <>
                        You'll see value in hours, not weeks. Generate{" "}
                        <strong>20+</strong>
                        stories, save <strong>5+</strong> hours, and prevent
                        your first failure in just <strong>3 days</strong>.
                      </>
                    ),
                  },
                  {
                    question: "Do I need a credit card for the trial?",
                    answer:
                      "No credit card required to start. We believe in proving value first. Add payment details only when you're ready to continue.",
                  },
                ].map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border rounded-lg px-4 sm:px-6 bg-card hover-elevate transition-all duration-300 group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                    data-testid={`accordion-faq-${index}`}
                  >
                    <AccordionTrigger
                      className="text-base sm:text-lg md:text-xl font-semibold text-left hover:text-primary transition-colors py-4 sm:py-5 flex items-center gap-2 group"
                      data-testid={`button-faq-${index}`}
                    >
                      <div className="h-6 w-6 sm:h-7 sm:w-7 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                        <QuestionSvg color="#000" />
                      </div>
                      <span className="flex-1 pr-2">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent
                      className="text-muted-foreground leading-relaxed pb-4 sm:pb-5 pt-2 text-sm sm:text-base"
                      data-testid={`text-faq-answer-${index}`}
                    >
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div
              className={`max-w-5xl mx-auto mt-8 sm:mt-12 md:mt-16 transition-all duration-700 ${
                visibleSections.has(4)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <div className="relative group">
                {/* Gradient background with blur effect */}

                {/* Main card */}
                <div className="relative bg-gradient-to-br from-card via-card to-card/95 border border-primary/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 hover-elevate transition-all duration-500 overflow-hidden">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8">
                    <div className="flex flex-col items-start gap-2 sm:gap-3 flex-1 w-full md:w-auto">
                      <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2 w-full md:w-auto">
                        <div className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                          <WhatSvg color="#009966" />
                        </div>
                        <div className="flex flex-col flex-1">
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                            Still have questions?
                          </h3>
                          <p className="text-base sm:text-lg md:text-xl font-semibold text-primary mt-0.5 sm:mt-1">
                            We're here to help.
                          </p>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-xs sm:text-sm md:text-base max-w-md">
                        Our support team is ready to answer your questions and
                        help you get the most out of SprintiQ.
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className="flex-shrink-0 w-full md:w-auto"
                    >
                      <Button
                        size="lg"
                        className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold w-full md:w-auto"
                        data-testid="button-contact-support"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Contact Support
                          <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to Transform Your Sprint Planning?"
          description="Join thousands of teams already using SprintiQ to optimize their agile workflow with AI-powered insights."
          primaryCTA="Start Free Trial"
          secondaryCTA="Talk to Sales"
        />
      </div>
    </div>
  );
}
