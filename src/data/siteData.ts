export type LanguageCode = 'en' | 'hi' | 'ja';

export const GENERATED_IMAGES = {
  heroEnterpriseSkyline: '/src/assets/images/hero_enterprise_skyline_1798088459756.jpg',
  heroDataCenter: '/src/assets/images/hero_ai_datacenter_1798087771767.jpg',
  heroGlobalNetwork: '/src/assets/images/hero_global_network_1798087772102.jpg',
  aboutCampus: '/src/assets/images/about_vision_campus_1798087771790.jpg',
  excellenceLab: '/src/assets/images/excellence_center_lab_1798087773153.jpg',
  careersWorkplace: '/src/assets/images/careers_workplace_1798087773659.jpg',
  solAiNeural: '/src/assets/images/sol_ai_neural_1798088459170.jpg',
  solCybersecurity: '/src/assets/images/sol_cybersecurity_1798088461738.jpg',
  solSmartManufacturing: '/src/assets/images/sol_smart_manufacturing_1798088460924.jpg',
  solCloudFiber: '/src/assets/images/sol_cloud_fiber_1798088460873.jpg',
  solDigitalBusiness: '/src/assets/images/sol_digital_business_1798088460338.jpg',
  indAviation: '/src/assets/images/ind_aviation_1798089250865.jpg',
  indLogistics: '/src/assets/images/ind_logistics_1798089251148.jpg',
  ecuBiometricsLab: '/src/assets/images/ecu_biometrics_lab_1798089250597.jpg',
  ecuRetailPos: '/src/assets/images/ecu_retail_pos_1798089250060.jpg',
  mfgHeroWide: '/src/assets/images/mfg_hero_wide_1798089253252.jpg',
  heroStreamlining: '/src/assets/images/hero_streamlining_clean_1798103211134.jpg',
  heroBlogEditorial: '/src/assets/images/hero_blog_v2_1798102820824.jpg',
  heroAviationTerminal: '/src/assets/images/hero_aviation_v2_1798102816771.jpg',
};

