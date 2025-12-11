import TeamMemberCard from '../TeamMemberCard';

export default function TeamMemberCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <TeamMemberCard
        name="Sarah Johnson"
        role="CEO & Co-Founder"
        bio="Former Agile Coach with 15+ years of experience helping teams achieve excellence."
      />
    </div>
  );
}
