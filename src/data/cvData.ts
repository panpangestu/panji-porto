export type DisciplineTrack = 'all' | 'rnd' | 'tech';
export type DesignCategory = 'all' | 'Print Media' | 'T-Shirt' | 'Logo';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  track: 'rnd' | 'tech' | 'hybrid';
  categoryLabel: string;
  summary: string;
  impactMetric: string;
  impactContext: string;
  highlights: string[];
  methodologyOrStack: string[];
  featured?: boolean;
}

export interface DesignWorkItem {
  id: string;
  title: string;
  category: 'Print Media' | 'T-Shirt' | 'Logo';
  year: string;
  imageUrl: string;
  summary: string;
  deliverables: string;
}

export interface FieldPhotoItem {
  id: string;
  title: string;
  caption: string;
  year: string;
  imageUrl: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  track: 'rnd' | 'tech';
  categoryLabel: string;
  description: string;
  capabilities: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface ActivityItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export const CV_PDF_URL = '/assets/aistudio/CV_Panji_Pangestu_Okt_2026_Eng_1fbd0402.pdf';
export const CV_PDF_FILENAME = 'Panji_Pangestu_CV_Okt_2026.pdf';
export const PORTRAIT_URL = '/assets/panji-portrait.jpg';
export const LAB_ACTION_PHOTO_URL = '/assets/photos/photo-04-meat-rnd.jpg';

export const PROFILE = {
  fullName: 'Panji Pangestu, S.Pt., M.Sc.',
  shortName: 'Panji Pangestu',
  headline: 'Food R&D Formulator & AI Vibe Coder',
  rolesLine: 'Food Technologist · Head of Production · R&D, Product Development, QA/QC',
  location: 'Yogyakarta, Indonesia',
  phone: '(+62) 81229821780',
  email: 'panjipangestu25@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/panjipangestu',
  linkedinDisplay: 'linkedin.com/in/panjipangestu',
  summary:
    'Master of Animal Science (Universitas Gadjah Mada, GPA 3.81/4.00) specializing in meat processing and fermentation technology. Currently Head of Ice Cream Production at PT. Mirota Sambilegi, leading production and quality control while designing and building an in-house web ERP system through vibe coding. Combines hands-on product formulation and food safety governance with over a decade of graphic design and rapid AI tool adoption.',
  languages: [
    { language: 'Indonesian', level: 'Fluent' },
    { language: 'English', level: 'TOEFL ITP 580' },
  ],
};

export const HERO_METRICS = [
  {
    value: '+50% Output',
    label: 'Daily Production Increase',
    detail: 'Scaled daily ice cream output at Es Krim Mirota',
  },
  {
    value: '~80% Fewer',
    label: 'Product Returns',
    detail: 'Cut returns to one-fifth via packaging redesign',
  },
  {
    value: '3.81 / 4.00',
    label: 'M.Sc. Research GPA',
    detail: 'Animal Science, Meat & Fermentation (UGM)',
  },
  {
    value: '4 ERP Modules',
    label: 'In-House Web Platform',
    detail: 'Production, Sales, Inventory & R&D Tracker',
  },
];

export const DUALITY_PILLARS = {
  rnd: {
    index: '01',
    title: 'Food R&D & Product Formulation',
    lead: 'Grounded in food microbiology, meat processing, fermentation science, and ISO-aligned quality systems.',
    principles: [
      'Formulating functional & clean-label foods: probiotic fermented chicken sausage, low-oil dendeng, and no-added-sugar ice cream.',
      'Optimizing bacterial viability, sensory quality, shelf stability, and packaging integrity from lab bench to factory floor.',
      'Enforcing GMP/CPPOB, HACCP, ISO 22000:2018, FSSC 22000, and ISO 45001:2018 standards.',
    ],
  },
  tech: {
    index: '02',
    title: 'AI Vibe Coder & Visual Designer',
    lead: 'Relentlessly curious about new technologies—combining a decade of visual design with AI-assisted full-stack ERP building.',
    principles: [
      'Designed and built a full-featured, web-based In-House ERP uniting production batches, recipes, finance, inventory, and R&D tracking.',
      'Blends 10+ years of graphic design and photography with AI video/photo generators and food label packaging design.',
      'Continuously experiments with emerging tools, shipping practical digital and brand assets end to end.',
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'erp-mirota',
    title: 'In-House ERP System, Es Krim Mirota',
    subtitle: 'Full-Stack Operational Platform Built with Vibe Coding',
    organization: 'PT. Mirota Sambilegi (Es Krim Mirota)',
    period: '2026 – Present',
    track: 'tech',
    categoryLabel: 'Vibe Coding · Web ERP Architecture',
    summary:
      'Designed and built a web-based Enterprise Resource Planning system from scratch with AI assistance, unifying daily production, recipe scaling, inventory control, sales finance, and R&D project tracking in one platform.',
    impactMetric: '4 Unified Modules',
    impactContext: 'Production, Finance, Supply Chain & R&D',
    featured: true,
    highlights: [
      'Production & Recipes: Daily batch records with production and expiry codes, raw material usage tracking per recipe, automated recipe scaling, and output targets per package.',
      'Sales & Finance: End-to-end sales orders, invoices, delivery orders, payments, receivables, collections, product returns, and automated COGS & gross margin calculation.',
      'Inventory & Supply Chain: Real-time raw material, packaging, and finished goods stock, automatic usage estimates, reorder alerts, supplier/partner records, and freezer unit tracking.',
      'Analytics & R&D: Operational dashboard, Excel-exportable sales reports, R&D project tracker (ideation to launch-ready), role-based access control, and employee attendance module.',
    ],
    methodologyOrStack: [
      'AI-Assisted Vibe Coding',
      'Web ERP Architecture',
      'Recipe Scaling & Batch Traceability',
      'COGS & Margin Analytics',
      'Role-Based Access Control',
      'Excel Report Export',
    ],
  },
  {
    id: 'probiotic-sausage',
    title: 'Probiotic Semi-Dry Fermented Chicken Sausage',
    subtitle: 'M.Sc. Thesis Research using Local Bacterial Strains',
    organization: 'Universitas Gadjah Mada (UGM)',
    period: '2021 – 2025',
    track: 'rnd',
    categoryLabel: 'Food R&D · Fermentation & Microbiology',
    summary:
      'Formulated a functional semi-dry fermented chicken sausage utilizing local probiotic bacterial strains, optimizing fermentation parameters to sustain probiotic viability, microbiological safety, and sensory stability.',
    impactMetric: '3.81 / 4.00 GPA',
    impactContext: 'M.Sc. Meat Processing & Fermentation',
    featured: true,
    highlights: [
      'Developed the product formulation using a probiotic starter culture isolated from local bacterial strains.',
      'Optimized fermentation conditions and processing parameters to maintain high probiotic cell viability and product shelf stability.',
      'Conducted microbiological testing, proximate & quality evaluations, and statistical data analysis under strict hygienic processing principles.',
    ],
    methodologyOrStack: [
      'Fermentation Technology',
      'Probiotic Viability Assay',
      'Microbiological Analysis',
      'Sensory & Quality Evaluation',
      'Food Safety & Hygiene',
      'Statistical Data Analysis',
    ],
  },
  {
    id: 'no-sugar-ice-cream',
    title: 'No-Added-Sugar Ice Cream & Flavor Variants',
    subtitle: 'Commercial Product Formulation & Market Positioning',
    organization: 'Es Krim Mirota',
    period: '2026',
    track: 'rnd',
    categoryLabel: 'Product Formulation · Commercial R&D',
    summary:
      'Formulated a no-added-sugar ice cream base alongside a diverse lineup of flavor variants, balancing freezing point depression, texture, mouthfeel, and sweetness without added sucrose.',
    impactMetric: 'Launch-Ready Line',
    impactContext: 'Formulated & Evaluated in Production',
    highlights: [
      'Engineered a balanced no-added-sugar ice cream recipe maintaining creamy texture, overrun stability, and clean flavor release.',
      'Developed and benchmarked multiple flavor variants through structured sampling and customer feedback evaluation.',
      'Coordinated packaging format, label readiness, and production line integration for commercial rollout.',
    ],
    methodologyOrStack: [
      'Ice Cream Formulation',
      'Sugar-Free Texture Balancing',
      'Sensory Sampling',
      'Packaging Format Alignment',
      'Process Optimization',
    ],
  },
  {
    id: 'production-turnaround',
    title: 'Production Scaling & Packaging Return Reduction',
    subtitle: 'Factory Line Troubleshooting, QA/QC & Process Engineering',
    organization: 'PT. Mirota Sambilegi (Es Krim Mirota)',
    period: 'August 2026 – Present',
    track: 'hybrid',
    categoryLabel: 'Production Leadership · QA/QC & Process',
    summary:
      'Elevated daily ice cream production capacity by over 50% while tracing root causes of distribution complaints and replacing packaging materials to cut returns to nearly one-fifth of prior levels.',
    impactMetric: '+50% Daily Output',
    impactContext: 'Output scaled; returns cut to ~1/5',
    highlights: [
      'Led end-to-end production and QC from raw material prep to filling, achieving over a 50% increase in daily production output.',
      'Executed root-cause troubleshooting and replaced packaging specifications, cutting product complaints and returns to nearly one-fifth of normal levels.',
      'Supported B2B outlet partnerships, commercial proposals, and cross-functional alignment between production, R&D, and marketing.',
    ],
    methodologyOrStack: [
      'Root-Cause Corrective Action',
      'Packaging Engineering',
      'GMP / CPPOB & HACCP',
      'Line Efficiency Optimization',
      'B2B & Outlet Coordination',
    ],
  },
  {
    id: 'clean-dendeng',
    title: 'High-Protein Clean-Label Meat Snack (Dendeng)',
    subtitle: 'Healthier Indonesian Traditional Meat Product Formulation',
    organization: 'Universitas Gadjah Mada (UGM)',
    period: '2022',
    track: 'rnd',
    categoryLabel: 'Food R&D · Clean-Label Reformulation',
    summary:
      'Reformulated traditional Indonesian dendeng into a high-protein, quick-to-eat meat snack crafted with clean ingredients, reduced oil absorption, and zero chemical preservatives.',
    impactMetric: '0 Preservatives',
    impactContext: 'Clean-Ingredient High-Protein Snack',
    highlights: [
      'Selected clean-label ingredients and adjusted thermal drying/preparation techniques to lower oil content.',
      'Eliminated synthetic preservatives while targeting convenient ready-to-eat positioning for modern consumers.',
      'Evaluated sensory profile, protein retention, and product format feasibility during M.Sc. coursework.',
    ],
    methodologyOrStack: [
      'Meat Preservation',
      'Clean-Label Formulation',
      'Low-Oil Processing',
      'Sensory Evaluation',
    ],
  },
  {
    id: 'ai-creative-branding',
    title: 'AI Creative Media & Product Label Design',
    subtitle: 'AI Video/Photo Generation & Commercial Packaging Visuals',
    organization: 'Es Krim Mirota & Independent Projects',
    period: '2025 – 2026',
    track: 'tech',
    categoryLabel: 'AI Creative Tools · Brand & Packaging',
    summary:
      'Combines practical product knowledge with AI video and photo generators to produce high-speed promotional content, paired with custom product label design for branding and retail packaging.',
    impactMetric: 'End-to-End Media',
    impactContext: 'Concept, Label Design & AI Promo Assets',
    highlights: [
      'Produces promotional product photography and short-form video campaigns using AI photo and video generation workflows.',
      'Designs retail-ready product labels aligned with food labeling discipline, brand positioning, and packaging formats.',
      'Accelerates B2B proposals and outlet promotional materials without external agency bottlenecks.',
    ],
    methodologyOrStack: [
      'AI Video Generators',
      'AI Photo Generators',
      'Label & Packaging Design',
      'B2B Promotional Collateral',
    ],
  },
];

export const DESIGN_WORKS: DesignWorkItem[] = [
  {
    id: 'design-little-goat',
    title: 'Poster Seminar Little Goat',
    category: 'Print Media',
    year: '2024',
    imageUrl: '/assets/design/poster-little-goat.png',
    summary:
      'Promotional seminar poster combining structured typographic hierarchy and livestock research branding.',
    deliverables: 'Event Poster Layout · Print-Ready Typography',
  },
  {
    id: 'design-biogas',
    title: 'BioGAS',
    category: 'Print Media',
    year: '2023',
    imageUrl: '/assets/design/biogas-print.jpg',
    summary:
      'Visual communication and infographic print media communicating renewable biogas energy systems clearly.',
    deliverables: 'Print Media · Educational Infographic Design',
  },
  {
    id: 'design-simply-laundry',
    title: 'Simply Laundry',
    category: 'T-Shirt',
    year: '2023',
    imageUrl: '/assets/design/simply-laundry-tshirt.jpg',
    summary:
      'Custom apparel and uniform graphic print crafted for brand memorability and clean screen-printing reproduction.',
    deliverables: 'T-Shirt Graphic · Brand Merchandise',
  },
  {
    id: 'design-yasmine-bouquet',
    title: 'Yasmine BouQuet',
    category: 'Logo',
    year: '2023',
    imageUrl: '/assets/design/yasmine-bouquet-logo.jpg',
    summary:
      'Bespoke brand mark and visual identity designed to capture elegance, floral craft, and crisp scalability across labels.',
    deliverables: 'Brand Logo · Identity Mark',
  },
];

export const FIELD_PHOTOS: FieldPhotoItem[] = [
  {
    id: 'field-meat-rnd',
    title: 'Meat Processing & Formulation Lab',
    caption: 'Operating meat processing and grinding equipment during sausage formulation trials at UGM.',
    year: '2018',
    imageUrl: '/assets/photos/photo-04-meat-rnd.jpg',
  },
  {
    id: 'field-kkn',
    title: 'KKN PPM UGM, Aluh-Aluh',
    caption: 'Agro cluster community development and educational signage in South Kalimantan.',
    year: '2016',
    imageUrl: '/assets/photos/photo-01-kkn.jpg',
  },
  {
    id: 'field-biking',
    title: 'Cycling — Healthier Routine',
    caption: 'Making time for outdoor bicycle rides as part of trying to live a healthier lifestyle.',
    year: '2023',
    imageUrl: '/assets/photos/photo-11-biking-2.jpg',
  },
  {
    id: 'field-gym',
    title: 'Gym Training — Active Lifestyle',
    caption: 'Regular strength workouts to stay energized and build healthier daily habits.',
    year: '2023',
    imageUrl: '/assets/photos/photo-09-gym.jpg',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-product-dev',
    title: 'Product Development & Formulation',
    track: 'rnd',
    categoryLabel: 'Food R&D',
    description: 'End-to-end food formulation from concept ideation to commercial factory trials.',
    capabilities: [
      'Recipe formulation & ingredient functional balancing',
      'Process optimization & thermal/fermentation control',
      'Sensory panels & shelf-life quality evaluation',
      'Product format definition & packaging development',
    ],
  },
  {
    id: 'skill-food-tech',
    title: 'Food Technology & Microbiology',
    track: 'rnd',
    categoryLabel: 'Science & Lab',
    description: 'Specialized academic and industrial expertise in animal-protein and dairy matrices.',
    capabilities: [
      'Meat processing, preservation & curing science',
      'Fermentation technology & local probiotic starter viability',
      'Ice cream mix balancing, freezing & overrun control',
      'Microbiological analysis & laboratory safety protocols',
    ],
  },
  {
    id: 'skill-food-safety',
    title: 'Food Safety, QA/QC & Standards',
    track: 'rnd',
    categoryLabel: 'Compliance',
    description: 'Certified command of national and international food quality and safety frameworks.',
    capabilities: [
      'GMP / CPPOB & hygienic plant design',
      'HACCP document development & CCP monitoring',
      'ISO 22000:2018 & FSSC 22000 food safety systems',
      'Occupational Health & Safety (SNI ISO 45001:2018)',
    ],
  },
  {
    id: 'skill-vibe-coding',
    title: 'Vibe Coding & ERP Engineering',
    track: 'tech',
    categoryLabel: 'AI & Software',
    description: 'Building practical, full-stack operational software and websites with AI assistance.',
    capabilities: [
      'AI-assisted full-stack web & ERP system architecture',
      'Production batch codes, expiry tracking & recipe scaling logic',
      'COGS, gross margin, invoicing & inventory reorder workflows',
      'Role-based access control & automated Excel reporting',
    ],
  },
  {
    id: 'skill-ai-media',
    title: 'Graphic Design, AI Media & Packaging',
    track: 'tech',
    categoryLabel: 'Creative Tech',
    description: 'Over a decade of graphic design & photography combined with modern AI media tools.',
    capabilities: [
      'Print media, logo identity & apparel graphic design',
      'AI Video & AI Photo Generator promotional pipelines',
      'Product label design for branding & retail packaging',
      'B2B partner proposals & promotional content creation',
    ],
  },
  {
    id: 'skill-production-mgmt',
    title: 'Production Leadership & Soft Skills',
    track: 'tech',
    categoryLabel: 'Operations',
    description: 'Cross-functional leadership uniting factory teams, R&D, B2B outlets, and modern tools.',
    capabilities: [
      'Directing production teams & coordinating QC checkpoints',
      'Root-cause troubleshooting & corrective action plans',
      'Project management & B2B outlet partnership alignment',
      'Fast learner actively mastering emerging technologies',
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-mirota',
    role: 'Head of Ice Cream Production',
    organization: 'PT. Mirota Sambilegi (Es Krim Mirota)',
    period: 'August 2026 – Present',
    location: 'Yogyakarta, Indonesia',
    bullets: [
      'Lead production and quality control from raw material preparation to filling to maintain consistent quality and efficiency, achieving over a 50% increase in daily production output.',
      'Perform troubleshooting, corrective action, and process improvement on the production line; replaced packaging to reduce product complaints, cutting returns to nearly one-fifth of the usual level.',
      'Coordinate product and packaging development across formulation, product format, positioning, sampling, and customer feedback evaluation.',
      'Support B2B development, outlet partnerships, commercial proposals, and promotions.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-msc',
    degree: 'Master of Science (M.Sc.), Animal Science',
    institution: 'Universitas Gadjah Mada (UGM)',
    period: '2021 – 2025',
    gpa: 'GPA 3.81 / 4.00',
    focus: 'Meat Product Processing and Fermentation',
  },
  {
    id: 'edu-spt',
    degree: 'Bachelor of Animal Science (S.Pt.), Animal Science and Industry',
    institution: 'Universitas Gadjah Mada (UGM)',
    period: '2012 – 2020',
    gpa: 'GPA 2.83 / 4.00',
    focus: 'Meat Product Processing',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-gmp',
    title: 'GMP / Good Food Manufacturing Practices (CPPOB)',
    issuer: 'National Standardization Agency of Indonesia',
    date: 'June 2026',
  },
  {
    id: 'cert-iso45001',
    title: 'Occupational Health and Safety Management System (SNI ISO 45001:2018)',
    issuer: 'National Standardization Agency of Indonesia',
    date: 'June 2026',
  },
  {
    id: 'cert-qaqc',
    title: 'QA and QC in Food Industry',
    issuer: 'Makin Ahli',
    date: 'May 2025',
  },
  {
    id: 'cert-haccp',
    title: 'HACCP Document Development',
    issuer: 'Makin Ahli',
    date: 'May 2025',
  },
  {
    id: 'cert-food-safety',
    title: 'Food Safety (GMP, HACCP, ISO, FSSC)',
    issuer: 'Makin Ahli',
    date: 'April 2025',
  },
  {
    id: 'cert-rnd',
    title: 'R&D in Food Industry',
    issuer: 'Makin Ahli',
    date: 'April 2025',
  },
];

export const ORGANIZATIONAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-gallusia',
    role: 'Production Staff',
    organization: 'BPPM Gallusia, Faculty of Animal Science, UGM',
    period: 'July 2012 – February 2017',
    bullets: [
      'Planned and carried out media projects for public communication, including documentation, design, and fundraising.',
      'Mentored new and existing members who wanted to improve their skills.',
    ],
  },
  {
    id: 'act-kkn',
    role: 'Agro Cluster Coordinator',
    organization: 'KKN PPM UGM, Aluh-Aluh, South Kalimantan',
    period: 'June – August 2016',
    bullets: [
      'Coordinated the programs of all agro cluster members to completion.',
      'Collaborated with fellow members, other clusters, and local government on community development.',
    ],
  },
  {
    id: 'act-denpasar',
    role: 'Field Work Practice',
    organization: 'Center for Superior Livestock Breeding and Forage, Denpasar',
    period: 'January – February 2016',
    bullets: [
      'Assisted with Bali cattle operations and breeding, feeding management, and livestock health monitoring.',
      'Recorded livestock performance data and assisted farm workers.',
    ],
  },
  {
    id: 'act-founder',
    role: 'Founder',
    organization: 'Komunitas Aksi Kepedulian Anak Remaja, Singkawang',
    period: 'January 2013 – January 2015',
    bullets: [
      'Founded a youth creativity platform that made an impact on the community and designed programs to increase youth participation in collaboration with local government.',
    ],
  },
];
