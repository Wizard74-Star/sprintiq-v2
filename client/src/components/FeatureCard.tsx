import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export default function FeatureCard({ icon: Icon, title, description, features }: FeatureCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group">
      <CardHeader>
        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
          <Icon className="h-6 w-6 text-primary group-hover:rotate-12 transition-transform duration-300" />
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300" data-testid={`text-feature-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base mb-4" data-testid={`text-feature-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </CardDescription>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
