import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

interface CapacityItem {
  feature: string;
  context?: string;
}

interface Feature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

interface PricingCardProps {
  name: string;
  monthlyPrice?: number;
  annualPrice?: number;
  originalAnnualPrice?: number;
  tagline: string;
  capacityTitle: string;
  capacityItems: CapacityItem[];
  intelligenceTitle: string;
  features: Feature[];
  supportItems?: string[];
  testimonial?: {
    quote: string;
    author: string;
  };
  ctaText: string;
  ctaPrimary?: boolean;
  urgency?: string;
  popular?: boolean;
  isAnnual: boolean;
}

export default function PricingCard({
  name,
  monthlyPrice,
  annualPrice,
  originalAnnualPrice,
  tagline,
  capacityTitle,
  capacityItems,
  intelligenceTitle,
  features,
  supportItems,
  testimonial,
  ctaText,
  ctaPrimary = true,
  urgency,
  popular = false,
  isAnnual,
}: PricingCardProps) {
  const displayPrice = monthlyPrice || 0;
  const isCustom = !monthlyPrice && !annualPrice;

  return (
    <Card
      className={`relative overflow-hidden rounded-2xl ${
        popular ? "bg-primary shadow-2xl border-primary border-0" : "bg-card"
      }`}
    >
      {popular && (
        <div className="absolute -top-1 right-7 flex justify-center z-10">
          <div className="bg-white text-primary px-8 py-2 rounded-b-3xl font-bold text-lg font-medium">
            MOST POPULAR
          </div>
        </div>
      )}

      {/* Background pattern for popular card */}
      {popular && (
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20 overflow-hidden pointer-events-none">
          <svg
            className="absolute bottom-0 w-full h-full"
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id={`gradient-${name.toLowerCase()}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fff" />
                <stop offset="50%" stopColor="#fff" />
                <stop offset="100%" stopColor="#fff" />
              </linearGradient>
            </defs>
            <path
              d="M0,150 Q100,100 200,120 T400,110 L400,200 L0,200 Z"
              fill={`url(#gradient-${name.toLowerCase()})`}
            />
            <path
              d="M0,160 Q150,130 300,140 T400,130 L400,200 L0,200 Z"
              fill={`url(#gradient-${name.toLowerCase()})`}
              opacity="0.6"
            />
            <path
              d="M0,170 Q120,150 250,155 T400,150 L400,200 L0,200 Z"
              fill={`url(#gradient-${name.toLowerCase()})`}
              opacity="0.4"
            />
          </svg>
        </div>
      )}

      <CardHeader
        className={`space-y-4 pb-12 pt-12${
          popular ? "text-white pt-12" : ""
        } relative z-10`}
      >
        <div>
          <h3
            className={`text-2xl font-bold mb-2 ${popular ? "text-white" : ""}`}
            data-testid={`text-plan-name-${name.toLowerCase()}`}
          >
            {name}
          </h3>
          {isCustom ? (
            <div className="mb-3">
              <span
                className={`text-5xl font-bold ${popular ? "text-white" : ""}`}
                data-testid={`text-price-${name.toLowerCase()}`}
              >
                Custom
              </span>
            </div>
          ) : (
            <div className="mb-3">
              <span
                className={`text-5xl font-bold ${popular ? "text-white" : ""}`}
                data-testid={`text-price-${name.toLowerCase()}`}
              >
                ${displayPrice}
              </span>
              {isAnnual && annualPrice && originalAnnualPrice && (
                <div className="mt-2 text-sm">
                  <span
                    className={`line-through ${
                      popular ? "text-white/60" : "text-muted-foreground"
                    }`}
                  >
                    ${originalAnnualPrice}/year
                  </span>
                  <span
                    className={`ml-2 font-semibold ${
                      popular ? "text-white" : "text-primary"
                    }`}
                  >
                    ${annualPrice}/year
                  </span>
                  <Badge
                    className={`ml-2 text-xs ${
                      popular ? "border-white border text-white" : ""
                    }`}
                  >
                    Save 2 months
                  </Badge>
                </div>
              )}
            </div>
          )}
          <p
            className={`text-muted-foreground ${
              popular ? "text-white/90" : ""
            }`}
            data-testid={`text-plan-tagline-${name.toLowerCase()}`}
          >
            {tagline}
          </p>
        </div>
      </CardHeader>

      <CardContent
        className={`space-y-6 ${popular ? "text-white relative z-10" : ""}`}
      >
        <div>
          <h4
            className={`font-semibold mb-3 text-sm ${
              popular ? "text-white" : ""
            }`}
          >
            {capacityTitle}
          </h4>
          <ul className="space-y-2">
            {capacityItems.map((item, index) => (
              <li
                key={index}
                className={`text-sm ${popular ? "text-white" : ""}`}
                data-testid={`text-capacity-${index}`}
              >
                <strong>{item.feature}</strong>
                {item.context && (
                  <span
                    className={`text-muted-foreground text-xs ml-1 ${
                      popular ? "text-white/70" : ""
                    }`}
                  >
                    {item.context}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            className={`font-semibold mb-3 text-sm ${
              popular ? "text-white" : ""
            }`}
          >
            {intelligenceTitle}
          </h4>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li
                key={index}
                className={`flex items-start gap-2 text-sm ${
                  !feature.included
                    ? popular
                      ? "text-white/60"
                      : "text-muted-foreground"
                    : ""
                } ${
                  feature.highlight
                    ? popular
                      ? "text-white font-medium"
                      : "text-primary font-medium"
                    : ""
                }`}
                data-testid={`text-feature-${index}`}
              >
                {feature.included ? (
                  <Check
                    className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                      popular ? "text-white" : "text-primary"
                    }`}
                  />
                ) : (
                  <X
                    className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                      popular ? "text-white/40" : ""
                    }`}
                  />
                )}
                <span>{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {supportItems && supportItems.length > 0 && (
          <div>
            <h4
              className={`font-semibold mb-3 text-sm ${
                popular ? "text-white" : ""
              }`}
            >
              Support & Integrations
            </h4>
            <ul className="space-y-2">
              {supportItems.map((item, index) => (
                <li
                  key={index}
                  className={`text-sm ${popular ? "text-white" : ""}`}
                  data-testid={`text-support-${index}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {testimonial && (
          <div
            className={`border-l-2 pl-4 py-2 ${
              popular ? "border-white/30 bg-white/5" : "border-primary bg-card"
            }`}
          >
            <p
              className={`text-sm italic mb-1 ${popular ? "text-white" : ""}`}
              data-testid="text-testimonial-quote"
            >
              "{testimonial.quote}"
            </p>
            <p
              className={`text-xs ${
                popular ? "text-white/70" : "text-muted-foreground"
              }`}
              data-testid="text-testimonial-author"
            >
              {testimonial.author}
            </p>
          </div>
        )}

        <div className="space-y-3 pt-4">
          <Button
            className={`w-full ${
              popular ? "bg-white text-black hover:bg-white/90" : ""
            }`}
            variant={
              ctaPrimary && !popular
                ? "default"
                : popular
                ? "default"
                : "outline"
            }
            size="lg"
            data-testid={`button-cta-${name.toLowerCase()}`}
          >
            {ctaText}
          </Button>
          <p
            className={`text-center text-xs ${
              popular ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            30-day money-back guarantee
          </p>
          {urgency && (
            <p
              className={`text-center text-xs font-medium ${
                popular ? "text-white" : "text-primary"
              }`}
              data-testid="text-urgency"
            >
              {urgency}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
