import React from 'react';

interface MonogramCrestProps {
  variant?: 'light' | 'dark';
  layout?: 'masthead' | 'inline';
}

export const MonogramCrest: React.FC<MonogramCrestProps> = ({
  variant = 'light',
  layout = 'inline',
}) => {
  const isLight = variant === 'light';
  const baseText = isLight ? 'text-white' : 'text-[#171921]';
  const hoverText = isLight ? 'group-hover:text-[#e5c58e]' : 'group-hover:text-[#8f7250]';
  const lineBg = isLight ? 'bg-white/30 group-hover:bg-[#d7b98b]' : 'bg-[#171921]/25 group-hover:bg-[#8f7250]';
  const diamondColor = isLight ? 'text-[#c8a675] group-hover:text-[#f0d5a4]' : 'text-[#8f7250] group-hover:text-[#b59876]';

  if (layout === 'masthead') {
    return (
      <span className="group inline-flex flex-col items-center justify-center select-none cursor-pointer">
        <span className="inline-flex items-center gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className={`hidden sm:block h-px w-10 md:w-16 transition-all duration-300 group-hover:w-20 ${lineBg}`}
          />
          <span
            aria-hidden="true"
            className={`text-[9px] leading-none transition-colors duration-300 ${diamondColor}`}
          >
            ◆
          </span>
          <span
            className={`font-serif font-medium uppercase text-[17px] sm:text-[21px] md:text-[24px] tracking-[0.26em] sm:tracking-[0.34em] leading-none whitespace-nowrap transition-colors duration-300 ${baseText} ${hoverText}`}
          >
            Sikiru Adepoju Mohammed
          </span>
          <span
            aria-hidden="true"
            className={`text-[9px] leading-none transition-colors duration-300 ${diamondColor}`}
          >
            ◆
          </span>
          <span
            aria-hidden="true"
            className={`hidden sm:block h-px w-10 md:w-16 transition-all duration-300 group-hover:w-20 ${lineBg}`}
          />
        </span>
      </span>
    );
  }

  return (
    <span className="group inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        aria-hidden="true"
        className={`text-[10px] leading-none transition-colors duration-300 ${diamondColor}`}
      >
        ◆
      </span>
      <span
        className={`font-serif font-medium uppercase text-[13px] sm:text-[15px] tracking-[0.22em] whitespace-nowrap transition-colors duration-300 ${baseText} ${hoverText}`}
      >
        Sikiru Adepoju Mohammed
      </span>
    </span>
  );
};
