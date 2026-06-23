import { StarIcon } from "./BrandIcons";
import { cn } from "@/lib/utils";

/** Five-star rating row — accessible, color-not-only (§1 color-not-only). */
export function StarRating({
  rating = 5,
  size = 16,
  className,
  showValue = false,
}: {
  rating?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}) {
  const rounded = Math.round(rating);
  return (
    <span
      className={cn("inline-flex items-center gap-0.5 text-gold-400", className)}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          width={size}
          height={size}
          className={i < rounded ? "opacity-100" : "opacity-25"}
        />
      ))}
      {showValue ? (
        <span className="ml-1.5 text-sm font-semibold text-ink">
          {rating.toFixed(1)}
        </span>
      ) : null}
    </span>
  );
}
