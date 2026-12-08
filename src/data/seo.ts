// SEO / AEO / GEO configuration — single source of truth.
// Shared by the React app (runtime <head> tags + JSON-LD) and vite.config.ts
// (build-time sitemap.xml + per-route static HTML). Keep this file free of
// asset imports and browser-only APIs so it can run in Node.

// IMPORTANT: set this to the live production domain (no trailing slash).
export const SITE_URL = 'https://www.clearearthsafety.com';

export const SITE_NAME = 'ClearEarth Safety Consultancy LLC';
export const DEFAULT_OG_IMAGE = '/images/home-hero-dubai.jpg';
export const LOGO_PATH = '/images/clear-earth-logo.png';

export const BUSINESS = {
  legalName: 'CLEAREARTH SAFETY CONSULTANCY L.L.C',
  alternateName: ['ClearEarth Safety', 'ClearEarth', 'واضح أرض شركة استشارات السلامة ذ.م.م'],
  licenseNo: '1639056',
  email: 'clearearthsafety@gmail.com',
  phones: ['+971524848216', '+971541539115'],
  whatsapp: 'https://wa.me/971524848216',
  address: {
    streetAddress: 'Al Satwa',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  // Al Satwa, Dubai
  geo: { latitude: 25.2162, longitude: 55.2639 },
  technicalManager: 'Rodel Lausin Acula',
  areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain', 'United Arab Emirates'],
};

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  keywords: string;
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  breadcrumb: string;
}

export const ROUTES_SEO: RouteSeo[] = [
  {
    path: '/',
    title: 'ClearEarth Safety Consultancy LLC | Third-Party Inspection & Safety Training in Dubai, UAE',
    description:
      'Dubai-licensed (DET No. 1639056) occupational safety consultancy offering third-party inspection & certification of lifting equipment, cranes, pressure vessels, scaffolding and NDT, plus 60+ safety and operator training courses across the UAE.',
    keywords:
      'third party inspection Dubai, lifting equipment inspection UAE, crane inspection Dubai, safety training Dubai, occupational safety consultancy UAE, TPI company Dubai',
    priority: 1.0,
    changefreq: 'weekly',
    breadcrumb: 'Home',
  },
  {
    path: '/about',
    title: 'About ClearEarth Safety Consultancy | Licensed Safety Consultants in Dubai',
    description:
      'Learn about ClearEarth Safety Consultancy LLC, a DET-licensed Occupational Safety Consultancy in Al Satwa, Dubai, led by mechanical engineers specialising in lifting, pressure systems and workforce safety.',
    keywords: 'about ClearEarth Safety, safety consultancy Dubai, occupational safety consultants UAE',
    priority: 0.8,
    changefreq: 'monthly',
    breadcrumb: 'About Us',
  },
  {
    path: '/approvals',
    title: 'Approvals & Licenses | ClearEarth Safety Consultancy LLC, Dubai',
    description:
      'Verify ClearEarth Safety Consultancy credentials: Dubai DET Commercial License No. 1639056 and EIAC Inspection Entity Classification NOC.',
    keywords: 'ClearEarth license, EIAC NOC inspection, DET commercial license 1639056, approved inspection company Dubai',
    priority: 0.7,
    changefreq: 'monthly',
    breadcrumb: 'Approvals',
  },
  {
    path: '/services',
    title: 'Inspection, Training & Instrumentation Services in UAE | ClearEarth Safety',
    description:
      'Three service divisions: third-party inspection & certification of on-shore and off-shore equipment, occupational safety & operator training, and instrumentation testing across the UAE.',
    keywords: 'safety services UAE, inspection and certification Dubai, safety training UAE, instrumentation testing Dubai',
    priority: 0.9,
    changefreq: 'monthly',
    breadcrumb: 'Services',
  },
  {
    path: '/services/inspection-certification',
    title: 'Lifting Equipment, Crane & Pressure Vessel Inspection in Dubai | ClearEarth',
    description:
      'Third-party inspection & certification in the UAE for mobile and tower cranes, forklifts, MEWPs, lifting accessories, pressure vessels, earth-moving machinery, scaffolding and NDT (MPI, DPI, UT).',
    keywords:
      'crane inspection Dubai, lifting equipment certification UAE, forklift inspection Dubai, pressure vessel inspection UAE, scaffolding inspection Dubai, NDT services Dubai, lifting gear inspection',
    priority: 0.9,
    changefreq: 'monthly',
    breadcrumb: 'Inspection & Certification',
  },
  {
    path: '/services/assessment-training',
    title: 'Safety & Equipment Operator Training in Dubai | 60+ Courses | ClearEarth',
    description:
      'Over 60 occupational safety, HSE, lifting & rigging, working at height, fire safety, first aid and heavy equipment operator training courses in Dubai and across the UAE.',
    keywords:
      'safety training Dubai, rigger training UAE, forklift operator training Dubai, work at height training Dubai, first aid training Dubai, fire warden training UAE, banksman signalman training',
    priority: 0.9,
    changefreq: 'monthly',
    breadcrumb: 'Assessment & Training',
  },
  {
    path: '/services/instrumentation',
    title: 'Instrumentation Inspection & Testing in Dubai | Gauges, Meters & Gas Equipment',
    description:
      'Inspection and functional verification of pressure gauges, electrical test instruments, flow meters, temperature gauges, surveying instruments and gas equipment in the UAE.',
    keywords:
      'pressure gauge testing Dubai, instrument inspection UAE, gas detector testing Dubai, flow meter verification, surveying instrument inspection UAE',
    priority: 0.8,
    changefreq: 'monthly',
    breadcrumb: 'Instrumentation',
  },
  {
    path: '/contact',
    title: 'Contact ClearEarth Safety Consultancy | Al Satwa, Dubai | +971 52 484 8216',
    description:
      'Contact ClearEarth Safety Consultancy LLC in Al Satwa, Dubai for inspection bookings, training enquiries and quotes. Call +971 52 484 8216, WhatsApp or email clearearthsafety@gmail.com.',
    keywords: 'contact ClearEarth Safety, inspection company Al Satwa Dubai, safety consultancy contact Dubai',
    priority: 0.8,
    changefreq: 'yearly',
    breadcrumb: 'Contact Us',
  },
];

