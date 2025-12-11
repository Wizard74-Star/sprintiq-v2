import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
}

export default function TeamMemberCard({ name, role, bio }: TeamMemberCardProps) {
  const initials = name.split(' ').map(n => n[0]).join('');
  
  return (
    <Card className="hover-elevate transition-all duration-200 text-center">
      <CardHeader className="flex flex-col items-center pb-4">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarFallback className="text-2xl bg-primary/10 text-primary">{initials}</AvatarFallback>
        </Avatar>
        <h3 className="font-semibold text-xl" data-testid={`text-member-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</h3>
        <p className="text-sm text-muted-foreground" data-testid={`text-member-role-${name.toLowerCase().replace(/\s+/g, '-')}`}>{role}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground" data-testid={`text-member-bio-${name.toLowerCase().replace(/\s+/g, '-')}`}>{bio}</p>
      </CardContent>
    </Card>
  );
}
