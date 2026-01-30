import { memo } from "react";
import { StarRating } from "../star-rating";

interface RateStarProps {
  className?: string;
  value?: number;
  onRate?: (rating: number) => void;
  disabled?: boolean;
}

function Rate({ className, value = 0, onRate, disabled }: RateStarProps) {
  return (
    <StarRating
      defaultValue={value}
      onRate={(rating) => {
        onRate?.(rating);
      }}
      className={className}
      disabled={disabled}
    />
  );
}

export const RateStar = memo(Rate);
