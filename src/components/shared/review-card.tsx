import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Review } from "@/data/reviews";
import { cn } from "@/lib/utils";

type ReviewCardProps = {
  review: Review;
  className?: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ReviewAvatar({ name, avatar }: { name: string; avatar?: string }) {
  const initials = getInitials(name);

  if (avatar) {
    return (
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border/60 bg-muted">
        <Image
          src={avatar}
          alt={name}
          fill
          className="object-cover"
          sizes="48px"
          unoptimized={process.env.NODE_ENV === "development"}
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-semibold text-primary"
      aria-hidden="true"
    >
      {initials || "?"}
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            "h-4 w-4",
            index < rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  const subtitle = [review.role, review.company].filter(Boolean).join(", ");

  return (
    <Card className={cn("h-full border-border/60", className)}>
      <CardHeader className="space-y-3">
        <StarRating rating={review.rating} />
        <blockquote className="text-muted-foreground leading-relaxed">
          &ldquo;{review.message}&rdquo;
        </blockquote>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3">
          <ReviewAvatar name={review.name} avatar={review.avatar} />
          <div>
            <p className="font-medium text-foreground">{review.name}</p>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
