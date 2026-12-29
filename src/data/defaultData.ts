import { ASSET_PATHS } from '../constants/siteConfig';
import type {
  CareerMilestone,
  CommentRecord,
  ContactMessage,
  EducationCredential,
  EndorsementItem,
  GalleryItem,
  HonourAward,
  ReferenceSource,
  ResearchPublication,
  SiteSettings,
} from '../types';

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Brigadier General Sikiru Adepoju Mohammed',
  shortName: 'Sikiru Adepoju Mohammed',
  rankTitle: 'Brigadier General · PhD · CEng · FIMechE',
  heroRoleLine1: 'Military Leader',
  heroRoleLine2: 'Engineer',
  heroRoleLine3: 'Scholar',
  heroSubtitle:
    'Brigadier General Sikiru Adepoju Mohammed (PhD) is a senior Nigerian Army officer, chartered mechanical engineer, and internationally recognised researcher advancing defence technology and STEM education.',
  heroPortraitUrl: ASSET_PATHS.heroPortrait,
  biographyPortraitUrl: ASSET_PATHS.hdmcDiplomacy,
  commandBannerUrl: ASSET_PATHS.commandBanner,
  ndaCampusUrl: ASSET_PATHS.ndaCampus,
  naemeArmourUrl: ASSET_PATHS.naemeArmour,
  labImageUrl: ASSET_PATHS.leedsFormulaCar,
  keynoteHallUrl: ASSET_PATHS.keynoteHall,
  awardsImageUrl: ASSET_PATHS.studyUkAward,
  copyrightText: 'Brigadier General Sikiru Adepoju Mohammed (PhD)',
  officialEmail: 'ibejulekki@samohammed.ng',
  whatsappNumber: '+2348036405150',
  primaryLocation: 'National Defence College Nigeria, Abuja',
  hometownLocation: 'Akodo, Ibeju-Lekki LGA, Lagos State',
  corpsName: 'Nigerian Army Corps of Electrical and Mechanical Engineers (NAEME)',
  regularCourse: '48th Regular Course, Nigerian Defence Academy',
  aboutFacts: [
    {
      id: 'fact-1',
      icon: 'ShieldCheck',
      title: 'Commission & Corps',
      desc: '48th Regular Course · Nigerian Army Corps of Electrical and Mechanical Engineers (NAEME)',
    },
    {
      id: 'fact-2',
      icon: 'Building2',
      title: 'Current Appointment',
      desc: 'Director of Logistics, National Defence College Nigeria, Abuja',
    },
    {
      id: 'fact-3',
      icon: 'GraduationCap',
      title: 'Doctoral Distinction',
      desc: 'PhD in Mechanical Engineering, University of Leeds, United Kingdom',
    },
    {
      id: 'fact-4',
      icon: 'Award',
      title: 'Chartered Status',
      desc: 'CEng (Engineering Council, UK) · Fellow, Institution of Mechanical Engineers (FIMechE)',
    },
    {
      id: 'fact-5',
      icon: 'Compass',
      title: 'Origin & Community',
      desc: 'Akodo, Ibeju-Lekki Local Government Area, Lagos State, Nigeria',
    },
    {
      id: 'fact-6',
      icon: 'BookOpen',
      title: 'Research Focus',
      desc: 'Corrosion Engineering, Additive Manufacturing, Defence R&D & Emerging Technologies',
    },
  ],
};

