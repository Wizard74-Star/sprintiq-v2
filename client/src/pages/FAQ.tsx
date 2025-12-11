import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Search,
  Target,
  Sparkles,
  Link,
  DollarSign,
  Shield,
  Wrench,
} from "lucide-react";
import CTASection from "@/components/CTASection";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import faqBg from "@assets/generated_images/faqs/faq.jpg";
import faqBg1 from "@assets/generated_images/faqs/faq-1.jpg";
import faqBg2 from "@assets/generated_images/faqs/faq-2.jpg";
import faqBg4 from "@assets/generated_images/faqs/faq-4.jpg";
import faqBg5 from "@assets/generated_images/faqs/faq-5.jpg";

const faqData = [
  {
    category: "Getting Started",
    icon: <Target className="h-5 w-5" />,
    questions: [
      {
        question: "What is SprintiQ.ai?",
        answer:
          "<a href='https://www.sprintiq.ai' target='_blank' rel='noopener noreferrer' class='text-emerald-400 hover:text-emerald-300'><u><b>SprintiQ.ai</b></u></a> is an AI-native agile planning and story generation platform that helps agile teams create user stories, prioritize backlogs, and plan sprints more efficiently. Using advanced AI technology, we transform manual planning processes into intelligent, automated workflows that save time and improve story quality.",
      },
      {
        question: "How do I get started with SprintiQ.ai?",
        answer:
          "Getting started is easy: <br/>" +
          "<ul class='list-disc list-inside'><li> Sign up for a free account on our website</li>" +
          "<li> Create your first project and define user personas</li>" +
          "<li> Input your project requirements</li>" +
          "<li> Let our AI generate comprehensive user stories</li>" +
          "<li> Review, edit, and prioritize your backlog</li>" +
          "<li> Connect with your favorite project management tools</li></ul>" +
          "Our guided onboarding process will walk you through each step.",
      },
      {
        question: "Do I need any technical knowledge to use SprintiQ.ai?",
        answer:
          "No technical expertise required! SprintiQ.ai is designed for product managers, scrum masters, and development teams of all skill levels. Our intuitive interface and AI-Native features make it easy for anyone to create professional user stories and manage sprints effectively.",
      },
    ],
  },
  {
    category: "AI Features",
    icon: <Sparkles className="h-5 w-5" />,
    questions: [
      {
        question: "How does AI story generation work?",
        answer:
          "Our AI uses advanced language models to analyze your project requirements and user personas, then generates comprehensive user stories in the standard 'As a [user], I want [goal], so that [benefit]' format. The AI considers:<br/>" +
          "<ul class='list-disc list-inside'><li> Project context and requirements </li>" +
          "<li> User personas and tech-savviness levels </li>" +
          "<li> Industry best practices </li>" +
          "<li> Acceptance criteria suggestions </li>" +
          "<li> Story dependencies and relationships </li></ul>" +
          "You can always edit and refine the generated stories to match your specific needs.",
      },
      {
        question: "How accurate are AI-generated stories?",
        answer:
          "Our AI generates high-quality stories based on industry best practices and your specific inputs. However, we always recommend human review and validation. The AI provides a strong starting point that typically saves 75% of the time compared to manual story creation, while you maintain full control over final content.<br/><br/> " +
          "<b>Best Practice:</b> Use AI-generated stories as a foundation and customize them based on your team's specific needs and domain expertise.",
      },
      {
        question: "What is Intelligent prioritizations?",
        answer:
          "Our intelligent prioritization system automatically scores and ranks your user stories based on five key criteria:<br/>" +
          "<ul class='list-disc list-inside'><li> Business Value (30%): Impact on business goals </li>" +
          "<li> User Impact (25%): Effect on user experience </li>" +
          "<li> Complexity (20%): Development effort required </li>" +
          "<li> Risk (15%): Technical and business risks </li>" +
          "<li> Dependencies (10%): Prerequisite relationships </li></ul>" +
          "You can adjust these weights to match your team's priorities and methodology.",
      },
    ],
  },
  {
    category: "Integrations",
    icon: <Link className="h-5 w-5" />,
    questions: [
      {
        question: "Which Platforms does SprintiQ.ai integrate with?",
        answer:
          "SprintiQ.ai integrates with all major project management platforms:<br/>" +
          "<ul class='list-disc list-inside'><li> Jira (Atlassian) </li>" +
          "<li> Azure DevOps (Microsoft) </li>" +
          "<li> Linear </li>" +
          "<li> Asana </li>" +
          "<li> GitHub Issues </li>" +
          "<li> ClickUp </li>" +
          "<li> Trello </li>" +
          "<li> Monday.com </li></ul>" +
          "We're continuously adding new integrations based on user feedback.",
      },
      {
        question: "How do I connect my existing project management tool?",
        answer:
          "Connecting your PM tool is simple:<br/>" +
          "<ul class='list-disc list-inside'><li> Go to the 'API Sync' tab in your project </li>" +
          "<li> Select your platform and enter your API credentials </li>" +
          "<li> Test the connection to ensure it's working </li>" +
          "<li> Choose which stories to sync </li>" +
          "<li> Click 'Sync Stories' to push your data </li></ul><br/>" +
          "<b>Security Note:</b> All API credentials are encrypted and stored securely. You can disconnect integrations at any time.",
      },
      {
        question: "Can I sync data both ways (import and export)?",
        answer:
          "Currently, SprintiQ.ai focuses on exporting your generated stories to connected platforms. We're working on bi-directional sync capabilities that will allow you to import existing stories for AI enhancement and analysis. This feature is planned for a future release.",
      },
    ],
  },
  {
    category: "Pricing & Plans",
    icon: <DollarSign className="h-5 w-5" />,
    questions: [
      {
        question: "What are the different pricing tiers?",
        answer:
          "We offer four <a href='https://www.sprintiq.ai/pricing' target='_blank' rel='noopener noreferrer' class='text-emerald-400 hover:text-emerald-300'><u>pricing</u></a> tiers to fit teams of all sizes:<br/>" +
          "<ul class='list-disc list-inside'><li> Free: $0 - 50 stories/month, basic features </li>" +
          "<li> Starter: $19/user/month - 500 stories/month, integrations </li>" +
          "<li> Professional: $49/user/month - Unlimited stories, advanced AI </li>" +
          "<li> Enterprise: $99/user/month - Custom features, SSO, dedicated support </li></ul>" +
          "All paid plans include a 30-day free trial with no credit card required.",
      },
      {
        question: "Can I change my plan later?",
        answer:
          "Yes! You can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades take effect at the end of your current billing cycle. When downgrading, you'll retain access to premium features until the end of your paid period.",
      },
      {
        question: "Do you offer annual discounts?",
        answer:
          "Yes! Annual subscriptions receive a 20% discount compared to monthly billing. You can switch to annual billing from your account settings at any time, and we'll prorate your current monthly subscription.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    icon: <Shield className="h-5 w-5" />,
    questions: [
      {
        question: "How secure is my data?",
        answer:
          "We take security seriously and implement industry-standard protections: <br/>" +
          "<ul class='list-disc list-inside'><li> AES-256 encryption for data at rest and in transit </li>" +
          "<li> Regular security audits and penetration testing </li>" +
          "<li> Multi-factor authentication options </li>" +
          "<li> SOC 2 Type II compliance (in progress) </li>" +
          "<li> GDPR and CCPA compliance </li>" +
          "<li> Regular security training for all employees </li></ul>" +
          "Your project data is never shared with other users or used for training AI models that serve other customers.",
      },
      {
        question: "Is my data used to train AI models?",
        answer:
          "We only use aggregated and anonymized data to improve our AI models. Your specific project information, user stories, and personal data are never used to train models that serve other customers. You can opt out of contributing anonymized data to model improvement in your privacy settings.<br/><br/>" +
          "<b>Privacy First:</b> All personal identifiers and sensitive project details are excluded from any training data.",
      },
      {
        question: "Can I delete my data?",
        answer:
          "Absolutely! You have complete control over your data: <br/>" +
          "<ul class='list-disc list-inside'><li> Export all your data at any time in JSON or CSV format </li>" +
          "<li> Delete individual projects or stories </li>" +
          "<li> Request complete account deletion </li>" +
          "<li> Data is permanently deleted within 30 days of account closure </li></ul>" +
          "Contact our support team if you need assistance with data deletion requests.",
      },
    ],
  },
  {
    category: "Troubleshooting",
    icon: <Wrench className="h-5 w-5" />,
    questions: [
      {
        question: "Why is AI story generation taking a long time?",
        answer:
          "AI story generation typically takes 10-30 seconds. Longer delays might be due to:<br/>" +
          "<ul class='list-disc list-inside'><li> High server load during peak hours </li>" +
          "<li> Complex requirements requiring more processing </li>" +
          "<li> Temporary AI service maintenance </li></ul>" +
          "If generation takes longer than 2 minutes, try refreshing and generating again. Contact our <a href='https://www.sprintiq.ai/contact' target='_blank' rel='noopener noreferrer' class='text-emerald-400 hover:text-emerald-300'><u>support team</u></a> if the issue persists.",
      },
      {
        question: "My integration isn't connecting, what should I do?",
        answer:
          "Common integration issues and solutions:<br/>" +
          "<ul class='list-disc list-inside'><li> Invalid credentials: Double-check your API tokens and permissions </li>" +
          "<li> Expired tokens: Regenerate your API credentials in your PM platform </li>" +
          "<li> Network issues: Try disconnecting and reconnecting </li>" +
          "<li> Platform maintenance: Check if your PM platform is experiencing downtime </li></ul>" +
          "Use the 'Test Connection' button to diagnose issues. Our <a href='https://www.sprintiq.ai/contact' target='_blank' rel='noopener noreferrer' class='text-emerald-400 hover:text-emerald-300'><u>support team</u></a> can help with platform-specific setup.",
      },
      {
        question:
          "I'm not seeing the AI suggestions I expect. How can I improve them?",
        answer:
          "To get better AI suggestions:<br/>" +
          "<ul class='list-disc list-inside'><li> Be specific: Provide detailed project requirements and context </li>" +
          "<li> Define user personas: Clear personas help AI understand your users </li>" +
          "<li> Use examples: Include sample stories or acceptance criteria </li>" +
          "<li> Iterate: Regenerate stories with refined inputs </li>" +
          "<li> Provide feedback: Use the thumbs up/down to improve future suggestions </li></ul>" +
          "Remember that AI suggestions are a starting point - always review and customize for your specific needs.",
      },
    ],
  },
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [api, setApi] = useState<CarouselApi>();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // FAQ background images for carousel
  const faqImages = [faqBg, faqBg1, faqBg2, faqBg4, faqBg5];

  // Auto-play carousel
  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000); // Change slide every 4 seconds

    return () => {
      clearInterval(interval);
    };
  }, [api]);

  const filteredFaqData = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Background Image Carousel */}
        <div className="absolute inset-0 overflow-hidden">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="h-full w-full"
          >
            <CarouselContent className="h-full">
              {faqImages.map((image, index) => (
                <CarouselItem key={index} className="h-full basis-full p-0">
                  <img
                    src={image}
                    alt={`FAQ background image ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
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
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
            Find answers to common questions about SprintiQ's AI-native agile
            planning platform
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto relative px-4">
            <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 sm:pl-12 pr-3 sm:pr-4 py-4 sm:py-5 md:py-6 text-sm sm:text-base bg-gray-500/10 border-0 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-0"
            />
          </div>
        </div>
      </motion.section>

      {/* FAQ Content */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqData.length === 0 && searchTerm ? (
            <div className="text-center py-12 sm:py-16">
              <p className="text-base sm:text-lg text-muted-foreground mb-3 sm:mb-4">
                No questions found matching "{searchTerm}"
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground px-4">
                Try searching with different keywords or contact our support
                team for personalized help.
              </p>
            </div>
          ) : (
            filteredFaqData.map((category, categoryIndex) => (
              <div key={category.category} className="mb-8 sm:mb-12 md:mb-16">
                {/* Category Header */}
                <div className="flex items-center mb-4 sm:mb-6 md:mb-8">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                    {category.category}
                  </h2>
                </div>

                {/* FAQ Accordion */}
                <Accordion
                  type="single"
                  collapsible
                  className="space-y-3 sm:space-y-4"
                >
                  {category.questions.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${categoryIndex}-${index}`}
                      className="border rounded-lg px-4 sm:px-5 md:px-6 bg-card hover-elevate transition-all duration-300 group"
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <AccordionTrigger className="text-base sm:text-lg md:text-xl font-semibold text-left hover:text-primary transition-colors py-4 sm:py-5">
                        <span className="flex-1 pr-2">{item.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-4 sm:pb-5 pt-2">
                        <div
                          className="prose prose-sm sm:prose-base max-w-none prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-ul:list-disc prose-ul:list-inside prose-ul:text-sm sm:prose-ul:text-base"
                          dangerouslySetInnerHTML={{
                            __html: item.answer,
                          }}
                        />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          )}
        </div>
      </section>

      <CTASection
        title="Ready to transform your workflow?"
        description="Be among the first to experience AI-native agile planning with intelligent user story creation, automatic acceptance criteria, and persona-based customization."
        primaryCTA="Get Started"
        secondaryCTA="Contact Us"
        primaryLink="/pricing"
        secondaryLink="/contact"
      />
    </div>
  );
}
