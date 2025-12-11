import PricingCard from '../PricingCard';

export default function PricingCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PricingCard
        name="Professional"
        price="$49"
        description="Perfect for growing teams"
        features={[
          "Up to 50 team members",
          "Unlimited projects",
          "AI sprint planning",
          "Advanced analytics",
          "Priority support"
        ]}
        popular={true}
      />
    </div>
  );
}
