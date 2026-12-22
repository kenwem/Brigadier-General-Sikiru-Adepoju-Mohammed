import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useCMS } from '../store/cmsStore';
import { DEFAULT_REFERENCES } from '../data/defaultData';
import type { QuickFactIcon } from '../types';

const FACT_ICONS: Record<QuickFactIcon, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
  Award: <Award className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
  Compass: <Compass className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
  BookOpen: <BookOpen className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
  Building2: <Building2 className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />,
};

export const Biography: React.FC = () => {
  const { state } = useCMS();
  const { settings, endorsements } = state;

  return (
    <>
      <Helmet>
        <title>Biography | {settings.siteName}</title>
        <meta
          name="description"
          content="Detailed biography of Brigadier General Sikiru Adepoju Mohammed (PhD), NAEME, Lagos origin, academic distinction, and community commitment."
        />
      </Helmet>

      <PageBanner
        kicker="Biography"
        title="Military Leader, Engineer & Scholar"
        subtitle="A documented portrait spanning senior Nigerian Army leadership, defence-industrial research, international engineering honours, and community STEM mentorship."
        imageUrl={settings.ndaCampusUrl || settings.commandBannerUrl}
      />

      {/* Main 12-column editorial monograph */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Portrait + Quick Facts */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="overflow-hidden bg-[#000000] relative border border-[#e4e2dc]">
              <div className="aspect-[3/2] bg-[#000000]">
                <SafeImage
                  src={settings.heroPortraitUrl}
                  alt="Brigadier General Sikiru Adepoju Mohammed (PhD)"
                  className="w-full h-full object-contain object-bottom"
                  fallbackTitle={settings.shortName}
                />
              </div>
              <div className="bg-[#161820] px-7 py-5 text-white">
                <p className="font-serif text-2xl font-medium">{settings.shortName}</p>
                <p className="text-xs tracking-[0.12em] uppercase text-[#d7c3aa] mt-1">
                  {settings.rankTitle}
                </p>
              </div>
            </div>

            <div className="bg-[#f6f6f3] border border-[#e4e2dc] p-8">
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#8f7250] mb-6">
                Quick Facts
              </h2>
              <dl className="space-y-5">
                {settings.aboutFacts.map((fact) => (
                  <div key={fact.id} className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0">{FACT_ICONS[fact.icon]}</div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.12em] text-[#5a5d68] font-medium">
                        {fact.title}
                      </dt>
                      <dd className="text-sm text-[#171921] mt-0.5 leading-relaxed">
                        {fact.desc}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* Right Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-3">
                Overview
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#171921] leading-tight">
                Bridging Military Service &amp; Engineering Excellence
              </h2>
            </div>

            <div className="space-y-5 text-[15.5px] leading-[1.82] text-[#3d404b]">
              <p>
                Brigadier General Sikiru Adepoju Mohammed (PhD) is a senior officer of the Nigerian
                Army Corps of Electrical and Mechanical Engineers (NAEME), a Chartered Engineer
                registered with the Engineering Council (UK), and an elected Fellow of the
                Institution of Mechanical Engineers (FIMechE). Across decades of institutional
                service, his profile has come to exemplify how rigorous engineering scholarship can
                strengthen national defence capability.
              </p>
              <p>
                Born of Lagos State heritage, he hails from <strong>Akodo</strong> in{' '}
                <strong>Ibeju-Lekki Local Government Area</strong>. He entered the Nigerian Army
                officer corps through the <strong>48th Regular Course</strong> of the Nigerian
                Defence Academy, where he earned his Bachelor of Engineering degree in Mechanical
                Engineering before pursuing advanced qualifications across Nigeria, India, and the
                United Kingdom.
              </p>
            </div>

            <div className="bg-[#f6f6f3] border border-[#e4e2dc] p-8 my-8">
              <p className="font-serif italic text-2xl leading-relaxed text-[#171921]">
                “His profile demonstrates that he is not solely a military administrator; he unites
                strategic command experience with internationally recognised doctoral engineering
                research and dedicated STEM mentorship.”
              </p>
            </div>

            <div className="space-y-5">
              <h3 className="font-serif text-3xl font-medium text-[#171921]">
                Three Defining Dimensions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                {[
                  {
                    index: '01.',
                    title: 'Military Leadership',
                    desc: 'Technical, staff, instructional, and logistics appointments across Ukraine, DICON, AWCN, NWCN, and NDC Nigeria.',
                  },
                  {
                    index: '02.',
                    title: 'Engineering & R&D',
                    desc: 'PhD-qualified mechanical engineer specialising in pitting corrosion, materials science, additive manufacturing, and robotics.',
                  },
                  {
                    index: '03.',
                    title: 'Education & Mentorship',
                    desc: 'Adjunct Senior Lecturer at NDA, pro-bono lecturer at UNICAL, and mentor through the Emerging Technologies Research Hub.',
                  },
                ].map((dim) => (
                  <div key={dim.title} className="border-t border-[#e4e2dc] pt-4">
                    <p className="font-mono text-xs text-[#8f7250] mb-1.5 tabular-nums">
                      {dim.index}
                    </p>
                    <h4 className="font-semibold text-sm text-[#171921] mb-2">{dim.title}</h4>
                    <p className="text-xs leading-relaxed text-[#5a5d68]">{dim.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="font-serif text-3xl font-medium text-[#171921]">
                Origin &amp; Community Commitment
              </h3>
              <p className="text-[15.5px] leading-[1.82] text-[#3d404b]">
                Beyond military and university corridors, Brigadier General Mohammed has maintained
                a documented commitment to educational development in his hometown of Akodo. In
                2017, <em>The Guardian</em> reported that following his recognition as Engineering
                Faculty Researcher of the Year at the University of Leeds, he intended to commit his
                award cash prize toward providing teaching aids for{' '}
                <strong>Community Senior High School, Akodo</strong>.
              </p>
              <p className="text-xs text-[#5a5d68] italic">
                Note on public records: Private family details (including spouse, children, and
                parents) are omitted from this profile to honour privacy and rely solely on
                verified institutional and published records.
              </p>
            </div>

            {/* Public References */}
            <div className="pt-8 border-t border-[#e4e2dc]">
              <h3 className="font-serif text-2xl font-medium text-[#171921] mb-5">
                Documented Institutional &amp; Press Sources
              </h3>
              <div className="divide-y divide-[#e4e2dc]">
                {DEFAULT_REFERENCES.map((ref) => (
                  <div key={ref.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#171921]">{ref.title}</p>
                      <p className="text-xs text-[#5a5d68] mt-1">{ref.summary}</p>
                    </div>
                    <span className="text-xs text-[#8f7250] whitespace-nowrap shrink-0">
                      {ref.publisher}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-6">
              <Link
                to="/military-career"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#171921] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#b59876] transition-colors"
              >
                <span>View Military Career</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/education"
                className="inline-flex items-center gap-2 px-7 py-3 border border-[#171921] text-[#171921] text-xs uppercase tracking-[0.16em] hover:border-[#b59876] hover:text-[#8f7250] transition-colors"
              >
                <span>Education &amp; Research</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Citations / Endorsements Band (mirrors spec's dark About bottom section) */}
      <section className="bg-[#161820] text-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#c8ad8c] mb-3">
            Public Recognition
          </p>
          <h2 className="font-serif text-4xl font-medium mb-12">Citations &amp; Reflections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {endorsements.slice(0, 3).map((item) => (
              <blockquote key={item.id} className="bg-[#1d202b] border border-white/10 p-8 flex flex-col justify-between">
                <p className="font-serif italic text-lg leading-relaxed text-white/90">
                  “{item.text}”
                </p>
                <footer className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-sm font-medium text-white">{item.author}</p>
                  <p className="text-xs text-white/55 mt-1">
                    {item.role} · {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
