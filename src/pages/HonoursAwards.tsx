import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useCMS } from '../store/cmsStore';
import type { HonourType } from '../types';

const TYPES: Array<'All' | HonourType> = [
  'All',
  'Academic Award',
  'Military Commendation',
  'Global Alumni Award',
  'Professional Fellowship',
];

export const HonoursAwards: React.FC = () => {
  const { state } = useCMS();
  const { settings, honours, endorsements } = state;

  const [selectedType, setSelectedType] = useState<'All' | HonourType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const sorted = [...honours].sort((a, b) => a.position - b.position);
    if (selectedType === 'All') return sorted;
    return sorted.filter((h) => h.type === selectedType);
  }, [honours, selectedType]);

  return (
    <>
      <Helmet>
        <title>Honours &amp; Awards | {settings.siteName}</title>
        <meta
          name="description"
          content="Academic awards from the University of Leeds, Chief of Army Staff commendations, 2022 Study UK Alumni Award, and professional fellowships."
        />
      </Helmet>

      <PageBanner
        kicker="Honours & Awards"
        title="Recognitions of Excellence"
        subtitle="National military commendations, international doctoral research awards, and global engineering fellowships earned across Nigeria and the United Kingdom."
        imageUrl="/assets/aistudio/Nigerian_Military_Honors_Display_bba7219a.png"
      />

      {/* Feature Showcase */}
      <section className="py-20 bg-white border-b border-[#e4e2dc]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 overflow-hidden bg-[#1a1829] border border-[#e4e2dc]">
            <SafeImage
              src={settings.awardsImageUrl}
              alt="Brigadier General Sikiru Mohammed winning the 2022 British Council Study UK Alumni Award for Science and Sustainability"
              className="w-full h-auto max-h-[560px] object-contain mx-auto"
              fallbackTitle="Study UK Alumni Award — 2022"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
              Landmark Achievement · 2017 &amp; 2022
            </p>
            <h2 className="font-serif text-4xl font-medium text-[#171921] leading-tight">
              International Research Recognition Paired with Military Commendations
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#454854]">
              In 2017, Brigadier General Mohammed’s doctoral thesis at the University of Leeds was
              recognised as the finest research in the Faculty of Engineering and placed second
              overall across all postgraduate researchers university-wide. In 2022, he received both
              the Chief of Army Staff Commendation Award and the national Study UK Alumni Award for
              Science and Sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Honours Ledger */}
      <section className="py-20 lg:py-24 bg-[#f6f6f3]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#e4e2dc]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-2">
                Awards Registry
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921]">
                Honours, Commendations &amp; Fellowships
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`px-3.5 py-2 text-xs whitespace-nowrap transition-colors ${
                    selectedType === type
                      ? 'bg-[#171921] text-white font-medium'
                      : 'bg-white border border-[#e4e2dc] text-[#5a5d68] hover:text-[#171921]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#e4e2dc] p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#8f7250] tabular-nums mb-3">
                    {item.year} · {item.type}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171921] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5a5d68] mt-1.5">
                    {item.conferringBody} · {item.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#454854]">
                    {item.description}
                  </p>
                  {item.impactNote && (
                    <p className="mt-4 pt-4 border-t border-[#e4e2dc] text-xs italic text-[#5a5d68]">
                      {item.impactNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable Citations / Endorsements (280-char Read More rule from spec §7.5) */}
      <section className="py-20 bg-white border-t border-[#e4e2dc]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
            Citations &amp; Public Press
          </p>
          <h2 className="font-serif text-4xl font-medium text-[#171921] mb-10">
            Selected Recognitions &amp; Commentary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start">
            {endorsements.map((item) => {
              const isLong = item.text.length > 280;
              const isExpanded = expandedId === item.id;
              const displayText =
                isLong && !isExpanded ? `${item.text.slice(0, 280)}...` : item.text;
              return (
                <article
                  key={item.id}
                  className="bg-[#f6f6f3] border border-[#e4e2dc] p-8 flex flex-col justify-between h-full"
                >
                  <div>
                    <p className="font-serif italic text-lg leading-relaxed text-[#171921]">
                      “{displayText}”
                    </p>
                    {isLong && (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f7250] hover:text-[#171921]"
                      >
                        {isExpanded ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#e4e2dc]">
                    <p className="text-sm font-semibold text-[#171921]">{item.author}</p>
                    <p className="text-xs text-[#5a5d68] mt-1">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