export const DEFAULT_CAREER: CareerMilestone[] = [
  {
    id: 'career-1',
    period: '48th Regular Course',
    title: 'Entry into the Nigerian Army Officer Corps',
    institution: 'Nigerian Defence Academy (NDA)',
    location: 'Kaduna, Nigeria',
    category: 'Military Education',
    summary:
      'Admitted as an officer cadet in the 48th Regular Course of the Nigerian Defence Academy, combining foundational military command training with an undergraduate degree in Mechanical Engineering.',
    highlights: [
      'Graduated with a Bachelor of Engineering in Mechanical Engineering.',
      'Commissioned into the Nigerian Army Corps of Electrical and Mechanical Engineers (NAEME).',
      'Established early technical grounding in military equipment maintenance and engineering management.',
    ],
    position: 1,
  },
  {
    id: 'career-2',
    period: '2006 – 2007',
    title: 'Nigerian Army Plant Representative',
    institution: 'Armoured Vehicle Production Mission',
    location: 'Ukraine',
    category: 'International Assignment',
    summary:
      'Served overseas as the Nigerian Army Plant Representative in Ukraine during the production and technical oversight of BTR-3U armoured personnel carriers.',
    highlights: [
      'Represented Nigerian Army technical standards throughout manufacturing stages.',
      'Strengthened hands-on expertise in armoured vehicle engineering and quality assurance.',
      'Bridged bilateral technical liaison between Nigerian defence users and foreign manufacturers.',
    ],
    position: 2,
  },
  {
    id: 'career-3',
    period: '2017',
    title: 'Doctoral Scholar & Senior Officer (Lt. Col.)',
    institution: 'University of Leeds',
    location: 'Leeds, United Kingdom',
    category: 'Military Education',
    summary:
      'Publicly identified as a Lieutenant Colonel during his doctoral programme in Mechanical Engineering, earning top faculty-wide recognition for pioneering research into steel pitting corrosion.',
    highlights: [
      'Named Engineering Faculty Researcher of the Year at the University of Leeds.',
      'Ranked overall second-best postgraduate researcher across the university.',
      'Committed his research award cash prize toward teaching aids for Community Senior High School, Akodo.',
    ],
    position: 3,
  },
  {
    id: 'career-4',
    period: 'Subsequent Service',
    title: 'Director, Research and Development Centre',
    institution: 'Defence Industries Corporation of Nigeria (DICON)',
    location: 'Kaduna, Nigeria',
    category: 'Defence R&D',
    summary:
      'Led the Research and Development Centre at Nigeria’s premier defence manufacturing institution, established in 1964 to advance indigenous engineering capacity and reduce foreign equipment reliance.',
    highlights: [
      'Facilitated strategic international engagements with Egypt, Turkey, and Israel.',
      'Supported institutional efforts toward defence-industrial research and indigenous technical innovation.',
      'Applied doctoral materials science expertise to defence asset reliability and modernisation priorities.',
    ],
    position: 4,
  },
  {
    id: 'career-5',
    period: 'Subsequent Service',
    title: 'Directing Staff',
    institution: 'Army War College Nigeria (AWCN)',
    location: 'Abuja, Nigeria',
    category: 'Military Education',
    summary:
      'Served on the faculty as Directing Staff, mentoring operational-level senior officers in strategic analysis, logistics planning, and modern warfare doctrine.',
    highlights: [
      'Conferred as a Daggered Fellow of the Army War College Nigeria.',
      'Contributed operational and technical engineering perspectives to strategic curriculum delivery.',
      'Mentored rising commanders across multi-service study modules.',
    ],
    position: 5,
  },
  {
    id: 'career-6',
    period: 'Subsequent Service',
    title: 'Faculty Secondment',
    institution: 'Naval War College Nigeria (NWCN)',
    location: 'Calabar, Cross River State',
    category: 'Military Education',
    summary:
      'Completed an inter-service secondment to the Naval War College Nigeria, reinforcing joint-service strategic education and academic outreach in the region.',
    highlights: [
      'Broadened joint operational and maritime-land logistics understanding across the Armed Forces.',
      'Contributed pro-bono lecturing and academic mentorship at the University of Calabar.',
      'Deepened institutional collaboration with higher education bodies in Cross River State.',
    ],
    position: 6,
  },
  {
    id: 'career-7',
    period: 'August 2025 – Present',
    title: 'Brigadier General & Director of Logistics',
    institution: 'National Defence College Nigeria (NDC)',
    location: 'Abuja, Nigeria',
    category: 'Command & Logistics',
    summary:
      'Publicly identified as Brigadier General by August 2025 and listed on the College’s official website as Director of Logistics (DOL) as of December 2026, supporting Nigeria’s apex strategic military training institution.',
    highlights: [
      'Oversees logistics planning, institutional resource coordination, and facilities support frameworks.',
      'Sustains operational administration for senior Nigerian and international course participants.',
      'Delivered the August 2025 keynote at the University of Cross River State International Conference on Engineering, Science and Technology.',
    ],
    position: 7,
  },
];

