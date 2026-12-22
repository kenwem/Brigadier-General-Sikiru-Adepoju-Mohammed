import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { useCMS } from '../store/cmsStore';

const PUBLIC_ROUTES = [
  { path: '/', label: 'Home', desc: 'Signature editorial landing hero, pillars of service, honours preview.' },
  { path: '/biography', label: 'Biography', desc: 'Quick facts, personal origins, community impact, and verified references.' },
  { path: '/military-career', label: 'Military Career', desc: 'Chronological appointments, Ukraine mission, DICON R&D, and NDC logistics.' },
  { path: '/education', label: 'Education & Research', desc: 'Degrees, chartered credentials, teaching roles, and searchable research papers.' },
  { path: '/gallery', label: 'Gallery', desc: 'Curated editorial plates with category filters and fullscreen lightbox.' },
  { path: '/honours-and-awards', label: 'Honours & Awards', desc: 'Academic awards, military commendations, fellowships, and citations.' },
  { path: '/contact', label: 'Contact', desc: 'Official correspondence and keynote invitation dispatch form.' },
  { path: '/sitemap', label: 'Sitemap', desc: 'Complete structural index of public and management routes.' },
];

const ADMIN_ROUTES = [
  { path: '/admin', label: 'Dashboard', desc: 'Executive overview metrics and live Recent Activity feed.' },
  { path: '/admin/career', label: 'Career Milestones', desc: 'Manage chronological appointments and highlights.' },
  { path: '/admin/education', label: 'Education & Credentials', desc: 'Manage degrees and professional qualifications.' },
  { path: '/admin/publications', label: 'Research & Keynotes', desc: 'Full-screen markdown editor with auto-slugify and SEO metadata.' },
  { path: '/admin/gallery', label: 'Gallery Archive', desc: 'Manage editorial plates, captions, and ordering.' },
  { path: '/admin/honours', label: 'Honours & Awards', desc: 'Manage awards, commendations, and fellowships.' },
  { path: '/admin/endorsements', label: 'Citations', desc: 'Manage public recognition quotes and press excerpts.' },
  { path: '/admin/messages', label: 'Correspondence', desc: 'Review and respond to submitted inquiries.' },
  { path: '/admin/comments', label: 'Comment Moderation', desc: 'Approve or remove reader remarks on research articles.' },
  { path: '/admin/settings', label: 'Site Settings', desc: 'Update hero headline, imagery, quick facts, and contact metadata.' },
];

export const Sitemap: React.FC = () => {
  const { state } = useCMS();

  return (
    <>
      <Helmet>
        <title>Sitemap | {state.settings.siteName}</title>
      </Helmet>

      <PageBanner
        kicker="Architecture"
        title="Site Directory"
        subtitle="Complete overview of the public portfolio sections and the content management workspace."
      />

      <section className="py-20 bg-[#f6f6f3]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white border border-[#e4e2dc] p-8 sm:p-10">
            <h2 className="font-serif text-3xl font-medium text-[#171921] mb-8 pb-4 border-b border-[#e4e2dc]">
              Public Website
            </h2>
            <ul className="divide-y divide-[#e4e2dc]">
              {PUBLIC_ROUTES.map((route) => (
                <li key={route.path} className="py-4">
                  <Link
                    to={route.path}
                    className="group flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#171921] group-hover:text-[#8f7250] transition-colors">
                        {route.label}
                      </p>
                      <p className="text-xs text-[#5a5d68] mt-1">{route.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#b59876] shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#161820] text-white border border-white/10 p-8 sm:p-10">
            <h2 className="font-serif text-3xl font-medium text-white mb-8 pb-4 border-b border-white/10">
              Management Portal
            </h2>
            <ul className="divide-y divide-white/10">
              {ADMIN_ROUTES.map((route) => (
                <li key={route.path} className="py-4">
                  <Link
                    to={route.path}
                    className="group flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-[#d7c3aa] transition-colors">
                        {route.label}
                      </p>
                      <p className="text-xs text-white/60 mt-1">{route.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#c8ad8c] shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};
