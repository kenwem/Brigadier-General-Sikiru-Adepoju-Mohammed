import React from 'react';
import { SafeImage } from './SafeImage';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ kicker, title, subtitle, imageUrl }) => {
  return (
    <section className="relative bg-[#161820] text-white pt-28 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
      {imageUrl && (
        <div className="absolute inset-0">
          <SafeImage
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover opacity-20"
            fallbackTitle={title}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#161820]/85 via-[#161820]/75 to-[#161820]" />
        </div>
      )}
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
        <p className="text-xs tracking-[0.2em] uppercase text-[#c8ad8c] mb-4">{kicker}</p>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.015em] text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-[15px] lg:text-[16px] leading-relaxed text-white/75 max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