export const DEFAULT_EDUCATION: EducationCredential[] = [
  {
    id: 'edu-1',
    qualification: 'PhD',
    field: 'Mechanical Engineering',
    institution: 'University of Leeds',
    country: 'United Kingdom',
    category: 'Academic Degree',
    yearLabel: '2017',
    details:
      'Thesis: "Investigating Pitting Corrosion in Low Carbon Steel in Sweet Environment." Recognised as Engineering Faculty Researcher of the Year and overall second-best postgraduate researcher.',
    position: 1,
  },
  {
    id: 'edu-2',
    qualification: 'Master of Management Studies',
    field: 'Defence & Institutional Management',
    institution: 'Osmania University',
    country: 'India',
    category: 'Academic Degree',
    yearLabel: 'Postgraduate',
    details:
      'Executive postgraduate management qualification equipping strategic leadership in logistics coordination, defence-industrial administration, and institutional governance.',
    position: 2,
  },
  {
    id: 'edu-3',
    qualification: 'M.A.',
    field: 'International Affairs and Strategic Studies',
    institution: 'Nigerian Defence Academy',
    country: 'Nigeria',
    category: 'Academic Degree',
    yearLabel: 'Postgraduate',
    details:
      'Advanced postgraduate study linking defence policy, geopolitical analysis, and national security strategy with military engineering execution.',
    position: 3,
  },
  {
    id: 'edu-4',
    qualification: 'B.Eng.',
    field: 'Mechanical Engineering',
    institution: 'Nigerian Defence Academy',
    country: 'Nigeria',
    category: 'Academic Degree',
    yearLabel: '48th Regular Course',
    details:
      'Foundational engineering degree earned alongside cadet military commissioning training, forming the technical cornerstone of service in NAEME.',
    position: 4,
  },
  {
    id: 'prof-1',
    qualification: 'Chartered Engineer (CEng)',
    field: 'Professional Registration',
    institution: 'Engineering Council',
    country: 'United Kingdom',
    category: 'Professional Qualification',
    yearLabel: 'Registered',
    details:
      'International benchmark of engineering competence, technical leadership, ethical responsibility, and commitment to continuous professional development.',
    position: 5,
  },
  {
    id: 'prof-2',
    qualification: 'FIMechE',
    field: 'Fellow of the Institution of Mechanical Engineers',
    institution: 'Institution of Mechanical Engineers (IMechE)',
    country: 'United Kingdom',
    category: 'Professional Qualification',
    yearLabel: 'Fellow',
    details:
      'Highest elected grade of membership recognising distinguished contribution to mechanical engineering practice, research, and institutional advancement.',
    position: 6,
  },
  {
    id: 'prof-3',
    qualification: 'Daggered Fellow (fwc / awc†)',
    field: 'Strategic Military Fellowship',
    institution: 'Army War College Nigeria',
    country: 'Nigeria',
    category: 'Professional Qualification',
    yearLabel: 'Fellow',
    details:
      'Awarded for exemplary faculty service as Directing Staff contributing to operational-level strategic education within the Nigerian Army.',
    position: 7,
  },
];

