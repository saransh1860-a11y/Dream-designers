import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EDE4] via-[#EAE2D3] to-[#DFD5C3] text-[#161513] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-7 h-7 text-[#9A7D43] mb-3 stroke-[1.25]" />
        <p className="font-serif text-lg font-medium tracking-tight max-w-xs">{alt}</p>
        <span className="mt-1 text-xs text-[#6E675C]">Dream Designers · Ambala</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE2D3] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
