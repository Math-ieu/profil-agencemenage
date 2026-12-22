import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CandidateCardProps {
  name: string;
  photo?: string;
  matricule?: string;
  posteDisplay?: string;
  age?: number | null;
}

const CandidateCard = ({ name, photo, matricule, posteDisplay, age }: CandidateCardProps) => {
  const initials = name ? name.trim().split(" ")[0]?.[0]?.toUpperCase() || "I" : "I";
  const subtitleParts = [
    posteDisplay?.trim() || undefined,
    typeof age === "number" && age > 0 ? `${age} ans` : undefined,
  ].filter(Boolean);

  return (
    <div className="flex flex-col items-center gap-4">
      <Avatar className="h-40 w-40 border-4 border-primary/20 shadow-lg">
        {photo && <AvatarImage src={photo} alt={name} />}
        <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-bold">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-wide">{name}</h2>

        {subtitleParts.length > 0 && (
          <p className="text-muted-foreground text-base font-medium">
            {subtitleParts.join(" · ")}
          </p>
        )}

        {matricule && (
          <p className="text-sm text-muted-foreground font-semibold tracking-wider pt-1">
            Matricule interne : <span className="text-foreground">{matricule}</span>
          </p>
        )}

        {!photo && (
          <p className="text-xs text-muted-foreground italic pt-1">
            Photo non diffusée conformément au choix de l&apos;intervenante.
          </p>
        )}
      </div>
    </div>
  );
};

export default CandidateCard;