export const DEFAULT_PUBLICATIONS: ResearchPublication[] = [
  {
    id: 'pub-1',
    slug: 'investigating-pitting-corrosion-low-carbon-steel-sweet-environment',
    title: 'Investigating Pitting Corrosion in Low Carbon Steel in Sweet Environment',
    category: 'Corrosion Engineering',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '14/07/2017',
    year: '2017',
    venue: 'University of Leeds · Doctoral Thesis',
    excerpt:
      'Doctoral investigation examining how localised pitting corrosion initiates and propagates in low-carbon steel within carbon-dioxide-rich sweet environments, informing reliability across military, energy, and aviation infrastructure.',
    image: ASSET_PATHS.leedsGraduationStage,
    status: 'Published',
    featured: true,
    metaTitle: 'Doctoral Thesis on Pitting Corrosion | Brig. Gen. S. A. Mohammed',
    metaDescription:
      'Research on pitting corrosion in low-carbon steel in sweet environments conducted at the University of Leeds.',
    content: `## Research Overview

Pitting corrosion remains one of the most insidious and costly forms of material degradation across industrial and defence assets. Conducted at the **University of Leeds, United Kingdom**, this doctoral research focused on understanding the nucleation, growth kinetics, and predictive characterisation of localised corrosion pits in low-carbon steel exposed to sweet (CO₂-dominated) operating environments.

> "Understanding how material degradation begins at the microscopic level enables engineers to safeguard critical national assets long before structural failure occurs."

## Strategic & Industrial Relevance

The findings of this research extend directly beyond laboratory metallurgy into operational asset management:

- **Military Equipment & Asset Integrity:** Prolonging service life and structural readiness of armoured vehicles, field engineering systems, and transport fleets exposed to harsh operating conditions.
- **Oil and Gas Infrastructure:** Improving inspection planning and corrosion mitigation for carbon-steel pipelines and processing vessels in sweet production fields.
- **Aviation & Industrial Systems:** Supporting preventive maintenance frameworks built on empirical degradation science rather than reactive replacement.
- **Safety and Reliability Engineering:** Enhancing predictive risk evaluation for load-bearing steel components across harsh climatic zones.

## Academic Recognition

In 2017, this doctoral programme earned dual institutional distinction at the University of Leeds:

1. **Engineering Faculty Researcher of the Year** — recognising the research as the standout doctoral project across the Faculty of Engineering.
2. **Overall Second-Best Postgraduate Researcher** — honouring interdisciplinary impact and scholarly rigour across the entire university.

The work also contributed to subsequent international recognition under the **2022 Study UK Alumni Award for Science and Sustainability**.`,
    position: 1,
  },
  {
    id: 'pub-2',
    slug: 'emerging-technologies-digital-economy-sustainable-stem-practices',
    title: 'Emerging Technologies, the Digital Economy and Sustainable STEM Practices',
    category: 'Keynote & STEM',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '18/08/2025',
    year: '2025',
    venue: 'University of Cross River State · International Conference Keynote',
    excerpt:
      'Keynote address delivered in August 2025 advocating stronger university–industry partnerships, applied research funding, and hands-on mentorship across robotics, additive manufacturing, and sustainable engineering.',
    image: ASSET_PATHS.keynoteHall,
    status: 'Published',
    featured: true,
    metaTitle: '2025 Keynote Address on Sustainable STEM | Brig. Gen. S. A. Mohammed',
    metaDescription:
      'Keynote presentation at the International Conference on Engineering, Science and Technology at the University of Cross River State.',
    content: `## Keynote Context

In August 2025, Brigadier General Sikiru Adepoju Mohammed delivered a keynote address at the **International Conference on Engineering, Science and Technology** hosted by the **University of Cross River State**. The address examined how emerging technologies can catalyse a resilient digital economy through sustainable STEM education.

## Core Themes Addressed

### 1. Bridging Academia and Industry
A central argument of the presentation called for structured, durable collaboration between Nigerian universities and industrial enterprises. Rather than treating research as purely theoretical output, businesses were urged to co-fund applied investigations that solve real engineering and manufacturing bottlenecks.

### 2. Emerging Technologies Research Hub
The conference also highlighted practical student-led innovations developed under Brigadier General Mohammed's mentorship through the **Emerging Technologies Research Hub**, demonstrating how guided experimentation prepares young engineers for global competitiveness.

### 3. Sustainable Engineering Practices
Emphasis was placed on aligning innovation in **additive manufacturing, robotics, and digital prototyping** with sustainability principles—ensuring local capacity building remains environmentally responsible and economically durable.

## Mentorship Mandate

Across adjunct teaching at the Nigerian Defence Academy and pro-bono lecturing at the University of Calabar, Brigadier General Mohammed continues to champion accessible engineering education and evidence-driven technical mentorship.`,
    position: 2,
  },
  {
    id: 'pub-3',
    slug: 'indigenous-defence-research-and-industrial-capacity',
    title: 'Indigenous Defence Research & Industrial Capacity Building',
    category: 'Defence Technology',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '12/11/2021',
    year: '2021',
    venue: 'Defence Engineering Brief · DICON R&D Perspective',
    excerpt:
      'Analytical perspective on strengthening indigenous engineering research, international technical partnerships, and sustainable maintenance ecosystems within Nigeria’s defence-industrial base.',
    image: ASSET_PATHS.commandBanner,
    status: 'Published',
    featured: false,
    content: `## Historical Context

Since its establishment in 1964, the **Defence Industries Corporation of Nigeria (DICON)** has carried the strategic mandate of supporting the Armed Forces and security agencies through local manufacturing, engineering services, and research and development.

## Strategic Imperatives for Defence R&D

Historically, substantial dependence on foreign defence suppliers introduces vulnerability in lifecycle sustainment, spare-parts availability, and technology adaptation. Focused research and development addresses four interconnected priorities:

| Priority Area | Institutional Objective |
| :--- | :--- |
| **Local Engineering Capacity** | Training military and civilian engineers in precision design, testing, and materials analysis |
| **Reduced Import Dependence** | Supporting progressive localisation of components, tooling, and maintenance solutions |
| **International Partnerships** | Facilitating constructive technical exchanges with partner nations including Egypt, Turkey, and Israel |
| **Innovation Culture** | Connecting academic breakthroughs in metallurgy and additive manufacturing with practical defence needs |

## Role of Engineering Leadership

Where technical rigor intersects with strategic military education, defence institutions are better equipped to specify realistic requirements, evaluate foreign manufacturing standards—as demonstrated in overseas plant oversight—and steward long-term national capability.`,
    position: 3,
  },
  {
    id: 'pub-4',
    slug: 'additive-manufacturing-and-rapid-prototyping-for-asset-sustainment',
    title: 'Additive Manufacturing & Robotics in Modern Engineering Systems',
    category: 'Additive Manufacturing',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '05/04/2023',
    year: '2023',
    venue: 'Materials & Emerging Technologies Seminar',
    excerpt:
      'Exploring how 3D printing, precision additive workflows, and robotics reshape component prototyping, spare-parts resilience, and university laboratory instruction.',
    image: ASSET_PATHS.leedsFormulaCar,
    status: 'Published',
    featured: false,
    content: `## Transforming Engineering Workflows

Additive manufacturing (3D printing) and autonomous robotics have expanded what engineering teams can prototype, test, and sustain inside resource-constrained environments.

## Applications of Interest

- **Rapid Prototyping:** Accelerating design validation from CAD geometry directly into functional mechanical test articles.
- **Obsolete Spare-Parts Support:** Investigating how controlled additive fabrication can alleviate long lead-times for legacy mechanical components.
- **Undergraduate & Postgraduate Training:** Equipping student teams with hands-on fabrication skills that translate seamlessly into manufacturing and defence workshops.

## Integration with Materials Science

Combined with corrosion engineering and structural testing, additive manufacturing allows researchers to examine microstructure integrity, surface treatment strategies, and mechanical reliability under real-world service loads.`,
    position: 4,
  },
  {
    id: 'pub-5',
    slug: 'materials-integrity-lessons-from-armoured-fleet-oversight',
    title: 'Materials Integrity & Quality Assurance in Armoured Vehicle Production',
    category: 'Defence Technology',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '22/09/2019',
    year: '2019',
    venue: 'NAEME Technical Engineering Monograph',
    excerpt:
      'Reflections on applying disciplined plant-level inspection, mechanical testing, and lifecycle asset thinking to the production oversight of armoured personnel carriers.',
    image: ASSET_PATHS.naemeArmour,
    status: 'Published',
    featured: false,
    content: `## From Production Floor to Operational Field

Oversight of armoured vehicle manufacture—such as serving as Nigerian Army Plant Representative in Ukraine (2006–2007) during BTR-3U armoured personnel carrier production—reinforces a foundational engineering truth: operational reliability is forged long before deployment.

## Key Engineering Pillars

- **Specification Compliance:** Verifying materials, welds, and mechanical tolerances against user operational standards.
- **Maintainability by Design:** Considering field repairability, spares interoperability, and corrosion resistance throughout assembly.
- **Documentation & Knowledge Transfer:** Ensuring domestic engineering teams inherit comprehensive technical records for long-term sustainment.`,
    position: 5,
  },
  {
    id: 'pub-6',
    slug: 'community-stem-investment-and-mentoring-future-engineers',
    title: 'Investing in Community STEM Education & Young Researchers',
    category: 'Keynote & STEM',
    author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
    date: '19/06/2022',
    year: '2022',
    venue: 'Study UK Alumni Reflections · Akodo Initiative',
    excerpt:
      'Why foundational science teaching aids in local secondary schools and structured university mentorship remain decisive investments in national engineering capability.',
    image: ASSET_PATHS.leedsGradCohort,
    status: 'Published',
    featured: false,
    content: `## Grounded in Community

International research distinction holds greatest meaning when translated into tangible opportunity at home. Following recognition at the University of Leeds in 2017, *The Guardian* reported Brigadier General Mohammed's intention to commit his award cash prize toward providing teaching aids for **Community Senior High School, Akodo** in Ibeju-Lekki LGA, Lagos State.

## Multiplying Impact Through Mentorship

- **Secondary School Foundations:** Strengthening classroom exposure to physics, mathematics, and laboratory inquiry.
- **University Teaching:** Contributing as Senior Lecturer (Adjunct) in Mechanical Engineering at the Nigerian Defence Academy and pro-bono lecturer at the University of Calabar.
- **Applied Innovation Hubs:** Guiding emerging researchers through project-based discovery in robotics, corrosion science, and digital fabrication.`,
    position: 6,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Official Formal Military Portrait',
    category: 'Military & Command',
    year: '2025',
    location: 'Abuja, Nigeria',
    caption:
      'Official formal studio portrait of Brigadier General Sikiru Adepoju Mohammed (PhD) in Nigerian Army ceremonial uniform with Brigadier General insignia, gold aiguillette, and service ribbons.',
    credit: 'Official Portrait Collection',
    imageUrl: ASSET_PATHS.heroPortrait,
    featured: true,
    position: 1,
  },
  {
    id: 'gal-2',
    title: 'Study UK Alumni Award — Science and Sustainability Winner (2022)',
    category: 'Awards & Recognition',
    year: '2022',
    location: 'British Council · Nigeria',
    caption:
      'Receiving the British Council Study UK Alumni Award for Science and Sustainability along with the £3,000 winner’s prize on 26 February 2022.',
    credit: 'Official Awards Archive',
    imageUrl: ASSET_PATHS.studyUkAward,
    featured: true,
    position: 2,
  },
  {
    id: 'gal-honours-display',
    title: 'Nigerian Military Honours & Awards Display',
    category: 'Awards & Recognition',
    year: '2017 – 2022',
    location: 'Nigeria & United Kingdom',
    caption:
      'Ceremonial display honouring Nigerian Army service decorations, commendations, and international scholarly distinctions.',
    credit: 'Official Honours Archive',
    imageUrl: ASSET_PATHS.honoursDisplay,
    position: 2,
  },
  {
    id: 'gal-3',
    title: 'Higher Defence Management Course — Valedictory Trophies',
    category: 'Awards & Recognition',
    year: 'HDMC-18',
    location: 'College of Defence Management, Secunderabad, India',
    caption:
      'Presenting dual ceremonial trophies at the Valedictory Function of the Higher Defence Management Course (HDMC-18), standing before the flags of participating partner nations.',
    credit: 'Official Course Archive',
    imageUrl: ASSET_PATHS.hdmcTrophies,
    position: 3,
  },
  {
    id: 'gal-4',
    title: 'International Defence Diplomacy & Inter-Service Engagement',
    category: 'Military & Command',
    year: 'HDMC-18',
    location: 'College of Defence Management, India',
    caption:
      'Brigadier General Mohammed in cordial dialogue with senior naval flag officers on the ceremonial grounds of the College of Defence Management.',
    credit: 'Official Institutional Archive',
    imageUrl: ASSET_PATHS.hdmcDiplomacy,
    position: 4,
  },
  {
    id: 'gal-5',
    title: 'University of Leeds — Doctoral Degree Conferment',
    category: 'Academic & Keynotes',
    year: '2017',
    location: 'Leeds, United Kingdom',
    caption:
      'Receiving his Doctor of Philosophy (PhD) degree in Mechanical Engineering at the University of Leeds graduation ceremony.',
    credit: 'University of Leeds Ceremony Archive',
    imageUrl: ASSET_PATHS.leedsGraduationStage,
    position: 5,
  },
  {
    id: 'gal-6',
    title: 'Formula Student #133 — Mechanical Engineering Workshop',
    category: 'Defence Engineering',
    year: 'University of Leeds',
    location: 'Leeds, United Kingdom',
    caption:
      'Hands-on automotive and mechanical engineering testbed inside the University of Leeds Formula Student (#133) workshop during doctoral studies.',
    credit: 'Personal Academic Archive',
    imageUrl: ASSET_PATHS.leedsFormulaCar,
    position: 6,
  },
  {
    id: 'gal-7',
    title: 'Doctoral Graduation Cohort — University of Leeds Courtyard',
    category: 'Academic & Keynotes',
    year: '2017',
    location: 'Leeds, United Kingdom',
    caption:
      'Standing with fellow doctoral scholars and academic colleagues in University of Leeds green-and-gold doctoral regalia after graduation.',
    credit: 'University of Leeds Archive',
    imageUrl: ASSET_PATHS.leedsGradCohort,
    position: 7,
  },
  {
    id: 'gal-8',
    title: 'Leeds 10K Endurance Finisher Medal',
    category: 'Awards & Recognition',
    year: 'Leeds, UK',
    location: 'Leeds, United Kingdom',
    caption:
      'Celebrating completion of the Leeds 10K road race — reflecting personal endurance, physical discipline, and community engagement beyond the laboratory.',
    credit: 'Personal Archive',
    imageUrl: ASSET_PATHS.leeds10kMedal,
    position: 8,
  },
  {
    id: 'gal-9',
    title: 'Headquarters Nigerian Army — Abuja',
    category: 'Military & Command',
    year: 'Abuja, FCT',
    location: 'Garki, Abuja, Nigeria',
    caption:
      'Official entrance signboard of Headquarters Nigerian Army in Abuja, displaying the Nigerian Army eagle crest and insignia in gold lettering.',
    credit: 'Official Landmark Photograph',
    imageUrl: ASSET_PATHS.ndaCampus,
    position: 9,
  },
  {
    id: 'gal-10',
    title: 'Ship House — Ministry of Defence, Abuja',
    category: 'Military & Command',
    year: 'Abuja, FCT',
    location: 'Area 10, Abuja, Nigeria',
    caption:
      'Ship House, headquarters of the Federal Ministry of Defence in Abuja — the iconic naval-inspired architectural landmark serving Nigeria’s defence administration.',
    credit: 'Official Landmark Photograph',
    imageUrl: ASSET_PATHS.commandBanner,
    position: 10,
  },
  {
    id: 'gal-11',
    title: 'NAEME Armoured Vehicle Quality Inspection',
    category: 'Defence Engineering',
    year: '2006 – 2021',
    location: 'Ukraine & Kaduna, Nigeria',
    caption:
      'Illustrative engineering hangar scene reflecting armoured personnel carrier oversight and defence R&D leadership.',
    credit: 'Editorial Heritage Plate (Illustrative)',
    imageUrl: ASSET_PATHS.naemeArmour,
    position: 11,
  },
];

