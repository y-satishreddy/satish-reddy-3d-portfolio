/**
 * @fileoverview Verified identity, narrative copy, 3D mood palettes, career history,
 * academic background, skill taxonomy, and service offerings for Satish Reddy Yettapu's
 * 3D interactive developer portfolio.
 */

/**
 * @typedef {Object} MoodPalette
 * @property {'cyber' | 'solar' | 'emerald' | 'aurora'} id - Unique shader & theme preset identifier.
 * @property {string} label - Display label for the theme switcher.
 * @property {string} tagline - Architectural mood descriptor.
 * @property {string} accentHex - Primary highlight hex color.
 * @property {string} secondaryHex - Secondary geometric accent hex color.
 * @property {string} tertiaryHex - Tertiary rim-light / particle hex color.
 * @property {string} bgHex - Deep canvas background hex color.
 * @property {string} glowRgba - CSS rgba glow string for HUD halos and active states.
 * @property {string} shaderMode - Shader uniform mode key consumed by the Three.js scene.
 */

/**
 * @typedef {Object} StatMetric
 * @property {string} id - Stable key for UI rendering.
 * @property {string} value - Verified numeric headline figure.
 * @property {string} label - Concise metric label.
 * @property {string} detail - Supporting context grounded in verified work.
 */

/**
 * @typedef {Object} ExperienceEntry
 * @property {string} id - Unique experience identifier.
 * @property {string} company - Employer or agency name.
 * @property {string} role - Official role title.
 * @property {string} period - Employment timeframe.
 * @property {string} location - Work city and country.
 * @property {string} summary - High-level architectural summary of the tenure.
 * @property {string[]} highlights - Verified engineering deliverables and responsibilities.
 * @property {string[]} stack - Verified technologies used in this role.
 */

/**
 * @typedef {Object} EducationEntry
 * @property {string} id - Unique identifier.
 * @property {string} degree - Academic program or qualification.
 * @property {string} institution - School or university name.
 * @property {string} location - City of study.
 * @property {string} period - Years attended.
 * @property {string} score - Verified CGPA.
 */

/**
 * @typedef {Object} CertificationEntry
 * @property {string} id - Unique identifier.
 * @property {string} title - Certification or internship title.
 * @property {string} issuer - Issuing organization.
 * @property {string} focus - Verified focus area.
 */

/**
 * @typedef {Object} SkillItem
 * @property {string} name - Technology or discipline name.
 * @property {string} focus - Verified role in production workflows.
 */

/**
 * @typedef {Object} SkillGroup
 * @property {string} id - Group identifier.
 * @property {string} title - Group heading.
 * @property {string} eyebrow - Short architectural category tag.
 * @property {string} description - Concise summary of how this stack is applied.
 * @property {SkillItem[]} items - Technologies and engineering practices in this group.
 */

/**
 * @typedef {Object} ServiceOffering
 * @property {string} id - Service identifier.
 * @property {string} number - Display index string.
 * @property {string} title - Service title.
 * @property {string} headline - Punchy value statement.
 * @property {string} description - Architectural scope description.
 * @property {string[]} deliverables - Concrete verified capabilities included.
 */

/**
 * Core identity, positioning copy, personal craft notes, and verified contact channels.
 * @type {Object}
 */
export const PROFILE = {
  fullName: 'Satish Reddy Yettapu',
  displayName: 'Satish Reddy',
  initials: 'SR',
  role: 'Full Stack Java Developer & Creative 3D Web Engineer',
  eyebrow: 'Java Spring Boot Architecture × Three.js Motion Craft',
  headline: 'Engineering resilient Java systems and sculptural 3D web experiences.',
  subheadline:
    '3 years building high-craft React, Three.js, GSAP, Java Spring Boot & cloud-native systems — from distributed microservices to interactive spatial interfaces.',
  philosophy:
    'Calm under complexity, deliberate in structure. I prioritize clean architecture, tactile motion, and long-term maintainability over quick shortcuts.',
  bio:
    'Rooted in Kadapa, educated across Vijayawada and Tirupati, and sharpened across engineering teams in Hyderabad and Ahmedabad, I bridge enterprise backend discipline with expressive WebGL and frontend craft.',
  personalCraft: {
    temperament: 'Calm, detail-oriented engineer who values architecture and quality over shortcuts.',
    interests: [
      {
        title: 'Chess Strategy',
        note: 'Pattern recognition, tempo control, and thinking several system states ahead.'
      },
      {
        title: 'Gardening',
        note: 'Patience, steady cultivation, and building environments designed to last.'
      }
    ]
  },
  location: {
    current: 'Hyderabad, India',
    roots: 'Kadapa, Andhra Pradesh',
    journey: ['Kadapa', 'Vijayawada', 'Tirupati', 'Ahmedabad', 'Hyderabad']
  },
  contact: {
    email: 'yettapusatishreddy@gmail.com',
    phone: '+91 9390526524',
    phoneHref: 'tel:+919390526524',
    emailHref: 'mailto:yettapusatishreddy@gmail.com'
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@y-satishreddy',
      url: 'https://github.com/y-satishreddy'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/ysatishreddy',
      url: 'https://www.linkedin.com/in/ysatishreddy'
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@satish_05',
      url: 'https://www.instagram.com/satish_05'
    }
  ]
};