export const getRouteSeo = (path: string): RouteSeo =>
  ROUTES_SEO.find((r) => r.path === path) ?? ROUTES_SEO[0];

export const absoluteUrl = (path: string): string =>
  `${SITE_URL}${path === '/' ? '/' : path}`;

// Question-and-answer content for Answer Engine Optimization (featured
// snippets, voice assistants, AI answers). Rendered visibly on the home page
// and emitted as FAQPage structured data. Answers use only verified facts.
export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What does ClearEarth Safety Consultancy LLC do?',
    answer:
      'ClearEarth Safety Consultancy LLC is a Dubai-licensed Occupational Safety Consultancy providing three services across the UAE: third-party inspection and certification of on-shore and off-shore equipment, occupational safety and equipment operator training, and inspection and testing of industrial instruments.',
  },
  {
    question: 'Is ClearEarth Safety Consultancy a licensed company?',
    answer:
      'Yes. ClearEarth Safety Consultancy LLC holds Commercial License No. 1639056 issued by the Department of Economy and Tourism (DET), Government of Dubai, for the activity Occupational Safety Consultancy, and holds an Inspection Entity Classification NOC from the Emirates International Accreditation Centre (EIAC).',
  },
  {
    question: 'What equipment does ClearEarth inspect and certify?',
    answer:
      'ClearEarth inspects and certifies lifting equipment (mobile, tower and overhead cranes, forklifts, MEWPs, hoists and cradles), lifting accessories (slings, shackles, chains, spreader beams), pressure vessels and boilers, earth-moving machinery (excavators, loaders, bulldozers), scaffolding systems, and performs NDT including MPI, DPI, ultrasonic thickness gauging and visual inspection.',
  },
  {
    question: 'What safety training courses does ClearEarth offer in Dubai?',
    answer:
      'ClearEarth offers more than 60 training programs, including rigger, signalman and banksman training, lifting supervisor and lifting engineer courses, forklift, excavator and heavy equipment operator training, work at height and scaffolding training, fire warden and firefighting training, first aid, and HSE awareness courses.',
  },
  {
    question: 'Which instruments can ClearEarth test and inspect?',
    answer:
      'ClearEarth inspects and verifies pressure gauges and transmitters, electrical test instruments such as multimeters and insulation testers, flow meters, temperature gauges and sensors, surveying instruments such as total stations and levels, and gas equipment including regulators and portable gas detectors.',
  },
  {
    question: 'Where is ClearEarth Safety Consultancy located and which areas do you serve?',
    answer:
      'ClearEarth Safety Consultancy LLC is based in Al Satwa, Dubai, United Arab Emirates, and provides on-site inspection and training services for clients across the UAE.',
  },
  {
    question: 'How can I book an inspection or training with ClearEarth?',
    answer:
      'Call or WhatsApp +971 52 484 8216, call +971 54 1539 115, email clearearthsafety@gmail.com, or send an enquiry through the contact form on the ClearEarth website.',
  },
];

