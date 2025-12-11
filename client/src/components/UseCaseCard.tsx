import { Card, CardContent } from "@/components/ui/card";
import {
  LucideIcon,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UseCaseCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  problem: string;
  solution: string;
  benefits: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  image?: string;
  imageAlt?: string;
  className?: string;
  index?: number;
}

export default function UseCaseCard({
  icon: Icon,
  title,
  description,
  problem,
  solution,
  benefits,
  metrics,
  image,
  imageAlt,
  className,
  index = 0,
}: UseCaseCardProps) {
  const isImageLeft = index % 2 === 0;
  const trimmedTitle = title.trim();

  return (
    <div>
      <CardContent className="p-3 sm:p-4 md:p-6">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
          {/* Image Section */}
          <div
            className={cn(
              "lg:col-span-5 space-y-3 sm:space-y-4",
              !isImageLeft && "lg:col-start-8"
            )}
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-border bg-muted/30 shadow-xl aspect-[4/3]">
              {image ? (
                <img
                  src={image}
                  alt={imageAlt ?? title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center">
                  <Icon className="h-12 w-12 sm:h-16 sm:w-16 text-primary/40" />
                </div>
              )}
            </div>

            {/* Metrics below image */}
            <div className="flex divide-x divide-border pt-4 sm:pt-6">
              {metrics.map((metric, idx) => (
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
          </div>

          {/* Text Content Section */}
          <div
            className={cn(
              "lg:col-span-7 space-y-4 sm:space-y-6",
              !isImageLeft && "lg:col-start-1 lg:row-start-1"
            )}
          >
            <div className="relative overflow-hidden">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary leading-tight first-letter:float-left first-letter:text-4xl sm:first-letter:text-5xl md:first-letter:text-6xl lg:first-letter:text-7xl first-letter:font-bold first-letter:mr-2 sm:first-letter:mr-3 first-letter:leading-none first-letter:text-primary"
                data-testid={`text-usecase-title-${title
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {trimmedTitle}
              </h3>
              <p
                className="mt-2 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed"
                data-testid={`text-usecase-description-${title
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {description}
              </p>
              <div className="clear-both" />
            </div>

            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              <div className="rounded-xl sm:rounded-2xl border border-destructive/30 bg-destructive/5 p-3 sm:p-4 md:p-5">
                <div className="flex items-center gap-2 text-destructive font-semibold mb-2 text-xs sm:text-sm">
                  <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Problem</span>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-foreground leading-relaxed">
                  {problem}
                </p>
              </div>
              <div className="rounded-xl sm:rounded-2xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/20 p-3 sm:p-4 md:p-5">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mb-2 text-xs sm:text-sm">
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Solution</span>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-foreground leading-relaxed">
                  {solution}
                </p>
              </div>
            </div>

            <ul className="space-y-2 sm:space-y-2.5">
              {benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-muted-foreground"
                  data-testid={`text-benefit-${idx}`}
                >
                  <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
      <hr className="my-12 border-0 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
    </div>
  );
}
