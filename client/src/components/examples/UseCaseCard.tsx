import UseCaseCard from '../UseCaseCard';
import { Users } from 'lucide-react';

export default function UseCaseCardExample() {
  return (
    <div className="p-8 max-w-md">
      <UseCaseCard
        icon={Users}
        title="Small Teams"
        description="Perfect for startups and small development teams looking to optimize their agile workflow."
        benefits={[
          "Quick setup in minutes",
          "Affordable pricing for small teams",
          "Essential AI-powered features",
          "Seamless collaboration tools"
        ]}
      />
    </div>
  );
}
