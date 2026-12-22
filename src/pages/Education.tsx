import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { Pagination } from '../components/Pagination';
import { useCMS } from '../store/cmsStore';
import type { PublicationCategory } from '../types';

const ITEMS_PER_PAGE = 6;
const PUB_CATEGORIES: Array<'All' | PublicationCategory> = [
  'All',
  'Corrosion Engineering',
  'Defence Technology',
  'Keynote & STEM',
  'Additive Manufacturing',
];

export const Education: React.FC = () => {
  const { state } = useCMS();
  const { settings, education, publications } = state;

  const [pubCategory, setPubCategory] = useState<'All' | PublicationCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'position' | 'newest' | 'title'>('position');
  const [currentPage, setCurrentPage] = useState(1);

  const degrees = education.filter((e) => e.category === 'Academic Degree');
  const profQuals = education.filter((e) => e.category === 'Professional Qualification');

  const filteredPubs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = publications.filter((p) => {
      if (p.status !== 'Published') return false;
      if (pubCategory !== 'All' && p.category !== pubCategory) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.excerpt.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    if (sortOrder === 'newest') {
      return [...list].sort((a, b) => Number(b.year) - Number(a.year));
    }
    if (sortOrder === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => a.position - b.position);
  }, [publications, pubCategory, searchTerm, sortOrder]);

  const totalPages = Math.ceil(filteredPubs.length / ITEMS_PER_PAGE);
  const pageItems = filteredPubs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: 'All' | PublicationCategory) => {
    setPubCategory(cat);
    setCurrentPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Education &amp; Research | {settings.siteName}</title>
        <meta
          name="description"
          content="Academic degrees, PhD thesis at University of Leeds, chartered engineering credentials, teaching appointments, and published research."
        />
      </Helmet>

      <PageBanner
        kicker="Education & Research"
        title="Scholarship, Science & Mentorship"
        subtitle="Academic formation spanning Nigeria, India, and the United Kingdom — anchored by doctoral corrosion science, chartered engineering credentials, and STEM advocacy."
        imageUrl="/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.40_PM_08bfe484.jpeg"
      />

      {/* Academic Qualifications Table */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
            Academic Record
          </p>
          <h2 className="font-serif text-4xl font-medium text-[#171921] mb-10">
            Degrees &amp; Postgraduate Formation
          </h2>

          <div className="overflow-x-auto border-t border-[#171921]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.14em] text-[#5a5d68]">
                  <th className="py-4 pr-6 font-medium">Qualification</th>
                  <th className="py-4 pr-6 font-medium">Discipline</th>
                  <th className="py-4 pr-6 font-medium">Institution</th>
                  <th className="py-4 font-medium">Timeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2dc]">
                {degrees.map((deg) => (
                  <tr key={deg.id} className="align-top">
                    <td className="py-6 pr-6 font-serif text-xl font-semibold text-[#171921]">
                      {deg.qualification}
                    </td>
                    <td className="py-6 pr-6 text-sm text-[#171921]">
                      <p className="font-medium">{deg.field}</p>
                      <p className="text-xs text-[#5a5d68] mt-1.5 max-w-md leading-relaxed">
                        {deg.details}
                      </p>
                    </td>
                    <td className="py-6 pr-6 text-sm text-[#454854]">
                      {deg.institution}
                      <span className="block text-xs text-[#8f7250] mt-0.5">{deg.country}</span>
                    </td>
                    <td className="py-6 font-mono text-xs text-[#5a5d68] tabular-nums whitespace-nowrap">
                      {deg.yearLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Professional Qualifications */}
          <div className="mt-16 pt-12 border-t border-[#e4e2dc]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
              Professional Registrations
            </p>
            <h3 className="font-serif text-3xl font-medium text-[#171921] mb-8">
              Chartered Status &amp; Fellowships
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {profQuals.map((q) => (
                <div key={q.id} className="bg-[#f6f6f3] border border-[#e4e2dc] p-7">
                  <p className="text-xs text-[#8f7250] mb-2">
                    {q.institution} · {q.country}
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#171921] leading-snug">
                    {q.qualification}
                  </h4>
                  <p className="mt-3 text-sm text-[#5a5d68] leading-relaxed">{q.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic University of Leeds Photographic Moments */}
          <div className="mt-16 pt-12 border-t border-[#e4e2dc]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
              University of Leeds · United Kingdom
            </p>
            <h3 className="font-serif text-3xl font-medium text-[#171921] mb-8">
              Doctoral &amp; Engineering Milestones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              <figure className="bg-[#f6f6f3] border border-[#e4e2dc] overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-[#161820]">
                  <SafeImage
                    src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.41_PM__1__0a6032cb.jpeg"
                    alt="PhD degree conferment ceremony at the University of Leeds"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-5 text-xs text-[#454854] leading-relaxed">
                  Doctoral degree (PhD) conferment stage ceremony in Mechanical Engineering,
                  University of Leeds (2017).
                </figcaption>
              </figure>
              <figure className="bg-[#f6f6f3] border border-[#e4e2dc] overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-[#161820]">
                  <SafeImage
                    src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.40_PM_08bfe484.jpeg"
                    alt="Doctoral graduation cohort at the University of Leeds"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-5 text-xs text-[#454854] leading-relaxed">
                  Celebrating with fellow doctoral scholars and colleagues in academic regalia at
                  the University of Leeds courtyard.
                </figcaption>
              </figure>
              <figure className="bg-[#f6f6f3] border border-[#e4e2dc] overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-[#161820]">
                  <SafeImage
                    src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.41_PM_c6938ce9.jpeg"
                    alt="University of Leeds Formula Student #133 workshop"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="p-5 text-xs text-[#454854] leading-relaxed">
                  Inside the University of Leeds Formula Student (#133) mechanical engineering
                  workshop.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching & Research Specialisation Band */}
      <section className="py-20 bg-[#161820] text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#c8ad8c] mb-3">
              Areas of Specialisation
            </p>
            <h2 className="font-serif text-4xl font-medium mb-6 leading-tight">
              From Corrosion Science to Emerging Technologies
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/80">
              {[
                'Mechanical Engineering',
                'Defence Technology & Equipment',
                'Corrosion & Materials Science',
                'Additive Manufacturing & 3D Printing',
                'Robotics & Emerging Technologies',
                'Engineering R&D Management',
                'Technology Innovation',
                'STEM Education & Mentorship',
              ].map((area) => (
                <li key={area} className="border-t border-white/15 pt-3">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#1d202b] border border-white/10 p-8 lg:p-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#c8ad8c] mb-3">
              Teaching &amp; Academic Service
            </p>
            <h3 className="font-serif text-3xl font-medium mb-5">
              Developing Engineering Talent
            </h3>
            <ul className="space-y-4 text-sm text-white/75 leading-relaxed">
              <li>
                <strong className="text-white">Senior Lecturer (Adjunct)</strong> — Mechanical
                Engineering Department, Nigerian Defence Academy.
              </li>
              <li>
                <strong className="text-white">Pro-Bono Lecturer</strong> — University of Calabar,
                supporting undergraduate and postgraduate engineering cohorts.
              </li>
              <li>
                <strong className="text-white">Emerging Technologies Research Hub</strong> —
                Mentoring student-built projects highlighted at the August 2025 International
                Conference on Engineering, Science and Technology, University of Cross River State.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Research & Publications Listing (Search, Category Filter, Sort, Pagination = 6/page) */}
      <section className="py-20 lg:py-28 bg-[#f6f6f3]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-2">
                Research &amp; Keynotes
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921]">
                Publications &amp; Technical Papers
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5a5d68] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search papers..."
                  className="w-full sm:w-60 pl-9 pr-4 py-2.5 bg-white border border-[#e4e2dc] text-sm text-[#171921] focus:outline-none focus:border-[#b59876]"
                />
              </div>
              <select
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value as 'position' | 'newest' | 'title');
                  setCurrentPage(1);
                }}
                aria-label="Sort publications"
                className="px-4 py-2.5 bg-white border border-[#e4e2dc] text-sm text-[#171921] focus:outline-none focus:border-[#b59876]"
              >
                <option value="position">Default Order</option>
                <option value="newest">Newest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-10">
            {PUB_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
                  pubCategory === cat
                    ? 'bg-[#171921] text-white font-medium'
                    : 'bg-white border border-[#e4e2dc] text-[#5a5d68] hover:text-[#171921]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {pageItems.length === 0 ? (
            <div className="bg-white border border-[#e4e2dc] p-14 text-center">
              <p className="font-serif text-2xl text-[#171921]">No matching papers found</p>
              <p className="text-sm text-[#5a5d68] mt-2">
                Adjust your search or category filter to view all archived publications.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pageItems.map((paper) => (
                <article
                  key={paper.id}
                  className="bg-white border border-[#e4e2dc] flex flex-col h-full"
                >
                  <Link
                    to={`/research/${paper.slug}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#171921]"
                  >
                    <SafeImage
                      src={paper.image}
                      alt={paper.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      fallbackTitle={paper.title}
                    />
                  </Link>
                  <div className="p-7 flex flex-col flex-grow">
                    <p className="text-xs text-[#8f7250] mb-2">
                      {paper.category} · <span className="tabular-nums">{paper.date}</span>
                    </p>
                    <Link
                      to={`/research/${paper.slug}`}
                      className="font-serif text-2xl font-semibold text-[#171921] leading-snug hover:text-[#8f7250] transition-colors line-clamp-2"
                    >
                      {paper.title}
                    </Link>
                    <p className="mt-3 text-sm text-[#5a5d68] leading-relaxed line-clamp-3 flex-grow">
                      {paper.excerpt}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#e4e2dc] flex items-center justify-between text-xs">
                      <span className="text-[#5a5d68] truncate pr-3">{paper.venue}</span>
                      <Link
                        to={`/research/${paper.slug}`}
                        className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#171921] hover:text-[#8f7250] shrink-0"
                      >
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </>
  );
};