export interface HeroPanelItem {
  id: string;
  heading: string;
  eyebrow: string;
  description: string;
  to: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface SolutionUnit {
  id: string;
  slug: string;
  path: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  overview: string[];
  capabilities: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface IndustrySector {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  overview: string[];
  focusAreas: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface ManufacturingServiceBlock {
  id: string;
  index: string;
  title: string;
  description: string;
  points: string[];
  image: string;
  imageAlt: string;
  iconName: 'Layers' | 'Server' | 'Leaf' | 'Cpu' | 'Wrench' | 'Headphones';
}

export interface EcuUnit {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  category: 'AI & Analytics' | 'Biometrics & ID' | 'Retail Systems' | 'Network & Cloud' | 'Security & Privacy';
  summary: string;
  highlights: string[];
  relatedPath: string;
  image: string;
  imageAlt: string;
}

export interface ResourceItem {
  id: string;
  type: 'Whitepaper' | 'Solution Brief' | 'Brochure' | 'Case Guide';
  topic: string;
  title: string;
  meta: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface AnnouncementItem {
  id: string;
  date: string;
  year: string;
  category: 'Press Release' | 'Announcement' | 'Event';
  title: string;
  summary: string;
  content: string[];
  path?: string;
}

export type BlogCategory =
  | 'Artificial Intelligence'
  | 'Digital Transformation'
  | 'Smart Cities'
  | 'Manufacturing'
  | 'Biometrics'
  | 'Technology Innovation';

export interface NewsItem {
  id: string;
  slug: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  title: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface CaseStudyItem {
  id: string;
  industry: string;
  title: string;
  summary: string;
  outcome: string;
  location: string;
  challenge: string;
  approach: string;
  results: string[];
  targetPath: string;
  image: string;
  imageAlt: string;
}

export interface OpenRole {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  summary: string;
}

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    langLabel: string;
    tagline: string;
    nav: {
      solutions: string;
      industries: string;
      products: string;
      about: string;
      resources: string;
    };
    searchPlaceholder: string;
  }
> = {
  en: {
    langLabel: 'India | English',
    tagline: 'Orchestrating a Brighter World',
    nav: {
      solutions: 'Solutions',
      industries: 'Industries',
      products: 'Products',
      about: 'About Us',
      resources: 'Resources',
    },
    searchPlaceholder: 'Search solutions, industries, products, blogs, or press releases...',
  },
  hi: {
    langLabel: 'भारत | हिन्दी',
    tagline: 'उज्जवल विश्व का समन्वय',
    nav: {
      solutions: 'समाधान',
      industries: 'उद्योग',
      products: 'उत्पाद',
      about: 'हमारे बारे में',
      resources: 'संसाधन',
    },
    searchPlaceholder: 'समाधान, उद्योग, उत्पाद, ब्लॉग या प्रेस विज्ञप्ति खोजें...',
  },
  ja: {
    langLabel: 'India | 日本語',
    tagline: 'Orchestrating a Brighter World',
    nav: {
      solutions: 'ソリューション',
      industries: '業種別',
      products: '製品',
      about: '企業情報',
      resources: 'リソース',
    },
    searchPlaceholder: 'ソリューション・業種・製品・ブログ・プレスリリースを検索...',
  },
};

// Homepage Hero: Three promotional carousel slides linking to internal React Router pages
export const HERO_PANELS: HeroPanelItem[] = [
  {
    id: 'streamlining',
    eyebrow: 'SMART MANUFACTURING',
    heading: 'Streamlining',
    description:
      'Accelerating your Smart Factory Journey with Intelligent ERP, AI and IoT Solutions.',
    to: '/industries/manufacturing',
    ctaLabel: 'Explore',
    image: GENERATED_IMAGES.heroStreamlining,
    imageAlt: 'Expansive Industry 4.0 smart factory with synchronized robotic assembly lines',
  },
  {
    id: 'blog-mi-eye',
    eyebrow: 'FEATURED STORY',
    heading: 'Blog',
    description:
      'NEC Mi-Eye: AI Video Analytics Solution for Smarter, Safer Urban Spaces in India.',
    to: '/blog',
    ctaLabel: 'Explore',
    image: GENERATED_IMAGES.heroBlogEditorial,
    imageAlt: 'Technology leaders reviewing business intelligence and digital transformation insights overlooking a twilight city skyline',
  },
  {
    id: 'aviation-id',
    eyebrow: 'DIGITAL IDENTITY',
    heading: 'Aviation',
    description:
      'A seamless, efficient and safe travel experience with Digital ID.',
    to: '/industries/aviation',
    ctaLabel: 'Explore',
    image: GENERATED_IMAGES.heroAviationTerminal,
    imageAlt: 'Bright modern international airport terminal concourse with glass facade and commercial aircraft outside',
  },
];

// Nine official Solutions & Services categories
export const SOLUTION_UNITS: SolutionUnit[] = [
  {
    id: 'ai-platform',
    slug: 'ai-platform',
    path: '/solutions/ai-platform',
    index: '01',
    title: 'Artificial Intelligence Platform',
    shortTitle: 'AI Platform',
    category: 'Applied Intelligence',
    summary:
      'Production-ready enterprise AI, video analytics, computer vision, and governed generative intelligence engineered for real-world accuracy.',
    overview: [
      'NEC India’s Artificial Intelligence Platform bridges cutting-edge machine learning research with dependable enterprise deployment across manufacturing, urban safety, finance, and mobility.',
      'Built around explainability, data residency, and continuous model monitoring, the platform accelerates adoption while honoring strict compliance requirements.',
    ],
    capabilities: [
      'NEC Mi-Eye style AI video analytics for smarter, safer urban spaces',
      'Computer vision inspection for automated factory quality assurance',
      'Private retrieval-augmented enterprise knowledge systems with access controls',
      'Structured MLOps pipelines covering evaluation, drift alerts, and audit logs',
    ],
    outcomes: [
      'Faster operational triage across high-volume environments',
      'Reusable enterprise AI modules shortening pilot-to-production timelines',
    ],
    image: GENERATED_IMAGES.solAiNeural,
    imageAlt: 'Enterprise AI researchers examining network visualizations on a large glass wall display',
  },
  {
    id: 'cloud-computing',
    slug: 'cloud-computing',
    path: '/solutions/cloud-computing',
    index: '02',
    title: 'Cloud Computing',
    shortTitle: 'Cloud Computing',
    category: 'Infrastructure',
    summary:
      'Hybrid, private, and multi-cloud foundations built for high availability, regional data residency, and sustainable workload economics.',
    overview: [
      'Modern enterprises balance agility with strict sovereignty and uptime expectations. Our cloud engineering practice designs resilient landing zones tailored to regulated industries.',
      'From phased legacy migration to container orchestration and FinOps optimization, teams execute transitions without disrupting mission-critical operations.',
    ],
    capabilities: [
      'Secure hybrid and sovereign cloud landing zone architecture',
      'Zero-downtime application modernization and container migration',
      'Automated disaster recovery and multi-region failover engineering',
      'Continuous FinOps governance and energy-aware workload scheduling',
    ],
    outcomes: [
      'Consistent deployment standards across multi-cloud engineering teams',
      'Predictable scaling and improved infrastructure cost visibility',
    ],
    image: GENERATED_IMAGES.heroDataCenter,
    imageAlt: 'Symmetric enterprise data center aisle supporting hybrid cloud workloads',
  },
  {
    id: 'dpdu',
    slug: 'digital-platform-delivery-unit',
    path: '/solutions/digital-platform-delivery-unit',
    index: '03',
    title: 'Digital Platform Delivery Unit',
    shortTitle: 'DPDU',
    category: 'Platform Engineering',
    summary:
      'Dedicated delivery engineering unit designing, integrating, and scaling cloud-native digital platforms for global enterprise clients.',
    overview: [
      'The Digital Platform Delivery Unit (DPDU) brings together full-stack architects, DevSecOps engineers, and domain consultants to accelerate platform programs from discovery to global rollout.',
      'Structured delivery governance ensures predictable velocity, measurable quality gates, and maintainable codebases built for multi-year evolution.',
    ],
    capabilities: [
      'API-first microservices and event-driven platform architecture',
      'Automated CI/CD pipelines with integrated security scanning',
      'Enterprise data lake and analytics engineering foundations',
      'Cross-functional agile pods aligned to business outcomes',
    ],
    outcomes: [
      'Shortened release cycles across distributed engineering estates',
      'Higher reliability through automated testing and observability by design',
    ],
    image: GENERATED_IMAGES.solDigitalBusiness,
    imageAlt: 'Enterprise technology consultants planning digital platform delivery in a glass boardroom',
  },
  {
    id: 'excellence-center-unit',
    slug: 'excellence-center-unit',
    path: '/solutions/excellence-center-unit',
    index: '04',
    title: 'Excellence Center Unit',
    shortTitle: 'Excellence Center Unit',
    category: 'Innovation & R&D',
    summary:
      'Building a centre of technology and domain competencies driven by innovation across biometrics, retail, mobile networks, and global delivery.',
    overview: [
      'The Excellence Center Unit harnesses Indian engineering excellence to co-develop, test, and scale NEC solutions for India and global markets.',
      'Home to specialized centers including N-BEC, N-REC, NMEC, and SEI-ODC, the unit anchors continuous innovation and applied product engineering.',
    ],
    capabilities: [
      'NEC Biometrics Excellence Center (N-BEC)',
      'NEC Retail Excellence Center (N-REC)',
      'NEC Mobile Networks Excellence Centre (NMEC)',
      'SEI-ODC global offshore software engineering',
    ],
    outcomes: [
      'Rapid translation of R&D concepts into production-grade global offerings',
      'Deep domain competency centers supporting worldwide customer rollouts',
    ],
    image: GENERATED_IMAGES.excellenceLab,
    imageAlt: 'NEC Excellence Center demonstration hall with curved screen and senior engineers',
  },
  {
    id: 'gdc',
    slug: 'global-development-delivery-center',
    path: '/solutions/global-development-delivery-center',
    index: '05',
    title: 'Global Development and Delivery Center',
    shortTitle: 'GDC',
    category: 'Global Engineering',
    summary:
      'Multi-location engineering hubs delivering mission-critical software development, testing, and managed operations for global enterprises.',
    overview: [
      'Our Global Development and Delivery Center scales cross-border engineering collaboration with disciplined Japanese quality standards and agile Indian engineering depth.',
      'Distributed hubs coordinate seamlessly across time zones to modernize core enterprise applications, networks, and cloud platforms.',
    ],
    capabilities: [
      'End-to-end application development and legacy modernization',
      'Automated quality assurance and performance engineering labs',
      '24/7 managed application and infrastructure operations',
      'Bilingual project governance aligning global stakeholders',
    ],
    outcomes: [
      'Dependable engineering scale supporting multi-year global programs',
      'Unified quality benchmarks across offshore and onshore delivery teams',
    ],
    image: GENERATED_IMAGES.careersWorkplace,
    imageAlt: 'Engineers and architects collaborating across modern global delivery workspaces',
  },
  {
    id: 'jccs',
    slug: 'japan-communications-consulting',
    path: '/solutions/japan-communications-consulting',
    index: '06',
    title: 'Japan Communications and Consulting Services',
    shortTitle: 'JCCS',
    category: 'Advisory & Integration',
    summary:
      'Specialized bilingual consulting, cross-cultural project bridging, and business process integration connecting Japan and India operations.',
    overview: [
      'Japan Communications and Consulting Services (JCCS) bridges language, process, and business-culture gaps so collaborative Japan–India engineering initiatives execute smoothly.',
      'Consultants support requirements discovery, executive alignment, and technical documentation across manufacturing, retail, finance, and IT programs.',
    ],
    capabilities: [
      'Bilingual Japanese–English business and technical bridge engineering',
      'Cross-border enterprise transformation and localization advisory',
      'Governance alignment, quality reporting, and stakeholder workshops',
      'Process harmonization between headquarters and India subsidiaries',
    ],
    outcomes: [
      'Clear requirement fidelity and fewer cross-border delivery misunderstandings',
      'Accelerated integration between Japanese headquarters and Indian delivery hubs',
    ],
    image: GENERATED_IMAGES.heroGlobalNetwork,
    imageAlt: 'Global corporate headquarters glass atrium symbolizing Japan and India collaboration',
  },
  {
    id: 'nmec',
    slug: 'nec-mobile-excellence-center',
    path: '/solutions/nec-mobile-excellence-center',
    index: '07',
    title: 'NEC Mobile Excellence Center',
    shortTitle: 'NMEC',
    category: 'Telecom & Networks',
    summary:
      'Dedicated telecom engineering center advancing mobile communication systems, optical transport, Open 5G, and iPASOLINK technologies.',
    overview: [
      'NEC Mobile Excellence Center engineers hardware-aware software, wireless network management platforms, and ultra-reliable transport systems supporting telecom operators worldwide.',
      'Teams collaborate closely on carrier-grade resilience, interoperability testing, and next-generation mobile backhaul optimization.',
    ],
    capabilities: [
      'iPASOLINK microwave transport system software and validation',
      'Open RAN and 5G core integration engineering',
      'Automated network assurance and telemetry dashboards',
      'Embedded software, protocol verification, and lab benchmarking',
    ],
    outcomes: [
      'High-capacity carrier connectivity built for dense urban and rural corridors',
      'Reduced fault resolution cycles through automated network diagnostics',
    ],
    image: GENERATED_IMAGES.solCloudFiber,
    imageAlt: 'High-density telecom fiber optic switches carrying carrier-grade mobile network traffic',
  },
  {
    id: 'pii-deidentification',
    slug: 'pii-deidentification-platform',
    path: '/solutions/pii-deidentification-platform',
    index: '08',
    title: 'PII De-identification Platform',
    shortTitle: 'PII De-identification',
    category: 'Data Privacy & Security',
    summary:
      'Automated privacy engineering platform detecting, masking, and anonymizing sensitive personally identifiable information across enterprise datasets.',
    overview: [
      'As enterprises expand analytics and AI initiatives under tightening privacy frameworks, protecting sensitive personal data without degrading analytical utility is essential.',
      'Our PII De-identification Platform automatically scans structured tables, logs, and unstructured documents to apply policy-driven masking, tokenization, and anonymization.',
    ],
    capabilities: [
      'Automated discovery and classification of sensitive personal attributes',
      'Format-preserving tokenization, pseudonymization, and dynamic masking',
      'Policy templates supporting DPDP Act and global privacy readiness',
      'Comprehensive audit lineage for security and compliance officers',
    ],
    outcomes: [
      'Safer data sharing for analytics, testing, and AI model evaluation',
      'Measurable reduction in sensitive data exposure across enterprise estates',
    ],
    image: GENERATED_IMAGES.solCybersecurity,
    imageAlt: 'Cybersecurity and privacy operations room monitoring sensitive enterprise data governance',
  },
  {
    id: 'smart-automation',
    slug: 'smart-automation-services',
    path: '/solutions/smart-automation-services',
    index: '09',
    title: 'Smart Automation & Services',
    shortTitle: 'Smart Automation',
    category: 'Operations Excellence',
    summary:
      'Intelligent workflow automation, robotic process orchestration, and closed-loop IT operations enhancing enterprise agility and reliability.',
    overview: [
      'Smart Automation & Services eliminates repetitive manual handoffs across finance, supply chain, manufacturing support, and IT service management.',
      'By combining workflow orchestration with AI classification and human-in-the-loop checkpoints, teams maintain control while dramatically improving turnaround times.',
    ],
    capabilities: [
      'Enterprise robotic process automation (RPA) and workflow integration',
      'AIOps event correlation and automated incident triage',
      'Document capture and intelligent invoice or compliance processing',
      'End-to-end SLA dashboards tracking cycle time and exception rates',
    ],
    outcomes: [
      'Lower manual processing effort across high-volume back-office workflows',
      'Consistent accuracy with transparent exception escalation paths',
    ],
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Precision automated facility demonstrating synchronized workflow and robotic automation',
  },
];

// Six official Industries categories
export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'aviation',
    slug: 'aviation',
    path: '/industries/aviation',
    title: 'Aviation',
    shortTitle: 'Aviation',
    subtitle: 'A Seamless, Efficient and Safe Travel Experience with Digital ID',
    summary:
      'Biometric boarding e-gates, passenger flow analytics, and integrated airport operations systems supporting faster, safer air travel.',
    overview: [
      'Modern airports balance surging passenger volumes with stringent safety expectations. Our aviation portfolio integrates biometric Digital ID, baggage reconciliation, and terminal operations intelligence into unified passenger journeys.',
      'Designed around open aviation standards, solutions help airport operators lower queue times and gain live terminal visibility from curb to gate.',
    ],
    focusAreas: [
      'Paperless biometric boarding and touchless security checkpoints',
      'Terminal flow prediction and gate allocation optimization',
      'Unified airport operations center (AODB) integration',
      'Cyber-resilient network infrastructure across airside and landside zones',
    ],
    outcomes: [
      'Shorter check-in and boarding wait times during peak departures',
      'Higher throughput without compromising identity assurance',
    ],
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'Modern international airport concourse with sleek biometric boarding e-gates at twilight',
  },
  {
    id: 'manufacturing',
    slug: 'manufacturing',
    path: '/industries/manufacturing',
    title: 'Smart Manufacturing',
    shortTitle: 'Smart Manufacturing',
    subtitle: 'Accelerating Digitalization in Manufacturing',
    summary:
      'Intelligent ERP, Industrial IoT, AI visual inspection, and IT-OT integration powering connected, lower-cost Industry 4.0 factories.',
    overview: [
      'Global manufacturers are uniting physical shop-floor machinery with intelligent enterprise IT systems to gain end-to-end visibility, precision quality, and agile supply-chain execution.',
      'NEC India delivers integrated ERP modernization, Industrial IoT/AI, plant infrastructure, sustainability monitoring, and round-the-clock managed support tailored to discrete and process manufacturers.',
    ],
    focusAreas: [
      'Intelligent ERP modernization and MES-to-ERP integration',
      'Industrial IoT telemetry and predictive asset maintenance',
      'AI-powered optical defect detection and quality analytics',
      'IT/OT convergence, plant cybersecurity, and energy optimization',
    ],
    outcomes: [
      'Higher equipment efficiency and reduced unplanned downtime',
      'Consolidated visibility spanning plants, inventory, and suppliers',
    ],
    image: GENERATED_IMAGES.mfgHeroWide,
    imageAlt: 'Expansive Industry 4.0 smart factory floor with synchronized robotic assembly lines',
  },
  {
    id: 'enterprise-solution',
    slug: 'enterprise-solution',
    path: '/industries/enterprise-solution',
    title: 'Enterprise Solution',
    shortTitle: 'Enterprise Solution',
    subtitle: 'Resilient Digital Core & Workplace Modernization for Growing Enterprises',
    summary:
      'Integrated ERP, cloud platforms, secure collaboration networks, and managed IT operations built for multi-site corporate efficiency.',
    overview: [
      'Enterprises operating across regional offices, retail networks, and partner ecosystems require unified digital cores that remain agile, secure, and cost-disciplined.',
      'Our enterprise practice harmonizes core business software, data analytics, hybrid cloud foundations, and identity security into dependable operating platforms.',
    ],
    focusAreas: [
      'Core ERP, finance, and enterprise resource integration',
      'Hybrid cloud migration and resilient workplace connectivity',
      'Zero-trust identity, endpoint, and data privacy governance',
      '24/7 managed IT services backed by clear operational SLAs',
    ],
    outcomes: [
      'Unified reporting across regional business units and subsidiaries',
      'Predictable infrastructure reliability and lower maintenance complexity',
    ],
    image: GENERATED_IMAGES.solDigitalBusiness,
    imageAlt: 'Senior enterprise leaders discussing digital transformation in a glass conference room',
  },
  {
    id: 'intelligent-transport',
    slug: 'intelligent-transport-solutions',
    path: '/industries/intelligent-transport-solutions',
    title: 'Intelligent Transport Solutions',
    shortTitle: 'Intelligent Transport',
    subtitle: 'Safer, Smarter Urban Transit & Connected Highway Corridors',
    summary:
      'Automated fare collection, live bus dispatch, adaptive traffic management, and commuter information platforms for modern cities.',
    overview: [
      'Growing metropolitan corridors rely on coordinated public mobility to reduce congestion, shorten commutes, and lower urban emissions.',
      'We design open-architecture intelligent transport platforms uniting onboard fleet telemetry, smart fare gates, adaptive signals, and central command dashboards.',
    ],
    focusAreas: [
      'Unified bus rapid transit (BRT) fleet scheduling and tracking',
      'Automated fare collection (AFC) supporting contactless open-loop cards',
      'Adaptive corridor signal control and incident detection',
      'Real-time passenger information displays and mobile updates',
    ],
    outcomes: [
      'Improved schedule adherence and peak-hour commuter capacity',
      'Single operational view coordinating transit agencies and city traffic teams',
    ],
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Modern metropolis skyline connected by elevated metro rail and illuminated expressways',
  },
  {
    id: 'logistics',
    slug: 'logistics-solutions',
    path: '/industries/logistics-solutions',
    title: 'Logistics Solutions',
    shortTitle: 'Logistics',
    subtitle: 'End-to-End Supply Chain Visibility & Automated Terminal Operations',
    summary:
      'Real-time cargo telemetry, smart warehouse tracking, port automation interfaces, and predictive routing across complex logistics networks.',
    overview: [
      'Modern freight, port, and warehousing operators require continuous visibility from inbound dock to last-mile delivery.',
      'Our logistics solutions connect IoT sensors, optical gate recognition, ERP inventory platforms, and predictive routing analytics to eliminate bottlenecks and shrink turnaround times.',
    ],
    focusAreas: [
      'Smart yard, port gate, and container tracking automation',
      'Real-time cold-chain condition monitoring and exception alerts',
      'Warehouse execution optimization and RFID/vision reconciliation',
      'Predictive fleet routing and carrier SLA performance dashboards',
    ],
    outcomes: [
      'Faster terminal gate turnaround and stronger shipment traceability',
      'Reduced spoilage and inventory discrepancy across distributed hubs',
    ],
    image: GENERATED_IMAGES.indLogistics,
    imageAlt: 'Automated container port and smart logistics hub illuminated beneath a deep blue twilight sky',
  },
  {
    id: 'public-solution',
    slug: 'public-solution',
    path: '/industries/public-solution',
    title: 'Public Solution',
    shortTitle: 'Public Solution',
    subtitle: 'Trusted Digital Public Infrastructure & Safer Smart Communities',
    summary:
      'Integrated city command centers, citizen service portals, public safety networks, and secure digital identity infrastructure.',
    overview: [
      'Governments and municipal agencies depend on dependable, citizen-centric digital infrastructure to improve service delivery, strengthen public safety, and advance urban sustainability.',
      'Our public sector programs unite command-and-control dashboards, resilient broadband connectivity, utility telemetry, and privacy-respecting identity frameworks.',
    ],
    focusAreas: [
      'Integrated Command and Control Centers (ICCC) for smart cities',
      'Public safety video analytics and emergency response coordination',
      'Municipal utility monitoring across water, lighting, and waste systems',
      'Secure citizen identity and e-governance platform integration',
    ],
    outcomes: [
      'Faster multi-agency coordination during civic events and emergencies',
      'Transparent, responsive digital services improving everyday urban life',
    ],
    image: GENERATED_IMAGES.aboutCampus,
    imageAlt: 'Modern civic and institutional glass campus surrounded by water and courtyard greenery',
  },
];

// Dedicated Products Catalog for /products
export const PRODUCTS_CATALOG: ProductCatalogItem[] = [
  {
    id: 'prod-mi-eye',
    name: 'NEC Mi-Eye Video Analytics',
    category: 'AI & Analytics',
    summary:
      'AI-driven urban and campus video analytics turning existing camera feeds into real-time situational safety and traffic intelligence.',
    highlights: [
      'Traffic flow counting, congestion alerts, and anomaly detection',
      'Edge-to-cloud processing minimizing bandwidth requirements',
      'Built for municipal command centers and large industrial campuses',
    ],
    relatedPath: '/blog',
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Connected metropolitan skyline monitored by intelligent urban mobility analytics',
  },
  {
    id: 'prod-digital-id',
    name: 'Digital ID & Biometric Gates',
    category: 'Biometrics & ID',
    summary:
      'High-accuracy face, fingerprint, and multi-modal verification platform enabling seamless, touchless aviation and enterprise entry.',
    highlights: [
      'Sub-second identity verification in high-volume airport terminals',
      'Privacy-by-design encrypted biometric template management',
      'Open API integration with airline and airport operations systems',
    ],
    relatedPath: '/industries/aviation',
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'International airport terminal equipped with biometric Digital ID e-gates',
  },
  {
    id: 'prod-smart-factory',
    name: 'Intelligent ERP & IIoT Suite',
    category: 'AI & Analytics',
    summary:
      'Integrated manufacturing software stack uniting ERP planning, OEE telemetry, optical defect detection, and predictive maintenance.',
    highlights: [
      'Live machine-to-ERP production tracking across multi-plant estates',
      'Automated surface defect screening reducing downstream rework',
      'Line-level energy and ESG emissions accounting',
    ],
    relatedPath: '/industries/manufacturing',
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Precision automated factory floor with synchronized industrial robotics',
  },
  {
    id: 'prod-retail-pos',
    name: 'Global Retail POS & Self-Checkout',
    category: 'Retail Systems',
    summary:
      'Modular point-of-sale and self-checkout hardware/software engineered for uninterrupted store operations across international chains.',
    highlights: [
      'Fast queue-busting self-checkout workflows and store dashboards',
      'Centralized inventory, pricing, and promotion synchronization',
      'Engineered and prototyped within N-REC',
    ],
    relatedPath: '/solutions/excellence-center-unit',
    image: GENERATED_IMAGES.ecuRetailPos,
    imageAlt: 'Minimalist matte-black and brushed aluminum retail POS and self-checkout kiosks',
  },
  {
    id: 'prod-ipasolink',
    name: 'iPASOLINK Mobile Transport',
    category: 'Network & Cloud',
    summary:
      'Carrier-grade microwave and optical transport platform providing ultra-reliable, high-capacity backhaul for 4G and 5G networks.',
    highlights: [
      'Compact energy-efficient design suited to dense urban deployments',
      'Automated link protection and predictive fault telemetry',
      'Supported by engineering teams in NMEC',
    ],
    relatedPath: '/solutions/nec-mobile-excellence-center',
    image: GENERATED_IMAGES.solCloudFiber,
    imageAlt: 'Carrier-grade fiber optic switches carrying high-capacity mobile network traffic',
  },
  {
    id: 'prod-pii-guard',
    name: 'PII De-identification Platform',
    category: 'Security & Privacy',
    summary:
      'Enterprise data privacy engine automatically identifying, masking, and tokenizing sensitive personal information across pipelines.',
    highlights: [
      'Automated discovery across structured databases and documents',
      'Format-preserving anonymization ready for AI and analytics teams',
      'Comprehensive audit trail supporting DPDP Act compliance',
    ],
    relatedPath: '/solutions/pii-deidentification-platform',
    image: GENERATED_IMAGES.solCybersecurity,
    imageAlt: 'Enterprise security and data privacy monitoring operations center',
  },
];

// Resources Library for /resources
export const RESOURCES_LIBRARY: ResourceItem[] = [
  {
    id: 'res-mfg-1',
    type: 'Whitepaper',
    topic: 'Smart Manufacturing',
    title: 'Blueprint for Practical Industry 4.0 Adoption Across Multi-Plant Estates',
    meta: 'PDF Presentation · 18 pages · Demo Resource',
    summary:
      'Structured roadmap detailing how manufacturers connect legacy PLC/SCADA equipment to Intelligent ERP and cloud analytics in measurable phases.',
    image: GENERATED_IMAGES.mfgHeroWide,
    imageAlt: 'Smart factory floor illustrating Industry 4.0 transformation',
  },
  {
    id: 'res-mfg-2',
    type: 'Solution Brief',
    topic: 'AI & Quality',
    title: 'Reducing Quality Rework With Edge AI Optical Inspection',
    meta: 'PDF Brief · 8 pages · Demo Resource',
    summary:
      'Architecture overview covering lighting calibration, edge inference latency, and defect feedback loops into supplier scorecards.',
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Automated manufacturing robotics demonstrating precision quality inspection',
  },
  {
    id: 'res-av-1',
    type: 'Case Guide',
    topic: 'Aviation',
    title: 'Touchless Digital ID Passenger Journeys for Modern Airports',
    meta: 'PDF Guide · 14 pages · Demo Resource',
    summary:
      'Deployment considerations for biometric e-gates, privacy-preserving consent flows, and peak-hour terminal throughput.',
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'Modern airport concourse featuring biometric Digital ID boarding gates',
  },
  {
    id: 'res-sec-1',
    type: 'Solution Brief',
    topic: 'Data Privacy',
    title: 'Securing Converged IT/OT Networks and Sensitive PII Data',
    meta: 'PDF Brief · 12 pages · Demo Resource',
    summary:
      'Practical zero-trust segmentation checklists, automated PII masking, and continuous anomaly response workflows.',
    image: GENERATED_IMAGES.solCybersecurity,
    imageAlt: 'Cybersecurity operations center monitoring global telemetry walls',
  },
  {
    id: 'res-ai-1',
    type: 'Brochure',
    topic: 'Urban Analytics',
    title: 'NEC Mi-Eye: Smarter, Safer Urban Spaces Overview',
    meta: 'PDF Brochure · 10 pages · Demo Resource',
    summary:
      'How real-time AI video analytics improves urban traffic coordination, emergency readiness, and municipal planning.',
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Connected urban highway and skyline illuminated at blue hour',
  },
  {
    id: 'res-ecu-1',
    type: 'Brochure',
    topic: 'Innovation',
    title: 'Excellence Center Unit: N-BEC, N-REC, NMEC & SEI-ODC Capabilities',
    meta: 'PDF Brochure · 16 pages · Demo Resource',
    summary:
      'Overview of engineering centers driving biometrics, retail POS, mobile communications, and global offshore delivery.',
    image: GENERATED_IMAGES.excellenceLab,
    imageAlt: 'NEC Excellence Center Unit demonstration theater',
  },
];

// Smart Manufacturing dedicated page content
export const MANUFACTURING_SERVICES: ManufacturingServiceBlock[] = [
  {
    id: 'erp-solutions',
    index: '01',
    title: 'ERP Solutions',
    description:
      'End-to-end enterprise resource planning connecting finance, procurement, human resources, and multi-plant production schedules across global delivery centers.',
    points: [
      'SAP Implementation',
      'SAP S/4 HANA Migration',
      'HRMS Implementation',
      'Global Offshore Development and Support',
    ],
    image: GENERATED_IMAGES.solDigitalBusiness,
    imageAlt: 'Enterprise technology leaders reviewing ERP implementation workflows in a boardroom',
    iconName: 'Layers',
  },
  {
    id: 'it-infra-si',
    index: '02',
    title: 'IT Infrastructure and System Integration',
    description:
      'Resilient data centers, cloud platforms, secure OT/IT networks, and unified communications engineered for uninterrupted manufacturing operations.',
    points: [
      'Data Center Services',
      'Cloud Infrastructure',
      'Network and Security',
      'Unified Communication',
    ],
    image: GENERATED_IMAGES.heroDataCenter,
    imageAlt: 'High-availability enterprise data center aisle powering industrial workloads',
    iconName: 'Server',
  },
  {
    id: 'efficiency-sustainability',
    index: '03',
    title: 'Business Efficiency & Sustainability Solutions',
    description:
      'Dependable enterprise systems and fault-tolerant compute paired with clear visual communication supporting leaner, more sustainable factories.',
    points: [
      'Enterprise Systems',
      'Fault-Tolerant Servers',
      'Communication Solutions',
      'Digital Displays',
    ],
    image: GENERATED_IMAGES.heroGlobalNetwork,
    imageAlt: 'Modern sustainable corporate campus architecture supporting enterprise operations',
    iconName: 'Leaf',
  },
  {
    id: 'industrial-iot-ai',
    index: '04',
    title: 'Industrial IoT / AI',
    description:
      'Connected factory machinery, machine learning models, and real-time analytics turning live equipment signals into proactive maintenance and performance insight.',
    points: [
      'Connected Machines',
      'Predictive Maintenance',
      'Remote Monitoring',
      'Performance Reporting and Analytics',
    ],
    image: GENERATED_IMAGES.solAiNeural,
    imageAlt: 'Applied AI specialists monitoring industrial telemetry and neural analytics displays',
    iconName: 'Cpu',
  },
  {
    id: 'manufacturing-services',
    index: '05',
    title: 'Manufacturing Services',
    description:
      'Domain-led shop-floor execution, automated warehousing, asset traceability, and intelligent video analytics spanning inbound logistics to dispatch.',
    points: [
      'Warehouse Management',
      'Manufacturing Execution Systems',
      'RFID Solutions',
      'Intelligent Video Analytics',
    ],
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Automated manufacturing robotics line representing connected shop-floor execution',
    iconName: 'Wrench',
  },
  {
    id: 'helpdesk-support',
    index: '06',
    title: 'Helpdesk Support',
    description:
      'Round-the-clock managed IT operations and responsive service desks keeping critical ERP, MES, and plant infrastructure online across every shift.',
    points: [
      'Managed Services',
      'Helpdesk Support',
      '24x7 System Monitoring',
    ],
    image: GENERATED_IMAGES.careersWorkplace,
    imageAlt: 'Global managed services and support engineering hub during active operations',
    iconName: 'Headphones',
  },
];

export const MANUFACTURING_BENEFITS = [
  {
    title: 'Centralized Monitoring',
    description:
      'Unified real-time visibility across lines, plants, inventory levels, and utility consumption from one operational command view.',
  },
  {
    title: 'Asset Efficiency',
    description:
      'Shift from reactive repairs to predictive maintenance, extending equipment lifespan and raising Overall Equipment Effectiveness (OEE).',
  },
  {
    title: 'Productivity',
    description:
      'Eliminate manual data reconciliation and unplanned stoppages so engineering and floor teams focus on higher-throughput output.',
  },
  {
    title: 'Cost Optimisation',
    description:
      'Lower scrap, rework, inventory carrying costs, and peak energy consumption through disciplined data-driven orchestration.',
  },
  {
    title: 'Data Security',
    description:
      'Safeguard intellectual property, production telemetry, and connected OT assets with zero-trust segmentation and continuous monitoring.',
  },
];

// Excellence Center Unit dedicated page content
export const ECU_CENTERS: EcuUnit[] = [
  {
    id: 'n-bec',
    code: 'N-BEC',
    title: 'NEC Biometrics Excellence Center (N-BEC)',
    tagline: 'Precision Biometric Engineering & Digital Identity Solutions',
    description:
      'N-BEC anchors research, engineering, and product development across core biometric modalities—delivering accurate, privacy-conscious digital identity platforms for aviation, financial services, enterprise access, and public infrastructure.',
    focusPoints: [
      'High-accuracy face recognition engineered for real-world lighting and motion',
      'Multi-modal fingerprint and iris identification systems at national scale',
      'Digital identity solutions supporting touchless passenger and citizen journeys',
      'Full-lifecycle product engineering, verification testing, and algorithm integration',
    ],
    image: GENERATED_IMAGES.ecuBiometricsLab,
    imageAlt: 'Precision optical camera hardware inside a minimalist biometrics research laboratory',
  },
  {
    id: 'n-rec',
    code: 'N-REC',
    title: 'NEC Retail Excellence Center (N-REC)',
    tagline: 'Global Point-of-Sale Engineering & Next-Generation Retail Technology',
    description:
      'N-REC partners with global retail product teams to architect, prototype, and engineer reliable point-of-sale platforms, store management software, and frictionless customer checkout experiences deployed across international chains.',
    focusPoints: [
      'Global point-of-sale (POS) and self-checkout platform engineering',
      'Rapid prototyping of connected store kiosks, sensors, and checkout workflows',
      'Retail consulting covering omnichannel inventory and store-back-office integration',
      'Rigorous hardware–software certification supporting continuous store uptime',
    ],
    image: GENERATED_IMAGES.ecuRetailPos,
    imageAlt: 'Modern retail technology innovation studio showcasing point-of-sale and self-checkout kiosks',
  },
  {
    id: 'nmec',
    code: 'NMEC',
    title: 'NEC Mobile Networks Excellence Centre (NMEC)',
    tagline: 'Mobile Communication Systems & iPASOLINK Engineering',
    description:
      'NMEC drives deep engineering expertise across mobile communication systems, wireless backhaul hardware and software, Open RAN architectures, and flagship iPASOLINK microwave transport technologies connecting modern telecom networks.',
    focusPoints: [
      'Mobile communication systems software architecture and lifecycle enhancement',
      'Coordinated hardware and embedded software development with global labs',
      'Carrier-grade network technology validation and interoperability benchmarking',
      'Core iPASOLINK technology engineering supporting resilient high-capacity backhaul',
    ],
    image: GENERATED_IMAGES.solCloudFiber,
    imageAlt: 'Carrier-grade telecom optical switches and mobile network transport infrastructure',
  },
  {
    id: 'sei-odc',
    code: 'SEI-ODC',
    title: 'SEI-ODC',
    tagline: 'Dedicated Offshore Development & Global Software Delivery',
    description:
      'SEI-ODC operates as a specialized offshore development center delivering disciplined software engineering, complex enterprise application development, quality assurance, and long-term maintenance supporting global NEC product lines.',
    focusPoints: [
      'Structured offshore development aligned with global engineering quality benchmarks',
      'Full-stack software engineering spanning cloud, embedded, and enterprise tiers',
      'Integrated global delivery coordination across India and Japan engineering teams',
      'Sustained application development, modernization, and L2/L3 lifecycle support',
    ],
    image: GENERATED_IMAGES.careersWorkplace,
    imageAlt: 'Software engineering team collaborating inside a sunlit offshore development center',
  },
];

// Sample Editorial Blog Articles spanning all six corporate technology categories
export const NEWS_ARTICLES: NewsItem[] = [
  {
    id: 'art-urban-video-analytics',
    slug: 'ai-video-analytics-for-smarter-safer-urban-spaces',
    category: 'Smart Cities',
    date: 'December 18, 2026',
    readTime: '5 min read',
    author: 'Urban Systems Editorial Team',
    featured: true,
    title: 'How AI Video Analytics Supports Smarter, Safer Urban Spaces',
    excerpt:
      'An overview of how computer vision models help municipal teams monitor traffic flow, identify roadway incidents faster, and coordinate city services from existing infrastructure.',
    content: [
      'Sample editorial article created for demonstration purposes; it does not make factual claims about proprietary products or deployments.',
      'Growing metropolitan corridors operate dense networks of camera feeds across intersections, transit hubs, and public plazas. Reviewing those feeds manually makes it difficult to spot congestion buildup, stalled vehicles, or safety hazards in time to intervene effectively.',
      'Modern edge-assisted video analytics layers turn raw video streams into structured, privacy-aware metadata—tracking vehicle counts, lane occupancy, and unusual movement patterns without storing unnecessary personal footage.',
      'When connected to city command workflows, planners can adjust signal timings dynamically, reduce idling emissions at busy junctions, and direct field responders more accurately during peak events or weather disruptions.',
    ],
    keyTakeaways: [
      'Edge processing lowers network bandwidth requirements across wide municipal deployments.',
      'Structured telemetry supports evidence-based transit planning and intersection tuning.',
      'Clear retention policies and anonymization keep urban analytics aligned with citizen privacy.',
    ],
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Modern Indian metropolitan skyline and connected highway corridors at twilight',
  },
  {
    id: 'art-industry-40-factories',
    slug: 'connecting-shop-floor-machinery-with-enterprise-erp',
    category: 'Manufacturing',
    date: 'December 11, 2026',
    readTime: '6 min read',
    author: 'Industrial Engineering Desk',
    featured: true,
    title: 'Connecting Shop-Floor Machinery With Intelligent ERP Systems',
    excerpt:
      'Practical integration patterns for bridging PLC telemetry, Manufacturing Execution Systems, and enterprise planning across multi-plant estates.',
    content: [
      'Sample editorial article created for demonstration purposes; it represents general Industry 4.0 engineering practices.',
      'Many manufacturing groups operate modern ERP platforms alongside decades-old production machinery. Without reliable middleware connecting Operational Technology (OT) and Information Technology (IT), supervisors spend hours reconciling shift sheets manually.',
      'Phased convergence starts with standardized data capture at critical bottleneck machines, streaming cycle time, downtime codes, and scrap counts into a shared time-series platform.',
      'Once cleansed, those operational metrics feed directly back into procurement, maintenance scheduling, and inventory forecasting—helping teams shift from reactive firefighting to predictable output.',
    ],
    keyTakeaways: [
      'Begin integration on high-impact bottleneck lines before rolling out plant-wide.',
      'Separate OT networks cleanly from corporate IT using zero-trust segmentation.',
      'Link machine status directly to maintenance tickets and spare-part planning.',
    ],
    image: GENERATED_IMAGES.mfgHeroWide,
    imageAlt: 'Expansive smart factory interior with automated assembly lines',
  },
  {
    id: 'art-responsible-ai-governance',
    slug: 'architectural-governance-for-enterprise-ai-adoption',
    category: 'Artificial Intelligence',
    date: 'December 04, 2026',
    readTime: '5 min read',
    author: 'Applied AI Practice',
    featured: true,
    title: 'Architectural Governance for Responsible Enterprise AI Adoption',
    excerpt:
      'Key engineering practices for data grounding, evaluation benchmarks, access control, and human oversight in production AI systems.',
    content: [
      'Sample editorial article created for demonstration purposes; all concepts describe general software architecture patterns.',
      'Moving machine learning and generative AI workflows out of sandbox pilots requires disciplined architecture. Organizations need traceability showing what source documents influenced an output, who accessed the workflow, and how model accuracy holds up over time.',
      'Leading teams decouple enterprise knowledge repositories from inference models, applying role-based retrieval controls alongside automated regression tests whenever prompts, datasets, or model weights change.',
      'Embedding human-in-the-loop checkpoints for high-stakes decisions preserves operational trust while letting teams realize steady productivity gains.',
    ],
    keyTakeaways: [
      'Maintain reproducible evaluation datasets before deploying model updates.',
      'Enforce role-based permissions inside retrieval pipelines rather than solely at the UI layer.',
      'Track drift, latency, and override rates continuously once workflows go live.',
    ],
    image: GENERATED_IMAGES.solAiNeural,
    imageAlt: 'Enterprise AI researchers examining structured analytics displays',
  },
  {
    id: 'art-biometric-airport-flows',
    slug: 'designing-privacy-first-biometric-passenger-journeys',
    category: 'Biometrics',
    date: 'November 24, 2026',
    readTime: '5 min read',
    author: 'Digital Identity Research Group',
    title: 'Designing Privacy-First Biometric Journeys for Modern Terminals',
    excerpt:
      'How opt-in digital identity tokens and encrypted template handling help travelers move smoothly through high-volume checkpoints.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'High-volume transport hubs face competing priorities: handling rising passenger counts while maintaining rigorous identity verification standards and clear traveler trust.',
      'Privacy-first architectures rely on explicit opt-in enrollment, short-lived cryptographic tokens tied to a single journey, and automated deletion once a passenger clears departure.',
      'When designed transparently with accessible manual lanes alongside automated e-gates, digital identity reduces repetitive paper checks while protecting individual choice.',
    ],
    keyTakeaways: [
      'Opt-in consent and transparent signage build traveler confidence.',
      'Automated template expiration minimizes long-term data retention risk.',
      'Accessible manual fallback lanes ensure inclusive terminal operations.',
    ],
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'International airport terminal concourse with streamlined boarding lanes',
  },
  {
    id: 'art-digital-transformation-cloud',
    slug: 'phased-cloud-modernization-for-regulated-enterprises',
    category: 'Digital Transformation',
    date: 'November 12, 2026',
    readTime: '4 min read',
    author: 'Cloud Architecture Team',
    title: 'Phased Cloud Modernization Without Disrupting Core Operations',
    excerpt:
      'Balancing regional data residency, hybrid uptime requirements, and predictable FinOps discipline during multi-year ERP and application transitions.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'Big-bang infrastructure cutovers expose regulated enterprises to unnecessary operational risk. Instead, modern engineering teams adopt a phased migration roadmap prioritizing high-value, low-coupling workloads first.',
      'Establishing secure landing zones with automated policy enforcement ensures every migrated service inherits consistent identity rules, encryption defaults, and observability hooks.',
      'Paired with ongoing FinOps tagging and right-sizing reviews, hybrid cloud estates scale predictably alongside business demand.',
    ],
    keyTakeaways: [
      'Automate security guardrails inside landing zones before migrating business workloads.',
      'Maintain dual-run validation windows for mission-critical finance and ERP systems.',
      'Measure unit infrastructure cost alongside availability SLAs.',
    ],
    image: GENERATED_IMAGES.heroDataCenter,
    imageAlt: 'Symmetric enterprise data center aisle supporting hybrid cloud workloads',
  },
  {
    id: 'art-edge-optical-inspection',
    slug: 'edge-computer-vision-in-precision-quality-assurance',
    category: 'Manufacturing',
    date: 'October 29, 2026',
    readTime: '5 min read',
    author: 'Industrial Engineering Desk',
    title: 'Applying Edge Computer Vision to Precision Quality Assurance',
    excerpt:
      'How low-latency optical inspection stations assist quality engineers by flagging subtle surface anomalies during high-speed production.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'Manual visual sampling on fast-moving assembly lines often detects subtle scratches, misalignments, or solder flaws only after large batches have progressed downstream.',
      'Combining calibrated LED lighting with edge inference hardware allows cameras to inspect every unit in milliseconds—routing questionable parts to a human verification station without halting line flow.',
      'Aggregating defect signatures over time also highlights upstream tooling wear or raw-material variation long before scrap rates climb.',
    ],
    keyTakeaways: [
      'Consistent lighting and mounting matter as much as model architecture.',
      'Edge inference avoids network latency constraints on fast assembly lines.',
      'Human verification loops help refine edge-case accuracy continuously.',
    ],
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Precision automated manufacturing line equipped with articulated robotic arms',
  },
  {
    id: 'art-nextgen-optical-networks',
    slug: 'resilient-transport-networks-for-connected-industries',
    category: 'Technology Innovation',
    date: 'October 14, 2026',
    readTime: '4 min read',
    author: 'Network Engineering Review',
    title: 'Resilient Optical & Wireless Transport for Connected Enterprises',
    excerpt:
      'Examining how redundant fiber backbones and intelligent traffic routing keep smart campuses, logistics ports, and airports connected.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'As logistics terminals, factories, and municipal campuses depend more heavily on real-time telemetry, underlying network reliability becomes just as critical as the applications themselves.',
      'Hybrid transport designs blend high-capacity optical fiber with microwave backup links and automated failover routing so isolated physical disruptions do not halt core operations.',
      'Energy-aware hardware tuning and telemetry-driven capacity planning further lower operating overhead across sprawling regional estates.',
    ],
    keyTakeaways: [
      'Redundant diverse-path routing protects uptime during physical link outages.',
      'Automated diagnostics reduce mean time to repair across distributed sites.',
      'Power-efficient transport gear contributes directly to sustainability goals.',
    ],
    image: GENERATED_IMAGES.solCloudFiber,
    imageAlt: 'High-density optical fiber switches supporting resilient enterprise connectivity',
  },
  {
    id: 'art-sustainable-digital-ops',
    slug: 'measuring-energy-efficiency-in-modern-digital-operations',
    category: 'Digital Transformation',
    date: 'September 30, 2026',
    readTime: '4 min read',
    author: 'Sustainability Insights Group',
    title: 'Measuring Energy Efficiency Across Modern Digital Operations',
    excerpt:
      'Practical telemetry frameworks helping industrial and corporate leaders track peak power demand, cooling overhead, and emissions targets.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'Reliable sustainability reporting starts with granular, auditable instrumentation. Organizations that rely solely on quarterly utility bills lack the resolution needed to pinpoint inefficient lines, idle compute clusters, or thermal losses.',
      'Deploying sub-metering across server halls and production cells unlocks hourly load visibility—enabling teams to stagger energy-intensive jobs off-peak and benchmark progress transparently across sites.',
    ],
    keyTakeaways: [
      'Sub-metering identifies idle loads often invisible in aggregated monthly bills.',
      'Scheduling non-urgent compute off-peak cuts both cost and grid carbon intensity.',
      'Auditable automated logs streamline annual ESG disclosures.',
    ],
    image: GENERATED_IMAGES.aboutCampus,
    imageAlt: 'Modern glass technology campus surrounded by green landscaped courtyards',
  },
  {
    id: 'art-logistics-port-automation',
    slug: 'real-time-visibility-across-connected-logistics-hubs',
    category: 'Technology Innovation',
    date: 'September 18, 2026',
    readTime: '5 min read',
    author: 'Supply Chain Technology Desk',
    title: 'Real-Time Visibility Across Connected Ports and Logistics Hubs',
    excerpt:
      'Unifying RFID checkpoints, optical gate recognition, and cloud dashboards to trim yard turnaround times and reduce shipment exceptions.',
    content: [
      'Sample editorial article created for demonstration purposes.',
      'Modern freight terminals coordinate thousands of container moves daily across road, rail, and sea interfaces. Information blind spots between yard gates and warehouse management systems quickly create costly truck queues.',
      'Automated gate recognition paired with RFID tracking and unified yard dashboards gives dispatchers live visibility into bay occupancy, dwell times, and cold-chain temperature alerts.',
    ],
    keyTakeaways: [
      'Automated gate capture accelerates truck throughput at peak shift changes.',
      'Cold-chain sensor alerts protect sensitive cargo before spoilage occurs.',
      'Shared visibility links carriers, port operators, and shippers cleanly.',
    ],
    image: GENERATED_IMAGES.indLogistics,
    imageAlt: 'Automated container port and connected logistics hub at blue hour',
  },
];

