import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CandidateCardProps {
  name: string;
  photo?: string;
  nationality: string;
  age: number;
  cin?: string;
}

const CandidateCard = ({ name, photo, nationality, age, cin }: CandidateCardProps) => {
  const initials = name ? name.trim().split(" ")[0]?.[0]?.toUpperCase() || "C" : "C";

  return (
    <div className="flex flex-col items-center gap-4">
      <Avatar className="h-40 w-40 border-4 border-primary/20 shadow-lg">
        <AvatarImage src={photo} alt={name} />
        <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-wide">{name}</h2>
        
        <p className="text-muted-foreground text-base font-medium">
          {nationality}{age > 0 ? ` · ${age} ans` : ""}
        </p>

        {cin && (
          <p className="text-sm text-muted-foreground font-semibold tracking-wider pt-1">
            CIN : <span className="text-foreground">{cin}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default CandidateCard;