/**
 * Verified hero statistics highlighting tenure, output, and team experience.
 * @type {StatMetric[]}
 */
export const HERO_STATS = [
  {
    id: 'experience',
    value: '3+',
    label: 'Years Experience',
    detail: 'Shipping Java Spring Boot backends and interactive frontend systems'
  },
  {
    id: 'websites-2026',
    value: '31+',
    label: 'Websites Shipped in 2026',
    detail: 'Interactive React, Next.js, Three.js, GSAP, Tailwind & WordPress builds'
  },
  {
    id: 'github-repos',
    value: '43',
    label: 'GitHub Repositories',
    detail: 'Open source experiments, microservices, AI agents & frontend builds'
  },
  {
    id: 'teams',
    value: '3',
    label: 'Enterprise & Agency Teams',
    detail: 'White Thoughts & Branding, Tech Mahindra, and ExcelR'
  }
];

/**
 * Four interactive 3D atmosphere presets controlling shader uniforms, scene lighting, and UI accents.
 * @type {MoodPalette[]}
 */
export const MOOD_PALETTES = [
  {
    id: 'cyber',
    label: 'Cyber',
    tagline: 'Precision electric cyan & indigo telemetry',
    accentHex: '#00F0FF',
    secondaryHex: '#6366F1',
    tertiaryHex: '#38BDF8',
    bgHex: '#050814',
    glowRgba: 'rgba(0, 240, 255, 0.34)',
    shaderMode: 'cyberGrid'
  },
  {
    id: 'solar',
    label: 'Solar',
    tagline: 'Architectural amber gold & molten copper',
    accentHex: '#FFB020',
    secondaryHex: '#F97316',
    tertiaryHex: '#FDE047',
    bgHex: '#120A05',
    glowRgba: 'rgba(255, 176, 32, 0.34)',
    shaderMode: 'solarFlare'
  },
  {
    id: 'emerald',
    label: 'Emerald',
    tagline: 'Botanical matrix jade & deep obsidian',
    accentHex: '#10B981',
    secondaryHex: '#06B6D4',
    tertiaryHex: '#6EE7B7',
    bgHex: '#04120E',
    glowRgba: 'rgba(16, 185, 129, 0.34)',
    shaderMode: 'emeraldPulse'
  },
  {
    id: 'aurora',
    label: 'Aurora',
    tagline: 'Violet horizon wave & prismatic rose',
    accentHex: '#A855F7',
    secondaryHex: '#EC4899',
    tertiaryHex: '#22D3EE',
    bgHex: '#0B0617',
    glowRgba: 'rgba(168, 85, 247, 0.34)',
    shaderMode: 'auroraWave'
  }
];

/**
 * Verified professional timeline across agency and enterprise environments.
 * @type {ExperienceEntry[]}
 */
export const EXPERIENCE = [
  {
    id: 'white-thoughts-branding',
    company: 'White Thoughts & Branding',
    role: 'Full Stack & Creative Frontend Developer',
    period: 'Jun 2025 – Present',
    location: 'Hyderabad, India',
    summary:
      'Dual-track engineering leadership: architecting fault-tolerant Skylimit e-commerce microservices in Java while shipping 31+ high-craft interactive brand and spatial web experiences.',
    highlights: [
      'Built Skylimit e-commerce backend services using Java, Spring Boot, Apache Kafka, and Resilience4j fault tolerance.',
      'Delivered 31+ interactive web experiences across React, Next.js, Three.js, GSAP, Tailwind CSS, and WordPress.',
      'Combined WebGL scenes, ScrollTrigger choreography, and smooth scrolling to elevate brand storytelling without sacrificing clarity.'
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Kafka',
      'Resilience4j',
      'React',
      'Next.js',
      'Three.js',
      'GSAP',
      'Tailwind CSS',
      'WordPress'
    ]
  },
  {
    id: 'tech-mahindra',
    company: 'Tech Mahindra',
    role: 'Associate Software Engineer',
    period: 'Oct 2024 – Mar 2025',
    location: 'Ahmedabad, India',
    summary:
      'Enterprise full-stack delivery supporting HR Management System services, database workflows, and responsive client-facing modules.',
    highlights: [
      'Supported HR Management System Java and Spring Boot REST APIs and structured database workflows.',
      'Built responsive UI components wired cleanly to backend endpoints via Fetch API and EmailJS integrations.',
      'Collaborated within enterprise engineering standards to maintain reliability across core HR workflows.'
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Responsive UI', 'Fetch API', 'EmailJS']
  },
  {
    id: 'excelr',
    company: 'ExcelR',
    role: 'Jr. Full Stack Developer',
    period: 'Jun 2023 – Jul 2024',
    location: 'Hyderabad, India',
    summary:
      'End-to-end engineering of academic and assessment platforms spanning relational data modeling, Spring Boot APIs, React interfaces, and AWS deployment.',
    highlights: [
      'Engineered the Student Placement Management System and Test Management System from backend schema to UI.',
      'Implemented persistence and business logic with Java, Spring Boot, Spring Data JPA, Hibernate, and MySQL.',
      'Built interactive React.js interfaces and deployed production builds onto AWS infrastructure.'
    ],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'React.js', 'AWS']
  }
];

