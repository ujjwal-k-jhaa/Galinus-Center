import { useState } from 'react';
import { Activity } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ClinicImage({ src, alt, className = '', fallbackTitle }: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#eef7f6] via-white to-[#bcd9d5]/40 p-6 text-center text-[#0e4a51] ${className}`}
      >
        <Activity className="mb-2 h-8 w-8 stroke-[1.5] text-[#0e4a51]" aria-hidden="true" />
        {fallbackTitle && <span className="text-sm font-medium text-[#0b2a33]">{fallbackTitle}</span>}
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
