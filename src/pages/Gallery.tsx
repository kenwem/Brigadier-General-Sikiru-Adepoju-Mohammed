import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { Pagination } from '../components/Pagination';
import { useCMS } from '../store/cmsStore';
import type { GalleryCategory, GalleryItem } from '../types';

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Military & Command',
  'Defence Engineering',
  'Academic & Keynotes',
  'Awards & Recognition',
];

const ITEMS_PER_PAGE = 12;

export const Gallery: React.FC = () => {
  const { state } = useCMS();
  const { settings, gallery } = state;

  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    const sorted = [...gallery].sort((a, b) => a.position - b.position);
    if (category === 'All') return sorted;
    return sorted.filter((g) => g.category === category);
  }, [gallery, category]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const pageItems = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      const idx = filtered.findIndex((g) => g.id === lightboxItem.id);
      if (e.key === 'ArrowRight' && idx >= 0) {
        setLightboxItem(filtered[(idx + 1) % filtered.length]);
      }
      if (e.key === 'ArrowLeft' && idx >= 0) {
        setLightboxItem(filtered[(idx - 1 + filtered.length) % filtered.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, filtered]);

  const stepLightbox = (dir: -1 | 1) => {
    if (!lightboxItem || filtered.length === 0) return;
    const idx = filtered.findIndex((g) => g.id === lightboxItem.id);
    if (idx < 0) return;
    setLightboxItem(filtered[(idx + dir + filtered.length) % filtered.length]);
  };

  return (
    <>
      <Helmet>
        <title>Gallery | {settings.siteName}</title>
        <meta
          name="description"
          content="Curated visual archive of military leadership, defence engineering research, keynote symposia, and academic honours."
        />
      </Helmet>

      <PageBanner
        kicker="Visual Archive"
        title="Gallery & Editorial Plates"
        subtitle="Selected studio portraits, architectural studies, laboratory documentation, and commemorative plates illustrating a multidisciplinary career."
        imageUrl="/assets/aistudio/Nigerian_Military_Honors_Display_bba7219a.png"
      />

      <section className="py-20 lg:py-24 bg-[#f6f6f3]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Interactive Category Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-6 border-b border-[#e4e2dc]">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#171921] text-white font-medium'
                      : 'bg-white border border-[#e4e2dc] text-[#5a5d68] hover:text-[#171921]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#5a5d68] tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'plate' : 'plates'}
            </p>
          </div>

          {/* Bento-inspired Media Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {pageItems.map((item, idx) => (
              <article
                key={item.id}
                className={`group bg-white border border-[#e4e2dc] overflow-hidden flex flex-col ${
                  category === 'All' && idx === 0 && currentPage === 1 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className={`relative w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#b59876] ${
                    item.imageUrl.includes('Formal_Military_Portrait')
                      ? 'bg-black'
                      : item.imageUrl.includes('10.36.38_AM')
                        ? 'bg-[#1a1829]'
                        : 'bg-[#161820]'
                  } ${
                    category === 'All' && idx === 0 && currentPage === 1
                      ? 'aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                  aria-label={`Open full view of ${item.title}`}
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ${
                      item.imageUrl.includes('Formal_Military_Portrait')
                        ? 'object-contain object-bottom'
                        : item.imageUrl.includes('10.36.38_AM')
                          ? 'object-contain'
                          : 'object-cover object-top'
                    }`}
                    fallbackTitle={item.title}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-2 px-4 py-2 bg-[#161820]/90 text-white text-xs uppercase tracking-[0.16em]">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </button>

                <div className="p-6">
                  <p className="text-xs text-[#8f7250] mb-1.5">
                    {item.category} · <span className="tabular-nums">{item.year}</span> ·{' '}
                    {item.location}
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-[#171921]">{item.title}</h2>
                  <p className="mt-2 text-sm text-[#5a5d68] leading-relaxed">{item.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0d0f15]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 h-11 w-11 flex items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label="Previous plate"
              className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-[#161820] border border-white/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lg:col-span-8 bg-black flex items-center justify-center max-h-[70vh]">
                <SafeImage
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-full object-contain"
                  fallbackTitle={lightboxItem.title}
                />
              </div>
              <div className="lg:col-span-4 p-7 text-white flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#c8ad8c] mb-2">
                    {lightboxItem.category} · {lightboxItem.year}
                  </p>
                  <h3 className="font-serif text-3xl font-medium leading-snug">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-4 text-sm text-white/75 leading-relaxed">
                    {lightboxItem.caption}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/55 space-y-1">
                  <p>Location: {lightboxItem.location}</p>
                  <p>Credit: {lightboxItem.credit}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label="Next plate"
              className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
