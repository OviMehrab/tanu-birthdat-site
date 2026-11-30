import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientPhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientPhoto({ src, alt, className = '' }: ResilientPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B221D] via-[#3A2B22] to-[#1D1612] text-amber-200/80 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8 mb-2 text-amber-300/75" aria-hidden="true" />
        <span className="text-xs text-center text-amber-100/70 max-w-[20ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
