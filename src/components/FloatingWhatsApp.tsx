import React from 'react';
import { OFFICIAL_WHATSAPP_NUMBER } from '../constants/siteConfig';
import { useCMS } from '../store/cmsStore';

export const buildWhatsAppUrl = (rawNumber?: string): string => {
  const digits = (rawNumber || OFFICIAL_WHATSAPP_NUMBER).replace(/\D/g, '');
  return `https://wa.me/${digits}`;
};

export const FloatingWhatsApp: React.FC = () => {
  const { state } = useCMS();
  const number = state.settings.whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;
  const href = buildWhatsAppUrl(number);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${number})`}
      title={`WhatsApp: ${number}`}
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(18,20,28,0.32)] ring-1 ring-white/20 hover:bg-[#1fb858] hover:shadow-[0_14px_34px_rgba(37,211,102,0.38)] hover:-translate-y-0.5 transition-all duration-200 px-3.5 py-3.5 sm:px-4"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-6 h-6 shrink-0"
      >
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42Zm-8.46 18.36h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.87-9.92 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.06em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
