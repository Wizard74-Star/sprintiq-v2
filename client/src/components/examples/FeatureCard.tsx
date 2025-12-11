import FeatureCard from '../FeatureCard';
import { Sparkles } from 'lucide-react';

export default function FeatureCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <FeatureCard
        icon={Sparkles}
        title="AI-Powered Insights"
        description="Get intelligent recommendations for sprint planning based on team velocity and historical data."
      />
    </div>
  );
}