/**
 * Verified academic credentials.
 * @type {EducationEntry[]}
 */
export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Sri Venkateshwara Engineering College',
    location: 'Tirupati, Andhra Pradesh',
    period: '2019 – 2023',
    score: '7.81 CGPA'
  },
  {
    id: 'intermediate-mpc',
    degree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    location: 'Vijayawada, Andhra Pradesh',
    period: '2017 – 2019',
    score: '9.98 CGPA'
  }
];

/**
 * Verified technical certifications and completed industry programs.
 * @type {CertificationEntry[]}
 */
export const CERTIFICATIONS = [
  {
    id: 'excelr-fullstack',
    title: 'Full Stack Developer Internship',
    issuer: 'ExcelR',
    focus: 'Java, Spring Boot, Hibernate, MySQL, React.js & AWS deployment'
  },
  {
    id: 'ibm-sql',
    title: 'SQL Certification',
    issuer: 'IBM',
    focus: 'Relational querying, schema design & database operations'
  }
];

/**
 * Four structured capability pillars reflecting production full-stack and 3D creative engineering.
 * @type {SkillGroup[]}
 */
export const SKILL_GROUPS = [
  {
    id: 'frontend-3d-motion',
    title: 'Frontend & 3D Motion',
    eyebrow: '01 / Spatial & Interface Craft',
    description:
      'Tactile WebGL worlds, choreographed scroll timelines, and component architectures built with React 19, Next.js, and modern CSS.',
    items: [
      { name: 'React & React 19', focus: 'Primary UI Stack' },
      { name: 'Next.js & TypeScript', focus: 'Scalable Web Apps' },
      { name: 'Three.js & WebGL', focus: '3D Scenes & SVG Extrusion' },
      { name: 'GSAP (ScrollTrigger & ScrollSmoother)', focus: 'Motion Choreography' },
      { name: 'Lenis & Framer Motion', focus: 'Fluid Interaction' },
      { name: 'Tailwind CSS v4 & Vite', focus: 'Design Systems & Tooling' },
      { name: 'Canvas API & WebAudio Synth', focus: 'Interactive Sensory UX' },
      { name: 'WordPress, Swiper & lightGallery', focus: 'Agency & Brand Delivery' }
    ]
  },
  {
    id: 'java-microservices',
    title: 'Java & Microservices',
    eyebrow: '02 / Backend Architecture',
    description:
      'Production-grade JVM services engineered for fault tolerance, clean domain boundaries, and event-driven scale.',
    items: [
      { name: 'Java 17 & Java 21', focus: 'Core Backend Language' },
      { name: 'Spring Boot', focus: 'Service Architecture' },
      { name: 'Spring Cloud Gateway & Eureka', focus: 'Routing & Service Discovery' },
      { name: 'Spring Data JPA & Hibernate', focus: 'ORM & Domain Persistence' },
      { name: 'Apache Kafka', focus: 'Event-Driven Messaging' },
      { name: 'Resilience4j', focus: 'Circuit Breaking & Fault Tolerance' },
      { name: 'REST APIs & Fetch / EmailJS', focus: 'Service Integration' },
      { name: 'Python FastAPI & LLM Workflows', focus: 'AI Service Orchestration' }
    ]
  },
  {
    id: 'databases-cloud',
    title: 'Databases & Cloud',
    eyebrow: '03 / Data & Infrastructure',
    description:
      'Relational data integrity paired with containerized deployments across Docker, Kubernetes, and AWS.',
    items: [
      { name: 'MySQL', focus: 'Relational Schema & Queries' },
      { name: 'IBM-Certified SQL', focus: 'Query Optimization & Modeling' },
      { name: 'Docker', focus: 'Containerized Environments' },
      { name: 'Kubernetes', focus: 'Container Orchestration' },
      { name: 'AWS', focus: 'Cloud Deployment' }
    ]
  },
  {
    id: 'testing-craft',
    title: 'Testing & Craft',
    eyebrow: '04 / Engineering Discipline',
    description:
      'Calm, methodical execution grounded in architectural clarity, resilient fallbacks, and zero-shortcut polish.',
    items: [
      { name: 'System & API Architecture', focus: 'Clean Boundaries & Contracts' },
      { name: 'Fault Tolerance & Resilience', focus: 'Graceful Degradation' },
      { name: 'Responsive Cross-Device QA', focus: 'Desktop & Mobile Precision' },
      { name: 'Performance & Asset Hygiene', focus: 'Smooth Frame Pacing' },
      { name: 'Modular Code Organization', focus: 'Maintainable Repositories' }
    ]
  }
];

