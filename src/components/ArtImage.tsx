import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ArtImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  darkFallback?: boolean;
  priority?: boolean;
}

export function ArtImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  darkFallback = false,
  priority = false,
}: ArtImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        darkFallback ? 'bg-[#0F172A]' : 'bg-[#E8ECF2]'
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center ${
            darkFallback
              ? 'bg-gradient-to-br from-[#0F172A] via-[#13203B] to-[#0B1324] text-slate-300'
              : 'bg-gradient-to-br from-[#ECEFF4] via-[#E2E8F0] to-[#CBD5E1] text-slate-700'
          }`}
        >
          <Layers className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />
          <span className="font-display text-sm font-medium tracking-tight">
            {fallbackTitle}
          </span>
        </div>
      )}
    </div>
  );
}
