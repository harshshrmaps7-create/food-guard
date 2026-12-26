import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface DiseaseImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function DiseaseImage({ src, alt, title, className = '' }: DiseaseImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E2EBD9] via-[#EDF7E5] to-[#D2F4DF] text-[#005127] ${className}`}
      >
        <Leaf className="w-8 h-8 opacity-75" aria-hidden="true" />
        <span className="font-headline text-title-md text-[#161E13]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