export const DEFAULT_HONOURS: HonourAward[] = [
  {
    id: 'hon-1',
    year: '2022',
    title: 'National Winner, Study UK Alumni Award — Science and Sustainability',
    conferringBody: 'British Council · Study UK Alumni Awards',
    type: 'Global Alumni Award',
    location: 'Nigeria / United Kingdom',
    description:
      'National winner recognising UK-educated alumni demonstrating exceptional impact in engineering science, innovation, and sustainable development.',
    impactNote: 'Highlighted international distinction following doctoral engineering research at the University of Leeds.',
    position: 1,
  },
  {
    id: 'hon-2',
    year: '2022',
    title: 'Chief of Army Staff Commendation Award',
    conferringBody: 'Nigerian Army Headquarters',
    type: 'Military Commendation',
    location: 'Abuja, Nigeria',
    description:
      'Awarded by the Chief of Army Staff in formal recognition of exemplary professional service, technical excellence, and institutional contribution.',
    position: 2,
  },
  {
    id: 'hon-3',
    year: '2019',
    title: 'Chief of Army Staff Commendation Letter',
    conferringBody: 'Nigerian Army Headquarters',
    type: 'Military Commendation',
    location: 'Abuja, Nigeria',
    description:
      'Formal commendation acknowledging distinguished performance, scholarly representation, and commitment to the engineering mandate of the Nigerian Army.',
    position: 3,
  },
  {
    id: 'hon-4',
    year: '2017',
    title: 'Engineering Faculty Researcher of the Year',
    conferringBody: 'Faculty of Engineering, University of Leeds',
    type: 'Academic Award',
    location: 'Leeds, United Kingdom',
    description:
      'Top doctoral research honour in the Faculty of Engineering for pioneering work investigating pitting corrosion in low-carbon steel in sweet environments.',
    impactNote: 'The Guardian reported his intention to commit the cash prize toward teaching aids for Community Senior High School, Akodo.',
    position: 4,
  },
  {
    id: 'hon-5',
    year: '2017',
    title: 'Overall Second-Best Postgraduate Researcher',
    conferringBody: 'University of Leeds',
    type: 'Academic Award',
    location: 'Leeds, United Kingdom',
    description:
      'University-wide postgraduate research recognition placing his engineering doctorate second overall across all faculties.',
    position: 5,
  },
  {
    id: 'hon-6',
    year: 'Fellowship',
    title: 'Fellow of the Institution of Mechanical Engineers (FIMechE) & CEng',
    conferringBody: 'Institution of Mechanical Engineers & Engineering Council, UK',
    type: 'Professional Fellowship',
    location: 'London, United Kingdom',
    description:
      'Elected Fellow and registered Chartered Engineer recognising sustained technical leadership and distinguished mechanical engineering scholarship.',
    position: 6,
  },
];

