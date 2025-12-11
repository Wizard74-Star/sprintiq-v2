import { useState, useRef } from "react";
import PricingCard from "@/components/PricingCard";
import CTASection from "@/components/CTASection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "framer-motion";
import sprintiqDifferentImage from "@assets/generated_images/sprintiq-different.png";
import pricingBackgroundImage from "@assets/generated_images/pricing-team.jpg";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const plans = [
    {
      name: "Starter",
      monthlyPrice: 29,
      annualPrice: 290,
      originalAnnualPrice: 348,
      tagline: "Prove AI prevents sprint failures",
      capacityTitle: "Perfect for Proof of Concept",
      capacityItems: [
        { feature: "Save 15+ hours monthly", context: "" },
        {
          feature: "Hit 80%+ sprint completion rate ",
          context: "",
        },
        {
          feature: "Prevent failures 2 sprints early",
          context: "",
        },
        {
          feature: "$2,400 monthly value created",
          context: "",
        },
        {
          feature: "Perfect for teams of 2-5",
          context: "",
        },
      ],
      intelligenceTitle: "Failure Prevention Intelligence",
      features: [
        { text: "Success pattern analysis (89% optimization)", included: true },
        { text: "Velocity decline warnings", included: true },
        { text: "Team scaling disaster prevention", included: true },
        { text: "Death spiral prediction", included: false },
      ],
      testimonial: {
        quote: "89% completion seemed impossible. We hit 91%.",
        author: "Jennifer, Scrum Master",
      },
      ctaText: "Start 3-Day Free Trial",
    },
    {
      name: "Professional",
      monthlyPrice: 69,
      annualPrice: 690,
      originalAnnualPrice: 828,
      tagline: "Predict & prevent death spirals with 90% accuracy",
      capacityTitle: "Scale Without Limits",
      capacityItems: [
        {
          feature: "Death Spiral Prevention (90% accuracy)",
        },
        {
          feature: "Replace 2-3 Senior PMs ($450K/year)",
        },
        { feature: "Ship 2.3x more with same team" },
        {
          feature: "Prevent $2M+ disasters",
        },
        {
          feature: "Unlimited everything",
        },
      ],
      intelligenceTitle: "Predictive Intelligence Suite",
      features: [
        {
          text: "6-sprint velocity forecasting",
          included: true,
          highlight: true,
        },
        {
          text: "Technical debt bomb detection",
          included: true,
          highlight: true,
        },
        {
          text: "Communication breakdown analysis",
          included: true,
          highlight: true,
        },
        { text: "Custom priority frameworks", included: true },
        { text: "Full API access", included: true },
      ],
      testimonial: {
        quote: "Death Spiral Prevention (90% accuracy)",
        author: "Michael, VP Product",
      },
      ctaText: "Start 3-Day Free Trial",
      urgency: "127 teams upgraded this week",
      popular: true,
    },
    {
      name: "Enterprise",
      tagline: "Transform your entire organization",
      valueProps: [
        { icon: "", text: "For 50+ person teams" },
        { icon: "", text: "Enterprise security & SLA" },
        { icon: "", text: "Dedicated success team" },
      ],
      capacityTitle: "Enterprise Features",
      capacityItems: [
        { feature: "Unlimited everything" },
        { feature: "Custom AI model training" },
        { feature: "SSO/SAML authentication" },
        { feature: "Dedicated success manager" },
      ],
      intelligenceTitle: "Everything in Professional, plus:",
      features: [
        { text: "Custom integrations", included: true },
        { text: "SLA guarantees", included: true },
        { text: "Priority roadmap input", included: true },
        { text: "White-glove onboarding", included: true },
        { text: "Dedicated infrastructure", included: true },
        { text: "Custom compliance support", included: true },
      ],
      ctaText: "Contact Sales",
      ctaPrimary: false,
    },
  ];

  const faqs = [
    {
      question: "Can I switch plans at any time?",
      answer:
        "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any charges.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express) and can arrange invoicing for annual Enterprise plans.",
    },
    {
      question: "Is there a long-term contract required?",
      answer:
        "No. All plans are month-to-month with no long-term commitment. Enterprise customers can opt for annual contracts for additional savings.",
    },
    {
      question: "What happens when I exceed my team limit?",
      answer:
        "You'll receive a notification when approaching your limit. You can easily upgrade to accommodate more team members at any time.",
    },
    {
      question:
        "Do you offer discounts for nonprofits or educational institutions?",
      answer:
        "Yes! We offer special pricing for qualified nonprofits and educational institutions. Contact our sales team for details.",
    },
    {
      question: "Can I try features before upgrading?",
      answer:
        "Absolutely! Start with our 3-day free trial to explore all features risk-free.",
    },
  ];

  return (
    <div className="min-h-screen">
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-20 md:py-28 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={pricingBackgroundImage}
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
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-8 sm:py-12">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            data-testid="text-page-title"
          >
            Plans that scale with your team
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 sm:mb-12 px-2">
            Choose the perfect plan for your team. All plans include our
            AI-powered sprint planning core features.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-2 px-4">
            <span
              className={`text-xs sm:text-sm font-medium transition-colors ${
                !isAnnual ? "text-emerald-700" : "text-gray-500"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative h-7 w-14 rounded-full bg-emerald-200 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              data-testid="button-billing-toggle"
              type="button"
              aria-label="Toggle billing period"
            >
              <div
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out ${
                  isAnnual ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-xs sm:text-sm font-medium transition-colors ${
                isAnnual ? "text-emerald-700" : "text-gray-500"
              }`}
            >
              Annual
            </span>
            {isAnnual && (
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded-md whitespace-nowrap">
                Save 2 months
              </span>
            )}
          </div>
          <p className="text-xs text-gray-600 text-center px-4">
            Contact us for other currencies
          </p>
        </div>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {plans.map((plan, index) => (
              <PricingCard key={index} {...plan} isAnnual={isAnnual} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
              data-testid="text-comparison-heading"
            >
              Compare Your Outcomes
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              See exactly what you'll achieve with each tier
            </p>
          </div>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table
                className="w-full border-collapse bg-card rounded-lg overflow-hidden min-w-[640px]"
                data-testid="table-comparison"
              >
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 sm:p-4 md:p-6 font-semibold bg-card text-sm sm:text-base">
                      Your Results
                    </th>
                    <th className="p-3 sm:p-4 md:p-6 bg-card min-w-[120px]">
                      <div className="text-center">
                        <div className="font-bold text-sm sm:text-base md:text-lg mb-1">
                          Starter
                        </div>
                        <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                          $29/mo
                        </div>
                      </div>
                    </th>
                    <th className="p-3 sm:p-4 md:p-6 bg-primary/5 border-l-2 border-r-2 border-primary/30 min-w-[140px]">
                      <div className="text-center">
                        <Badge className="mb-2 bg-primary text-primary-foreground text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5">
                          RECOMMENDED
                        </Badge>
                        <div className="font-bold text-sm sm:text-base md:text-lg mb-1">
                          Professional
                        </div>
                        <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                          $69/mo
                        </div>
                      </div>
                    </th>
                    <th className="p-3 sm:p-4 md:p-6 bg-card min-w-[120px]">
                      <div className="text-center">
                        <div className="font-bold text-sm sm:text-base md:text-lg mb-1">
                          Enterprise
                        </div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-muted-foreground">
                          Custom
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* Outcomes Section */}
                  <tr className="border-t-2 border-t-primary/20">
                    <td
                      colSpan={4}
                      className="p-3 sm:p-4 md:p-6 font-bold text-sm sm:text-base bg-muted/30"
                    >
                      Measurable Outcomes
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Sprint Success Rate
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      89%
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      95%+
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      98%+
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Time Saved Monthly
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      15 hours
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      40+ hours
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      100+ hours
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Velocity Improvement
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      25%
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      47%
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      60%+
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Planning Speed
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      5x faster
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      15x faster
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      20x faster
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Monthly Savings
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      $2,400
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      $37,000
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      $100,000+
                    </td>
                  </tr>

                  {/* Capacity Section */}
                  <tr className="border-t-2 border-t-primary/20">
                    <td
                      colSpan={4}
                      className="p-3 sm:p-4 md:p-6 font-bold text-sm sm:text-base bg-muted/30"
                    >
                      Capacity & Scale
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      AI Stories
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      300/month
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      Unlimited
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Unlimited
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Concurrent Sprints
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      10
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      50
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Unlimited
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Active Projects
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      3
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      10
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Unlimited
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Team Members
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      5
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      20
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Unlimited
                    </td>
                  </tr>

                  {/* Intelligence Section */}
                  <tr className="border-t-2 border-t-primary/20">
                    <td
                      colSpan={4}
                      className="p-3 sm:p-4 md:p-6 font-bold text-sm sm:text-base bg-muted/30"
                    >
                      Predictive Intelligence
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Failure Prevention
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      2 sprints early
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      3 sprints early
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      4+ sprints early
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Death Spiral Detection
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center bg-primary/5">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="font-semibold text-primary text-xs sm:text-sm md:text-base">
                          90% accuracy
                        </span>
                      </div>
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="font-semibold text-xs sm:text-sm md:text-base">
                          95% accuracy
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Velocity Forecasting
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Basic
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      6 sprints ahead
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Full year ahead
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Tech Debt Detection
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center bg-primary/5">
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="text-xs sm:text-sm">
                          + remediation
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Communication Analysis
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center bg-primary/5">
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="text-xs sm:text-sm">+ coaching</span>
                      </div>
                    </td>
                  </tr>

                  {/* Support Section */}
                  <tr className="border-t-2 border-t-primary/20">
                    <td
                      colSpan={4}
                      className="p-3 sm:p-4 md:p-6 font-bold text-sm sm:text-base bg-muted/30"
                    >
                      Support & Service
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Support Response
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      24 hours
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      4 hours
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      30 minutes
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Integrations
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      3 platforms
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center font-semibold text-primary bg-primary/5 text-xs sm:text-sm md:text-base">
                      All platforms
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center text-xs sm:text-sm md:text-base">
                      Custom + All
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      API Access
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center bg-primary/5">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="font-semibold text-primary text-xs sm:text-sm md:text-base">
                          Full
                        </span>
                      </div>
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="font-semibold text-xs sm:text-sm md:text-base">
                          Priority
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-t hover-elevate">
                    <td className="p-3 sm:p-4 md:p-6 font-medium text-xs sm:text-sm md:text-base">
                      Success Manager
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center bg-primary/5">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground inline-block" />
                    </td>
                    <td className="p-3 sm:p-4 md:p-6 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary inline-block flex-shrink-0" />
                        <span className="font-semibold text-xs sm:text-sm md:text-base">
                          Dedicated
                        </span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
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
        <div className="max-w-6xl mx-auto border-gray-500 border-2 border-solid rounded-2xl sm:rounded-3xl">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 sm:mb-16 md:mb-24">
                  Why SprintiQ's Planning Agents are Different
                </h2>

                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl">
                  Unlike generic AI tools trained on internet text, our AI
                  learned from thousands of successful and failed stories and
                  sprints from real projects including high-performing projects
                  (89% completion rate) and large-scale enterprise failures
                  (multi-million dollar project analysis). This means our AI
                  generates successful stories while helping you avoid proven
                  failure patterns.
                </p>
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
                src={sprintiqDifferentImage}
                alt="Pastors collaborating at whiteboard"
                width={600}
                height={600}
                className="w-full h-auto rotate-[5deg] rounded-2xl sm:rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <section className="py-12 sm:py-16 md:py-24 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12"
            data-testid="text-faq-heading"
          >
            Frequently Asked Questions
          </h2>
          <Accordion
            type="single"
            collapsible
            className="space-y-3 sm:space-y-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-4 sm:px-6 bg-card hover-elevate transition-all duration-300 group"
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`accordion-faq-${index}`}
              >
                <AccordionTrigger
                  className="text-base sm:text-lg md:text-xl font-semibold text-left hover:text-primary transition-colors py-4 sm:py-5"
                  data-testid={`button-faq-${index}`}
                >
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
      </section>
    </div>
  );
}
