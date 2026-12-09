import { useState } from 'react';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkSurface?: boolean;
}

export function FallbackImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'DENTESS Studio',
  darkSurface = true,
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-8 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#161616] via-[#101010] to-[#063C3B]/40 text-[#D8C6AC]'
            : 'bg-gradient-to-br from-[#EDE6D9] via-[#F5F0E7] to-[#D8C6AC]/40 text-[#063C3B]'
        } ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <path
            d="M16 4C11.5 4 8.5 7 8.5 11.2C8.5 14.3 9.7 16.5 10.6 20.5C11.3 23.6 12.1 27 13.7 27C15 27 15.3 23.4 16 23.4C16.7 23.4 17 27 18.3 27C19.9 27 20.7 23.6 21.4 20.5C22.3 16.5 23.5 14.3 23.5 11.2C23.5 7 20.5 4 16 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-serif text-lg tracking-wide">{fallbackLabel}</span>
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
