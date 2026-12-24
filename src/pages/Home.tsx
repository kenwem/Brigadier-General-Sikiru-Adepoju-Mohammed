import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useCMS } from '../store/cmsStore';
import { SafeImage } from '../components/SafeImage';

export const Home: React.FC = () => {
  const { state } = useCMS();
  const { settings, honours, publications } = state;

  const scrollToOverview = () => {
    const el = document.getElementById('executive-overview');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredHonours = honours.slice(0, 3);
  const featuredPapers = publications.filter((p) => p.status === 'Published').slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{settings.siteName} (PhD) — Official Portfolio</title>
        <meta name="description" content={settings.heroSubtitle} />
        <meta property="og:title" content={`${settings.siteName} (PhD)`} />
        <meta property="og:description" content={settings.heroSubtitle} />
      </Helmet>

      {/* FULL-BLEED HERO MATCHING EDITORIAL REFERENCE */}
      <section className="hero-canvas relative min-h-[100svh] w-full overflow-hidden flex items-end lg:items-center pt-24">
        {/* Soft vignette right/bottom to mirror deep studio falloff */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(85,87,98,0.12) 0%, rgba(28,30,38,0.18) 46%, rgba(15,17,24,0.88) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12141c] via-[#12141c]/45 to-transparent z-10"
        />

        {/* Signature Left Edge Bronze Side Tab */}
        <Link
          to="/contact"
          className="hidden sm:flex fixed left-0 top-1/2 -translate-y-1/2 z-40 w-9 lg:w-10 py-6 items-center justify-center bg-[#b59876] hover:bg-[#9f8260] text-white transition-colors duration-200 shadow-lg"
          aria-label="Contact Brigadier General Mohammed"
        >
          <span className="vertical-label text-[10px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap">
            Contact Me
          </span>
        </Link>

        {/* Main Hero Composition */}
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8 min-h-[calc(100svh-7.5rem)] pt-12 lg:pt-16">
          {/* Left Portrait — Official formal portrait seamlessly dissolved into obsidian backdrop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative self-end flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <div
              className="relative w-full max-w-[560px] lg:max-w-[680px] aspect-[3/2] -mb-1 lg:-mb-2"
              style={{
                maskImage:
                  'radial-gradient(ellipse 76% 84% at 50% 48%, rgba(0,0,0,1) 58%, rgba(0,0,0,0.68) 78%, rgba(0,0,0,0) 99%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 84% at 50% 48%, rgba(0,0,0,1) 58%, rgba(0,0,0,0.68) 78%, rgba(0,0,0,0) 99%)',
              }}
            >
              <SafeImage
                src={settings.heroPortraitUrl}
                alt="Brigadier General Sikiru Adepoju Mohammed (PhD)"
                className="w-full h-full object-contain object-bottom"
                fallbackTitle="Brigadier General S. A. Mohammed"
              />
            </div>
          </motion.div>

          {/* Right Typographic Statement — Centered vertically with the portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 self-end w-full lg:max-w-[680px] lg:aspect-[3/2] lg:-mb-2 pt-10 lg:pt-0 text-left lg:pl-4 flex flex-col justify-center"
          >
            <h1 className="font-serif font-medium text-white text-[clamp(2.3rem,3.95vw,3.95rem)] leading-[1.16] tracking-[-0.01em]">
              <span className="inline-flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <span>{settings.heroRoleLine1}</span>
                <span aria-hidden="true" className="text-[#c8a675] text-[0.52em] align-middle">
                  ◆
                </span>
                <span>{settings.heroRoleLine2}</span>
                <span aria-hidden="true" className="text-[#c8a675] text-[0.52em] align-middle">
                  ◆
                </span>
                <span>{settings.heroRoleLine3}</span>
              </span>
            </h1>

            <p className="mt-7 text-[15.5px] lg:text-[16.5px] leading-[1.72] text-white/82 max-w-[50ch]">
              {settings.heroSubtitle}
            </p>

            <div className="mt-8 sm:hidden">
              <Link
                to="/contact"
                className="inline-block text-[11px] font-medium uppercase tracking-[0.22em] text-[#e5c58e] pb-2 border-b border-[#b59876] whitespace-nowrap"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right Scroll Indicator */}
        <button
          type="button"
          onClick={scrollToOverview}
          className="hidden md:block absolute bottom-7 right-10 z-30 text-[10px] font-medium uppercase tracking-[0.24em] text-white/70 hover:text-white transition-colors"
        >
          Scroll Down
        </button>
      </section>

      {/* HERITAGE CREDENTIALS STRIP */}
      <section
        id="executive-overview"
        className="bg-[#f6f6f3] border-b border-[#e4e2dc]"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {[
            { k: 'Commission', v: '48th Regular Course', s: 'Nigerian Army · NAEME' },
            { k: 'Doctorate', v: 'PhD Engineering', s: 'University of Leeds, UK' },
            { k: 'Credentials', v: 'CEng · FIMechE', s: 'Engineering Council, UK' },
            { k: 'Appointment', v: 'Director of Logistics', s: 'National Defence College' },
          ].map((item) => (
            <div key={item.k} className="lg:border-r lg:last:border-r-0 border-[#e4e2dc] lg:pr-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8f7250] mb-2">
                {item.k}
              </p>
              <p className="font-serif text-2xl font-semibold text-[#171921] leading-tight">
                {item.v}
              </p>
              <p className="text-xs text-[#5a5d68] mt-1.5">{item.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXECUTIVE BIOGRAPHY SNAPSHOT */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:h-full w-full overflow-hidden bg-[#171921]">
              <SafeImage
                src={settings.biographyPortraitUrl}
                alt="Brigadier General Sikiru Adepoju Mohammed engaging senior naval officers"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Executive Monograph"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-4">
              Profile &amp; Distinction
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#171921] max-w-2xl">
              Where strategic military command meets world-class mechanical engineering.
            </h2>
            <p className="mt-7 text-[15px] leading-[1.8] text-[#494c57] max-w-2xl">
              Hailing from Akodo in Ibeju-Lekki Local Government Area of Lagos State, Brigadier
              General Sikiru Adepoju Mohammed belongs to the Nigerian Army Corps of Electrical and
              Mechanical Engineers (NAEME). His career spans overseas armoured vehicle production
              oversight in Ukraine, research leadership at the Defence Industries Corporation of
              Nigeria (DICON), strategic faculty instruction at the Army and Naval War Colleges,
              and executive logistics leadership at the National Defence College Nigeria.
            </p>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#494c57] max-w-2xl">
              At the University of Leeds, his doctoral research into pitting corrosion in low-carbon
              steel was honoured as the best in the Faculty of Engineering and second-best across
              the entire university in 2017, culminating in the 2022 Study UK Alumni Award for
              Science and Sustainability.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                to="/biography"
                className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171921] pb-2 border-b border-[#171921] hover:text-[#8f7250] hover:border-[#8f7250] transition-colors"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/military-career"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#5a5d68] hover:text-[#171921] transition-colors"
              >
                <span>Military Career Progression</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PILLARS OF DISTINCTION */}
      <section className="bg-[#f6f6f3] py-24 lg:py-28 border-t border-[#e4e2dc]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
              Three Pillars of Service
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium text-[#171921] leading-tight">
              A rare intersection of command, research, and education.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                index: '01.',
                title: 'Military Leadership & Logistics',
                text: 'Senior service across NAEME, international plant representation during BTR-3U armoured personnel carrier manufacture in Ukraine, faculty roles at AWCN and NWCN, HDMC-18 distinction, and Director of Logistics at NDC Nigeria.',
                image: '/assets/aistudio/Briga_Val_a94680b1.jpeg',
                to: '/military-career',
                cta: 'Explore Career',
              },
              {
                index: '02.',
                title: 'Defence R&D & Engineering',
                text: 'Former Director of the Research and Development Centre at DICON facilitating engagements with Egypt, Turkey, and Israel alongside deep specialisation in corrosion science, materials integrity, and mechanical engineering.',
                image: settings.labImageUrl,
                to: '/education',
                cta: 'View Research',
              },
              {
                index: '03.',
                title: 'Honours, Awards & Recognition',
                text: 'Engineering Faculty Researcher of the Year (Leeds), overall 2nd-best postgraduate researcher, dual Chief of Army Staff commendations, and 2022 Study UK Alumni Award winner.',
                image: settings.awardsImageUrl,
                contain: true,
                to: '/honours-and-awards',
                cta: 'See Honours',
              },
            ].map((pillar) => (
              <article key={pillar.title} className="bg-white flex flex-col border border-[#e4e2dc]">
                <div
                  className={`aspect-[4/3] overflow-hidden ${
                    'contain' in pillar && pillar.contain ? 'bg-[#1a1829]' : 'bg-[#171921]'
                  }`}
                >
                  <SafeImage
                    src={pillar.image}
                    alt={pillar.title}
                    className={`w-full h-full hover:scale-[1.03] transition-transform duration-500 ${
                      'contain' in pillar && pillar.contain
                        ? 'object-contain'
                        : 'object-cover object-top'
                    }`}
                    fallbackTitle={pillar.title}
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <p className="text-xs font-mono text-[#8f7250] mb-2 tabular-nums">
                    {pillar.index}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171921] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#5a5d68] flex-grow">
                    {pillar.text}
                  </p>
                  <Link
                    to={pillar.to}
                    className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171921] hover:text-[#8f7250] transition-colors"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HONOURS & SELECTED MONOGRAPHS (DARK BAND) */}
      <section className="bg-[#161820] text-white py-24 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#c8ad8c] mb-3">
                Distinctions &amp; Recognition
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-tight">
                Selected Honours &amp; Awards
              </h2>
            </div>
            <Link
              to="/honours-and-awards"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d7c3aa] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>View All Honours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredHonours.map((honour) => (
              <div
                key={honour.id}
                className="border border-white/10 bg-[#1c1f29] p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#c8ad8c] tabular-nums mb-4">
                    {honour.year} · {honour.type}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-white leading-snug">
                    {honour.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    {honour.description}
                  </p>
                </div>
                <p className="mt-6 pt-5 border-t border-white/10 text-xs text-white/55">
                  {honour.conferringBody}
                </p>
              </div>
            ))}
          </div>

          {/* Selected Publications preview */}
          <div className="mt-20 pt-14 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#c8ad8c] mb-3">
                Published Research
              </p>
              <h3 className="font-serif text-3xl font-medium text-white leading-tight">
                Keynotes &amp; Technical Monographs
              </h3>
              <p className="mt-4 text-sm text-white/65 leading-relaxed">
                Explore doctoral findings in sweet-environment pitting corrosion and the August
                2025 keynote on emerging technologies and sustainable STEM practices.
              </p>
              <Link
                to="/education"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d7c3aa] hover:text-white transition-colors"
              >
                <span>Open Research Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-8 divide-y divide-white/10">
              {featuredPapers.map((paper) => (
                <article key={paper.id} className="py-6 first:pt-0">
                  <p className="text-xs text-white/55 mb-2">
                    {paper.category} · <span className="tabular-nums">{paper.date}</span>
                  </p>
                  <Link
                    to={`/research/${paper.slug}`}
                    className="font-serif text-2xl text-white hover:text-[#d7c3aa] transition-colors leading-snug block"
                  >
                    {paper.title}
                  </Link>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed max-w-2xl">
                    {paper.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CORRESPONDENCE BAND */}
      <section className="bg-white py-24">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-4">
            Engagements &amp; Inquiries
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#171921] leading-tight">
            Official correspondence, keynote invitations, and academic collaboration.
          </h2>
          <p className="mt-5 text-[15px] text-[#5a5d68] leading-relaxed max-w-xl mx-auto">
            For institutional engagements, engineering advisory inquiries, STEM symposia, or
            verified press enquiries, please reach out through the official contact office.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-[#171921] text-white text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#b59876] transition-colors"
            >
              Send an Inquiry
            </Link>
            <Link
              to="/gallery"
              className="px-8 py-3.5 border border-[#171921] text-[#171921] text-xs font-medium uppercase tracking-[0.18em] hover:border-[#b59876] hover:text-[#8f7250] transition-colors"
            >
              Browse Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