export const DEFAULT_ENDORSEMENTS: EndorsementItem[] = [
  {
    id: 'end-1',
    text: 'His doctoral research at the University of Leeds exemplifies how rigorous experimental corrosion science directly addresses real-world safety and reliability challenges in heavy industry and national defence assets. Recognition as Engineering Faculty Researcher of the Year reflects the clarity and discipline of his investigation.',
    author: 'University of Leeds Research Citation',
    role: 'Academic Recognition Summary',
    location: 'Leeds, United Kingdom',
    position: 1,
  },
  {
    id: 'end-2',
    text: 'Brigadier General Mohammed represents a rare convergence of senior military stewardship, international technical competence, and sustained mentorship. By urging closer collaboration between Nigerian universities and industries during his 2025 keynote, he articulated a practical roadmap for turning student research into national capacity.',
    author: 'Conference Proceedings Highlight',
    role: 'International Conference on Engineering, Science and Technology',
    location: 'Calabar, Cross River State',
    position: 2,
  },
  {
    id: 'end-3',
    text: 'Committing the proceeds of an international academic award to provide teaching aids for Community Senior High School in Akodo underscores a quiet, enduring commitment to foundational education. Excellence in higher engineering begins inside well-supported secondary classrooms.',
    author: 'Public Press Documentation',
    role: 'The Guardian Report on 2017 Achievement',
    location: 'Akodo, Lagos State',
    position: 3,
  },
];

