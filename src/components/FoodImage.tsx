import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  focalClass?: string;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = '',
  focalClass = 'object-center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F7F5F2] text-[#6B6B73] border border-black/5 p-4 text-center ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#D12525]/70 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#1A1A1A] line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${focalClass} ${className}`}
    />
  );
};
