import React, { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#232632] to-[#161820] text-white/70 p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Archival image'}
      >
        <Shield className="w-8 h-8 text-[#b59876] mb-3" strokeWidth={1.4} />
        <span className="font-serif text-sm tracking-wide text-white/80">
          {fallbackTitle || alt || 'Archival Record'}
        </span>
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
      {...rest}
    />
  );
};
