import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { MonogramCrest } from './MonogramCrest';
import { useCMS } from '../store/cmsStore';
import { OFFICIAL_WHATSAPP_NUMBER } from '../constants/siteConfig';
import { buildWhatsAppUrl } from './FloatingWhatsApp';

export const Footer: React.FC = () => {
  const { state } = useCMS();
  const { settings } = state;
  const whatsappNumber = settings.whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;

  return (
    <footer className="bg-[#14161e] text-white/75 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Identity */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <MonogramCrest variant="light" layout="inline" />
            </Link>
            <p className="text-sm leading-relaxed text-white/65 max-w-xs">
              Senior Nigerian Army officer, chartered mechanical engineer, academic, and researcher
              bridging military leadership, defence technology, and sustainable STEM education.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#c8ad8c] mb-5">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Biography', to: '/biography' },
                { label: 'Military Career', to: '/military-career' },
                { label: 'Education & Research', to: '/education' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Honours & Awards', to: '/honours-and-awards' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#b59876]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Distinctions */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#c8ad8c] mb-5">
              Core Domains
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Military Engineering (NAEME)</li>
              <li>Defence R&amp;D &amp; Logistics</li>
              <li>Corrosion &amp; Materials Science</li>
              <li>Additive Manufacturing &amp; Robotics</li>
              <li>Strategic Military Education</li>
              <li>STEM Mentorship &amp; Keynotes</li>
            </ul>
          </div>

          {/* Column 4: Official Correspondence */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#c8ad8c] mb-5">
              Correspondence
            </h3>
            <div className="space-y-4 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#b59876] shrink-0 mt-0.5" />
                <span>{settings.primaryLocation}</span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#b59876] shrink-0 mt-0.5" />
                <span>{settings.hometownLocation}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#b59876] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.officialEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.officialEmail}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#b59876] shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppUrl(whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {whatsappNumber}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Bar with discreet Admin portal access & Sitemap */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {settings.copyrightText}. All rights reserved.{' '}
            <Link to="/admin" className="text-white/40 hover:text-[#c8ad8c] transition-colors">
              Archive
            </Link>
          </p>
          <div className="flex items-center gap-6">
            <span>CEng · FIMechE · PhD (Leeds)</span>
            <Link to="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