// Case Studies for Homepage Pick Up & /case-studies
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'case-smart-factory',
    industry: 'Smart Manufacturing',
    title: 'Connected Factory Telemetry Across Multi-Line Production Plants',
    summary:
      'Integrated ERP planning, edge optical inspection, and live OEE dashboards—helping lower downstream rework by 34% across three shifts.',
    outcome: '34% decrease in downstream rework in 6 months',
    location: 'Chennai & Pune · Precision Manufacturing',
    challenge:
      'Manual visual sampling missed subtle surface defects during high-speed runs, leading to rework and inconsistent quality reporting across sites.',
    approach:
      'Deployed calibrated edge optical stations connected to a centralized quality analytics console and linked defect trends directly into ERP scorecards.',
    results: [
      '34% reduction in downstream line rework in 6 months',
      'Consistent inspection calibration across three production facilities',
      'Integrated defect telemetry linked directly into supplier quality reviews',
    ],
    targetPath: '/industries/manufacturing',
    image: GENERATED_IMAGES.solSmartManufacturing,
    imageAlt: 'Automated precision manufacturing line equipped with articulated robotic arms',
  },
  {
    id: 'case-aviation-digital-id',
    industry: 'Aviation',
    title: 'Touchless Digital ID Boarding Program for High-Volume Terminals',
    summary:
      'Streamlined check-in, security clearance, and boarding gate throughput using privacy-preserving biometric verification.',
    outcome: '38% faster peak-hour boarding lane throughput',
    location: 'India · Aviation Infrastructure Demo',
    challenge:
      'Growing passenger volumes strained manual boarding pass and ID verification desks during peak morning and evening departure banks.',
    approach:
      'Integrated biometric e-gates with airline departure control systems and real-time terminal flow dashboards while encrypting all identity templates.',
    results: [
      '38% improvement in peak-hour lane throughput',
      'Shorter average queue times across domestic departure gates',
      'Privacy-respecting opt-in traveler onboarding workflow',
    ],
    targetPath: '/industries/aviation',
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'Modern airport concourse with sleek biometric Digital ID boarding e-gates',
  },
  {
    id: 'case-urban-mobility',
    industry: 'Intelligent Transport Solutions',
    title: 'Unified Intelligent Transit Command for a High-Growth Metro Corridor',
    summary:
      'Connected automated fare collection, bus dispatch, and live traffic dashboards across more than 1,200 daily commuter routes.',
    outcome: '28% shorter peak-hour commuter wait times',
    location: 'Western India · Public Sector Program',
    challenge:
      'Fragmented ticketing vendors and manual dispatch logs prevented transit authorities from responding to peak crowding in real time.',
    approach:
      'Engineered an open-architecture transit command platform uniting GPS telemetry, contactless fare gates, and dynamic commuter displays.',
    results: [
      '28% shorter average peak-hour passenger wait times',
      '99.94% fare platform availability across active stations',
      'Single operational dashboard unifying fleet, maintenance, and revenue data',
    ],
    targetPath: '/industries/intelligent-transport-solutions',
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Modern connected metropolitan corridor featuring elevated rail transit',
  },
];

