import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fit?: 'cover' | 'contain';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  fit = 'cover',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-charcoal/5 ${className}`}>
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-charcoal/5 border border-charcoal/10"
        >
          <div className="w-9 h-9 border border-gold flex items-center justify-center mb-2">
            <span className="font-serif italic text-gold text-sm">KL</span>
          </div>
          <span className="text-[10px] uppercase tracking-wide text-charcoal/50">
            K-Luxe Interio
          </span>
          <span className="text-xs font-serif italic text-charcoal/40 mt-1 max-w-[200px]">
            {alt}
          </span>
        </div>
      ) : (
        <>
          {!isLoaded && (
            <div className="absolute inset-0 bg-ivory/60 animate-pulse" />
          )}
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } transition-all duration-700 ease-out ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-102'
            } ${imgClassName}`}
          />
        </>
      )}
    </div>
  );
};
