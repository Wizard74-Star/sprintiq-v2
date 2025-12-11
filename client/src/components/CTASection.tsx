import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA: string;
  secondaryCTA?: string;
  primaryLink?: string;
  secondaryLink?: string;
}

export default function CTASection({
  title,
  description,
  primaryCTA,
  secondaryCTA,
  primaryLink = "/pricing",
  secondaryLink = "/contact",
}: CTASectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/40 to-slate-50 dark:from-slate-900 dark:via-emerald-950/20 dark:to-slate-900"
    >
      {/* Professional mesh gradient background */}
      <div className="absolute inset-0">
        {/* Subtle mesh gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.06),transparent_50%)]"></div>

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Subtle border accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-200/50 to-transparent dark:via-emerald-800/30"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-200/50 to-transparent dark:via-emerald-800/30"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 dark:text-slate-100"
          data-testid="text-cta-title"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-normal"
          data-testid="text-cta-description"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href={primaryLink}>
            <Button
              size="lg"
              className="group min-w-[180px] bg-emerald-700 hover:bg-emerald-800 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300"
              data-testid="button-cta-primary"
            >
              {primaryCTA}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          {secondaryCTA && (
            <Link href={secondaryLink}>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[180px] bg-emerald-50/50 hover:bg-emerald-100/70 text-emerald-700 dark:text-emerald-600 border-emerald-700 dark:border-emerald-600 shadow-sm hover:shadow-md transition-all duration-300"
                data-testid="button-cta-secondary"
              >
                {secondaryCTA}
              </Button>
            </Link>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
