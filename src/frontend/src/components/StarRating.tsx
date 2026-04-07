import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
}

const STAR_POSITIONS = ["first", "second", "third", "fourth", "fifth"];

export function StarRating({
  rating,
  max = 5,
  size = 16,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {STAR_POSITIONS.slice(0, max).map((pos, i) => (
        <Star
          key={pos}
          size={size}
          className={
            i < rating
              ? "fill-secondary text-secondary"
              : "fill-muted text-muted-foreground/30"
          }
        />
      ))}
    </div>
  );
}