export const DEFAULT_REFERENCES: ReferenceSource[] = [
  {
    id: 'ref-1',
    title: 'Official Profile — Director of Logistics',
    publisher: 'National Defence College Nigeria',
    summary: 'Documents current senior appointment as Director of Logistics (DOL), career background, and institutional biography.',
  },
  {
    id: 'ref-2',
    title: 'Alumni Profile — Science and Sustainability Winner',
    publisher: 'University of Leeds',
    summary: 'Highlights 2017 doctoral research distinction and 2022 Study UK Alumni Award recognition.',
  },
  {
    id: 'ref-3',
    title: 'Army Officer Emerges Best Student in UK University',
    publisher: 'The Guardian Nigeria (2017)',
    summary: 'Reports his Faculty Researcher of the Year award and intention to support Community Senior High School, Akodo.',
  },
  {
    id: 'ref-4',
    title: 'Keynote on Emerging Technologies & Sustainable STEM',
    publisher: 'The Nation & Peoples Daily (August 2025)',
    summary: 'Covers his keynote address at the University of Cross River State and student projects under the Emerging Technologies Research Hub.',
  },
  {
    id: 'ref-5',
    title: 'Academic Publications & Research Profile',
    publisher: 'ResearchGate',
    summary: 'Catalogues peer-reviewed publications spanning pitting corrosion, mechanical engineering, and materials integrity.',
  },
];

