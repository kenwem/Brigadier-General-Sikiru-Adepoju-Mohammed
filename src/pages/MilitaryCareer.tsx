import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, MapPin } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useCMS } from '../store/cmsStore';
import type { CareerCategory } from '../types';

const FILTERS: Array<'All' | CareerCategory> = [
  'All',
  'Command & Logistics',
  'Defence R&D',
  'Military Education',
  'International Assignment',
];

export const MilitaryCareer: React.FC = () => {
  const { state } = useCMS();
  const { settings, career } = state;
  const [selectedCategory, setSelectedCategory] = useState<'All' | CareerCategory>('All');

  const filtered = useMemo(() => {
    const sorted = [...career].sort((a, b) => a.position - b.position);
    if (selectedCategory === 'All') return sorted;
    return sorted.filter((c) => c.category === selectedCategory);
  }, [career, selectedCategory]);

  return (
    <>
      <Helmet>
        <title>Military Career | {settings.siteName}</title>
        <meta
          name="description"
          content="Military career progression, DICON Research & Development leadership, overseas armoured vehicle oversight in Ukraine, and National Defence College logistics appointment."
        />
      </Helmet>

      <PageBanner
        kicker="Military Career"
        title="Command, Engineering & Strategic Service"
        subtitle="Documented progression across technical appointments, defence-industrial research leadership, inter-service military education, and institutional logistics."
        imageUrl={settings.commandBannerUrl}
      />

      {/* Interactive Filter + Chronological Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#e4e2dc]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-2">
                Chronology
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921]">
                Documented Milestones
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-[#f6f6f3] p-1 border border-[#e4e2dc]">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#171921] text-white font-medium'
                      : 'text-[#5a5d68] hover:text-[#171921]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#e4e2dc]">
            {filtered.map((item, idx) => (
              <article
                key={item.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs text-[#8f7250] tabular-nums mb-1.5">
                    {String(idx + 1).padStart(2, '0')}. · {item.period}
                  </p>
                  <p className="text-xs text-[#5a5d68]">{item.category}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#5a5d68]">
                    <MapPin className="w-3.5 h-3.5 text-[#b59876]" />
                    <span>{item.location}</span>
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <h3 className="font-serif text-3xl font-medium text-[#171921] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[#8f7250] mt-1">{item.institution}</p>
                  <p className="mt-4 text-[15px] leading-[1.78] text-[#454854] max-w-3xl">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#5a5d68]">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 bg-[#b59876] shrink-0" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 pt-6 border-t border-[#e4e2dc] text-xs text-[#5a5d68] leading-relaxed">
            Public records do not publish a complete roster of every promotion date, operational
            deployment, or unit command. Entries above reflect verified institutional disclosures
            including the National Defence College Nigeria and published national media reports.
          </p>
        </div>
      </section>

      {/* Strategic Deep Dive: DICON & NDC */}
      <section className="py-20 lg:py-28 bg-[#f6f6f3] border-t border-[#e4e2dc]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 space-y-20">
          {/* DICON Feature */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#171921]">
              <SafeImage
                src={settings.naemeArmourUrl || settings.labImageUrl}
                alt="Nigerian Army armoured vehicle engineering and quality inspection"
                className="w-full h-full object-cover"
                fallbackTitle="DICON Research & Development"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
                Defence-Industrial Leadership
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921] leading-tight">
                Director, Research &amp; Development Centre — DICON
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#454854]">
                Established in 1964, the Defence Industries Corporation of Nigeria (DICON) serves
                to supply defence equipment, engineering solutions, and indigenous R&amp;D for the
                Armed Forces and security agencies. During his tenure as Director of Research and
                Development, Brigadier General Mohammed facilitated international technical
                engagements with <strong>Egypt, Turkey, and Israel</strong>.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-5 text-sm text-[#171921]">
                <div className="border-t border-[#d8d5ce] pt-3">
                  Local Engineering Capacity
                </div>
                <div className="border-t border-[#d8d5ce] pt-3">
                  Reduced Import Dependence
                </div>
                <div className="border-t border-[#d8d5ce] pt-3">
                  Indigenous Innovation
                </div>
                <div className="border-t border-[#d8d5ce] pt-3">
                  Strategic Technical Partnerships
                </div>
              </div>
            </div>
          </div>

          {/* NDC Feature */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 aspect-[16/10] overflow-hidden bg-[#171921]">
              <SafeImage
                src={settings.commandBannerUrl}
                alt="Ship House — Federal Ministry of Defence, Abuja"
                className="w-full h-full object-cover"
                fallbackTitle="Ship House — Ministry of Defence, Abuja"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
                Current Portfolio
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921] leading-tight">
                Director of Logistics — National Defence College Nigeria
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#454854]">
                As Nigeria’s apex military institution for strategic-level education, the National
                Defence College trains senior officers of the Armed Forces alongside selected
                civilian leaders and international participants. Listed officially as Director of
                Logistics (DOL), Brigadier General Mohammed’s portfolio underpins the planning,
                resource management, facilities support, and operational coordination sustaining the
                College’s mandate.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171921] pb-2 border-b border-[#171921] hover:text-[#8f7250] hover:border-[#8f7250] transition-colors"
              >
                <span>Official Correspondence</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Higher Defence Management Course (HDMC-18) Authentic Archive */}
          <div className="pt-14 border-t border-[#e4e2dc]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
              International Strategic Training
            </p>
            <h2 className="font-serif text-4xl font-medium text-[#171921] leading-tight mb-10">
              Higher Defence Management Course (HDMC-18)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <figure className="bg-white border border-[#e4e2dc] overflow-hidden">
                <div className="aspect-[4/3] bg-[#161820] overflow-hidden">
                  <SafeImage
                    src="/assets/aistudio/Briga_Val_a94680b1.jpeg"
                    alt="Valedictory Function Higher Defence Management Course 18 trophies"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="HDMC-18 Valedictory Trophies"
                  />
                </div>
                <figcaption className="p-6 text-sm text-[#454854] leading-relaxed">
                  Valedictory Function at the College of Defence Management — displaying ceremonial
                  trophies awarded during the Higher Defence Management Course (HDMC-18).
                </figcaption>
              </figure>
              <figure className="bg-white border border-[#e4e2dc] overflow-hidden">
                <div className="aspect-[4/3] bg-[#161820] overflow-hidden">
                  <SafeImage
                    src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.42_PM_a7c85ab3.jpeg"
                    alt="Brigadier General Mohammed conversing with senior international naval officers"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="International Defence Diplomacy"
                  />
                </div>
                <figcaption className="p-6 text-sm text-[#454854] leading-relaxed">
                  Inter-service engagement with senior naval flag officers on the ceremonial lawns
                  of the College of Defence Management in India.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