// Information & Press Releases (for /, /information, /press-releases)
export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'press-20260922',
    date: '22 September 2026',
    year: '2026',
    category: 'Press Release',
    title:
      'NEC India and WingArc1st Expand Strategic Partnership to Bring Data Empowerment Solutions to India',
    summary:
      'Following a Master Distribution Agreement between NEC Corporation India Pvt. Ltd. and WingArc Singapore Pte. Ltd., NEC India expands access to Dr.Sum and MotionBoard across key sectors in India.',
    content: [
      'NEC Corporation India Pvt. Ltd. and WingArc1st Inc. expanded their strategic collaboration to bring data empowerment solutions to India following a Master Distribution Agreement (MDA) between NEC Corporation India and WingArc Singapore Pte. Ltd.',
      'The partnership focuses on Dr.Sum (enterprise data warehousing and analysis) and MotionBoard (data visualization and BI dashboards) across Enterprise, Financial Services, Manufacturing, and Public Sector/Government organizations.',
    ],
    path: '/press/20260922',
  },
  {
    id: 'press-20260428',
    date: 'April 27, 2026',
    year: '2026',
    category: 'Press Release',
    title:
      'NEC Corporation India Appoints Ichiro Kurihara as President and CEO to Lead Its Next Phase of Growth',
    summary:
      'Effective April 2026, nearly three-decade NEC veteran Ichiro Kurihara leads strategic direction, corporate governance, and business operations across India.',
    content: [
      'NEC Corporation India announced the appointment of Ichiro Kurihara as President and CEO, effective April 2026.',
      'With nearly three decades of experience across Asian markets—including the Philippines, Vietnam, Bangladesh, Sri Lanka, Indonesia, and Thailand—Kurihara focuses on sustainable growth, Indo-Japan collaboration, organizational capabilities, and workforce development.',
    ],
    path: '/press/20260428',
  },
  {
    id: 'press-20240213',
    date: 'February 13, 2024',
    year: '2024',
    category: 'Press Release',
    title:
      'NEC Corporation India Unveils Advanced Smart City Tech Products, Setting the Stage for Global Expansion',
    summary:
      'NEC India launches enhanced Global Smart City Suite solutions—NEC Mi-Command, NEC Mi-City, NEC Mi-Eye, and NEC Mi-WareSync—advancing its In India for India, From India for Global strategy.',
    content: [
      'NEC Corporation India unveiled enhanced technology solutions under its Global Smart City Suite to support smarter governance, resilient urban operations, and global expansion.',
      'The suite includes NEC Mi-Command (ICCC), NEC Mi-City (Citizen Engagement Portal), NEC Mi-Eye (Intelligent Video Analytics), and NEC Mi-WareSync (Warehouse Management System).',
    ],
    path: '/press/20240213',
  },
  {
    id: 'ann-1',
    date: 'December 18, 2026',
    year: '2026',
    category: 'Press Release',
    title: 'NEC India Strengthens Smart Manufacturing Portfolio With Integrated Industrial AI Practices',
    summary:
      'Demonstration press release covering expanded ERP, Industrial IoT, and automated optical inspection capabilities for manufacturers.',
    content: [
      'Demonstration notice: This press release is illustrative showcase content.',
      'NEC India has broadened its dedicated Smart Manufacturing engineering practice to help discrete and process manufacturers integrate shop-floor machinery with Intelligent ERP and real-time AI quality analytics.',
      'Specialized delivery teams across Noida, Bengaluru, and Pune support multi-plant transformation programs from initial readiness audit through 24/7 managed support.',
    ],
    path: '/press/smart-manufacturing-ai',
  },
  {
    id: 'ann-2',
    date: 'December 04, 2026',
    year: '2026',
    category: 'Announcement',
    title: 'Excellence Center Unit Introduces New Biometric & Retail Prototyping Studios',
    summary:
      'Demonstration update highlighting collaborative lab spaces for N-BEC and N-REC engineering teams serving global markets.',
    content: [
      'Demonstration notice: This announcement is illustrative showcase content.',
      'The new prototyping studios expand hands-on testing environments for touchless digital identity flows, optical biometrics calibration, and next-generation global point-of-sale kiosks.',
      'Enterprise leaders can schedule tailored briefing walkthroughs via our corporate contact team.',
    ],
  },
  {
    id: 'ann-3',
    date: 'November 19, 2026',
    year: '2026',
    category: 'Event',
    title: 'Enterprise Digital Transformation & Privacy Engineering Forum 2026',
    summary:
      'Demonstration event summary exploring PII de-identification, sovereign cloud readiness, and resilient hybrid operations.',
    content: [
      'Demonstration notice: This event notice is illustrative showcase content.',
      'Architects and enterprise CIOs gathered to examine practical frameworks for protecting sensitive personal data while advancing enterprise analytics and governed AI workloads.',
      'Key takeaways centered on format-preserving masking, automated lineage tracking, and zero-trust IT/OT segmentation.',
    ],
  },
  {
    id: 'ann-4',
    date: 'October 29, 2026',
    year: '2026',
    category: 'Press Release',
    title: 'Next-Generation Mobile Transport Benchmarking Completed at NMEC',
    summary:
      'Demonstration technical press release outlining iPASOLINK and Open RAN interoperability validation results.',
    content: [
      'Demonstration notice: This press release is illustrative showcase content.',
      'Engineers within the NEC Mobile Networks Excellence Centre completed automated interoperability benchmarking supporting high-capacity backhaul deployment across dense metropolitan networks.',
      'Testing emphasizes resilient fault recovery, energy efficiency, and simplified carrier operations management.',
    ],
  },
  {
    id: 'ann-5',
    date: 'September 14, 2026',
    year: '2026',
    category: 'Press Release',
    title: 'Advancing Touchless Aviation Experiences Through Biometric Digital ID Standards',
    summary:
      'Demonstration release summarizing open-standard interoperability testing for seamless airport passenger journeys.',
    content: [
      'Demonstration notice: This press release is illustrative showcase content.',
      'Our aviation engineering practice completed next-generation integration testing across check-in kiosks, security lanes, and automated boarding e-gates designed for high-density terminals.',
      'Architectures prioritize encrypted template storage and opt-in traveler control.',
    ],
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'role-1',
    title: 'Principal Cloud Solutions Architect',
    department: 'Cloud Computing',
    location: 'Bengaluru · Hybrid',
    experience: '10+ years',
    summary:
      'Lead hybrid cloud landing zone design and large-scale workload modernization for enterprise banking and telecom clients.',
  },
  {
    id: 'role-2',
    title: 'Lead Industrial IoT & Applied AI Engineer',
    department: 'Smart Manufacturing',
    location: 'Noida · Hybrid',
    experience: '6+ years',
    summary:
      'Architect production computer vision and predictive maintenance pipelines connecting factory telemetry to Intelligent ERP.',
  },
  {
    id: 'role-3',
    title: 'Biometrics Systems Engineer (N-BEC)',
    department: 'Excellence Center Unit',
    location: 'Bengaluru · On-site',
    experience: '5+ years',
    summary:
      'Develop and validate privacy-respecting face recognition and multi-modal digital identity platforms for global markets.',
  },
  {
    id: 'role-4',
    title: 'Senior Systems Engineer (NMEC / iPASOLINK)',
    department: 'Mobile Networks Excellence Centre',
    location: 'Noida · Hybrid',
    experience: '5+ years',
    summary:
      'Contribute to mobile communication systems, automated testing suites, and carrier network assurance tooling.',
  },
];