export const DEFAULT_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Prof. Akinola Ogunleye',
    email: 'a.ogunleye@example-university.edu.ng',
    phone: '+234 803 000 0142',
    inquiryType: 'Keynote Speaking',
    preferredDate: '14/03/2027',
    subject: 'Invitation — Annual Materials & Corrosion Engineering Symposium',
    message:
      'Good day, sir. Our Faculty of Engineering would be honoured to host your keynote address on indigenous defence-industrial R&D and corrosion reliability during our upcoming annual symposium.',
    status: 'Unread',
    date: '18/12/2026',
    createdAt: Date.now() - 1000 * 60 * 60 * 16,
  },
  {
    id: 'msg-2',
    name: 'Engr. Hauwa Bello',
    email: 'h.bello@example-institute.org',
    inquiryType: 'Academic Collaboration',
    subject: 'Additive Manufacturing Mentorship Workshop',
    message:
      'Following the coverage of the Emerging Technologies Research Hub, our postgraduate fellows would welcome guidance on structuring joint industry-sponsored 3D prototyping projects.',
    status: 'Read',
    date: '10/12/2026',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 6,
  },
];

export const DEFAULT_COMMENTS: CommentRecord[] = [
  {
    id: 'com-1',
    collectionName: 'research',
    docId: 'pub-1',
    docTitle: 'Investigating Pitting Corrosion in Low Carbon Steel in Sweet Environment',
    userName: 'Engr. Tunde Adebayo',
    userEmail: 'tunde.adebayo@example.org',
    isAdminAuthor: false,
    text: 'A remarkable benchmark showing how applied metallurgy directly strengthens both energy infrastructure and military asset longevity.',
    date: '04/12/2026',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
    status: 'approved',
  },
  {
    id: 'com-2',
    collectionName: 'research',
    docId: 'pub-2',
    docTitle: 'Emerging Technologies, the Digital Economy and Sustainable STEM Practices',
    userName: 'Dr. Chinedu Okafor',
    userEmail: 'c.okafor@example.edu.ng',
    isAdminAuthor: false,
    text: 'Strongly agree that Nigerian industries should co-fund university engineering labs to translate student prototypes into viable production.',
    date: '19/12/2026',
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
    status: 'pending',
  },
];