// ---------------------------------------------------------------------------
// Structured data (JSON-LD, schema.org)
// ---------------------------------------------------------------------------

type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SERVICE_ROUTES: Record<string, { name: string; serviceType: string }> = {
  '/services/inspection-certification': {
    name: 'Inspection & Certification of On-Shore and Off-Shore Equipment',
    serviceType: 'Third-party inspection and certification',
  },
  '/services/assessment-training': {
    name: 'Occupational Safety Assessment & Training',
    serviceType: 'Safety and equipment operator training',
  },
  '/services/instrumentation': {
    name: 'Instrumentation Inspection & Testing',
    serviceType: 'Instrument inspection and verification',
  },
};

/** Site-wide entity graph: the business and the website. */
export const buildSiteJsonLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': ORG_ID,
      name: SITE_NAME,
      legalName: BUSINESS.legalName,
      alternateName: BUSINESS.alternateName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${LOGO_PATH}`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      description: ROUTES_SEO[0].description,
      email: BUSINESS.email,
      telephone: BUSINESS.phones[0],
      contactPoint: BUSINESS.phones.map((telephone) => ({
        '@type': 'ContactPoint',
        telephone,
        contactType: 'customer service',
        areaServed: 'AE',
        availableLanguage: ['English', 'Arabic'],
      })),
      address: { '@type': 'PostalAddress', ...BUSINESS.address },
      geo: { '@type': 'GeoCoordinates', ...BUSINESS.geo },
      hasMap: 'https://www.google.com/maps/search/?api=1&query=Al+Satwa+Dubai',
      areaServed: BUSINESS.areaServed.map((name) => ({
        '@type': name === 'United Arab Emirates' ? 'Country' : 'City',
        name,
      })),
      knowsAbout: [
        'Third-party inspection',
        'Lifting equipment inspection',
        'Crane inspection',
        'Pressure vessel inspection',
        'Scaffolding inspection',
        'Non-destructive testing',
        'Occupational safety training',
        'Equipment operator training',
        'Instrumentation testing',
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: `Commercial License No. ${BUSINESS.licenseNo} — Occupational Safety Consultancy`,
          credentialCategory: 'license',
          recognizedBy: {
            '@type': 'GovernmentOrganization',
            name: 'Department of Economy and Tourism (DET), Government of Dubai',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Inspection Entity Classification NOC',
          credentialCategory: 'certificate',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Emirates International Accreditation Centre (EIAC)',
          },
        },
      ],
      employee: {
        '@type': 'Person',
        name: BUSINESS.technicalManager,
        jobTitle: 'Technical Manager / Mechanical Engineer',
      },
      sameAs: [BUSINESS.whatsapp],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Safety Services',
        itemListElement: Object.entries(SERVICE_ROUTES).map(([path, s]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(path) },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ],
});

/** Page-specific graph: WebPage, breadcrumbs, and Service / FAQPage where relevant. */
export const buildRouteJsonLd = (path: string): JsonLd => {
  const route = getRouteSeo(path);
  const url = absoluteUrl(route.path);

  const crumbs: { name: string; path: string }[] = [{ name: 'Home', path: '/' }];
  if (route.path.startsWith('/services/')) crumbs.push({ name: 'Services', path: '/services' });
  if (route.path !== '/') crumbs.push({ name: route.breadcrumb, path: route.path });

  const graph: JsonLd[] = [
    {
      '@type': route.path === '/about' ? 'AboutPage' : route.path === '/contact' ? 'ContactPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en',
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      })),
    },
  ];

  const service = SERVICE_ROUTES[route.path];
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: route.description,
      url,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
    });
  }

  if (route.path === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
};

// ---------------------------------------------------------------------------
// Per-route <head> tags. Used at build time (static HTML per route) and at
// runtime (updated on client-side navigation) so both always match.
// ---------------------------------------------------------------------------

export type HeadMeta = { attr: 'name' | 'property'; key: string; content: string };

export const buildHeadMeta = (path: string): HeadMeta[] => {
  const route = getRouteSeo(path);
  const url = absoluteUrl(route.path);
  const image = `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  return [
    { attr: 'name', key: 'description', content: route.description },
    { attr: 'name', key: 'keywords', content: route.keywords },
    { attr: 'property', key: 'og:title', content: route.title },
    { attr: 'property', key: 'og:description', content: route.description },
    { attr: 'property', key: 'og:url', content: url },
    { attr: 'property', key: 'og:image', content: image },
    { attr: 'name', key: 'twitter:title', content: route.title },
    { attr: 'name', key: 'twitter:description', content: route.description },
    { attr: 'name', key: 'twitter:image', content: image },
  ];
};