export const OFFICE_LOCATIONS = [
  {
    city: 'Noida (Corporate Headquarters)',
    address: 'Sector 135, Noida–Greater Noida Expressway, Uttar Pradesh 201304, India',
    phone: '+91 120 000 0100 (Demo)',
    email: 'corporate.info@nec-india-demo.example',
  },
  {
    city: 'Bengaluru (Excellence Center & Engineering Hub)',
    address: 'Outer Ring Road, Bellandur Technology Corridor, Bengaluru, Karnataka 560103',
    phone: '+91 80 000 0200 (Demo)',
    email: 'engineering.hub@nec-india-demo.example',
  },
  {
    city: 'Mumbai (Financial & Enterprise Office)',
    address: 'Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra 400051',
    phone: '+91 22 000 0300 (Demo)',
    email: 'mumbai.office@nec-india-demo.example',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy (Demonstration Notice)',
    sections: [
      'This multi-page website is an original frontend corporate demonstration inspired by enterprise technology architecture standards. It is not connected to a live corporate backend or external analytics service.',
      'No information entered into the Contact Us inquiry form, search overlay, or language switcher is transmitted to any third-party server or stored persistently. Form validation executes solely within your browser session.',
      'In a live corporate deployment, this policy would specify data controller identity, lawful processing grounds, retention periods, encryption safeguards, and individual rights under applicable regulations including India’s DPDP Act.',
    ],
  },
  terms: {
    title: 'Terms and Conditions (Demonstration Notice)',
    sections: [
      'All headlines, project metrics, article previews, downloadable resource cards, office numbers, and email addresses presented in this application are illustrative demonstration content.',
      'This application is an independent React implementation and is not affiliated with, endorsed by, or reproducing proprietary source code or copyrighted assets of NEC Corporation.',
      'Every navigation link, breadcrumb, route, search result, modal reader, resource card, and inquiry form operates locally in the browser.',
    ],
  },
};