/**
 * Core engineering and creative web services offered by Satish Reddy.
 * @type {ServiceOffering[]}
 */
export const SERVICES = [
  {
    id: 'interactive-3d-creative-web',
    number: '01',
    title: 'Interactive 3D & Creative Web',
    headline: 'Spatial storytelling that turns a browser viewport into a memorable world.',
    description:
      'Custom Three.js scenes, extruded 3D typography and SVG geometry, interactive Canvas pixel grids, WebAudio synthesis, and GSAP ScrollTrigger choreography.',
    deliverables: [
      'Three.js scenes, custom geometry & SVG extrusion',
      'GSAP ScrollTrigger, ScrollSmoother & Lenis motion systems',
      'Interactive Canvas & WebAudio micro-interactions'
    ]
  },
  {
    id: 'fullstack-react-spring-boot',
    number: '02',
    title: 'Full-Stack React + Spring Boot Architecture',
    headline: 'Enterprise Java microservices paired with crisp, reactive client applications.',
    description:
      'End-to-end systems connecting React or Next.js frontends with Spring Boot, Kafka event streams, Resilience4j fault tolerance, MySQL persistence, Docker, Kubernetes, and AWS.',
    deliverables: [
      'Spring Boot REST APIs, Cloud Gateway & Eureka discovery',
      'Event-driven Kafka pipelines & MySQL data modeling',
      'Dockerized deployments & AI/FastAPI service integration'
    ]
  },
  {
    id: 'high-converting-landing-pages',
    number: '03',
    title: 'High-Converting Landing Pages',
    headline: 'Editorial clarity and kinetic pacing built for brands, real estate, and education.',
    description:
      'Multi-page brand experiences, admissions portals, and property showcases engineered with Tailwind CSS, Swiper, lightGallery, and disciplined visual hierarchy.',
    deliverables: [
      'Real estate, hospitality & educational admissions experiences',
      'Interactive galleries, sliders & structured enquiry flows',
      'Responsive typography and polished mobile ergonomics'
    ]
  },
  {
    id: 'wordpress-performance-engineering',
    number: '04',
    title: 'WordPress & Performance Engineering',
    headline: 'Production-ready agency builds tuned for responsiveness and clean delivery.',
    description:
      'Custom WordPress implementations and frontend optimization grounded in practical agency velocity across dozens of shipped sites.',
    deliverables: [
      'Custom WordPress builds & interactive theme enhancements',
      'Structured layout engineering & asset optimization',
      'Reliable cross-browser execution at agency scale'
    ]
  }
];

/**
 * Editorial section headers for consistent narrative framing across the 3D portfolio HUD.
 * @type {Object<string, {eyebrow: string, title: string, subtitle: string}>}
 */
export const SECTION_COPY = {
  about: {
    eyebrow: '01 / Origin & Philosophy',
    title: 'Built with architectural calm.',
    subtitle:
      'From Kadapa to Hyderabad, combining chess-like foresight with the patience of steady cultivation.'
  },
  experience: {
    eyebrow: '02 / Career Trajectory',
    title: 'Enterprise rigor meets agency velocity.',
    subtitle:
      'Three years across full-stack Java platforms, HR & placement systems, and 31+ interactive brand launches.'
  },
  skills: {
    eyebrow: '03 / Technical Arsenal',
    title: 'Full-stack depth from shader to schema.',
    subtitle:
      'Equally at home tuning Three.js geometry and GSAP timelines or orchestrating Spring Boot, Kafka, and Kubernetes.'
  },
  projects: {
    eyebrow: '04 / Selected Works & Archive',
    title: 'Flagship builds & 2026 production archive.',
    subtitle:
      'Twelve signature case studies alongside twenty shipped live experiences and open-source repositories.'
  },
  services: {
    eyebrow: '05 / Capabilities',
    title: 'How I help teams ship.',
    subtitle:
      'Bridging creative direction, interactive 3D engineering, and resilient Java backend architecture.'
  },
  contact: {
    eyebrow: '06 / Initiate Dialogue',
    title: 'Let’s architect something enduring.',
    subtitle:
      'Open to full-stack Java engineering, creative 3D web collaborations, and high-craft product builds.'
  }
};
