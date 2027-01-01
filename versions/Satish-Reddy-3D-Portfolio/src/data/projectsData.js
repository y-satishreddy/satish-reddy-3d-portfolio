/**
 * @fileoverview Verified flagship case studies and 2026 production/open-source archive
 * for Satish Reddy Yettapu's 3D interactive developer portfolio.
 */

/**
 * Valid category keys for flagship project filtering.
 * @type {readonly ['All', '3D & Motion', 'React & Next.js', 'Full-Stack & AI', 'Landing Pages']}
 */
export const PROJECT_CATEGORIES = [
  'All',
  '3D & Motion',
  'React & Next.js',
  'Full-Stack & AI',
  'Landing Pages'
];

/**
 * @typedef {'3D & Motion' | 'React & Next.js' | 'Full-Stack & AI' | 'Landing Pages'} ProjectCategory
 */

/**
 * @typedef {Object} FlagshipProject
 * @property {string} id - Stable slug identifier.
 * @property {string} title - Project display title.
 * @property {ProjectCategory} category - Primary engineering category.
 * @property {string} year - Shipping or primary development year.
 * @property {string} tagline - Punchy one-line creative summary.
 * @property {string} description - Detailed verified overview of the project's purpose and craft.
 * @property {string} architecture - Technical architecture and implementation breakdown.
 * @property {string[]} stack - Verified frameworks, libraries, and infrastructure used.
 * @property {string | null} liveUrl - Verified live deployment URL, or null for backend-only repos.
 * @property {string | null} githubUrl - Verified GitHub repository URL, or null for client proprietary builds.
 * @property {string} accent - Signature hex accent color for 3D card highlights.
 * @property {boolean} featured - Whether the project is spotlighted in the primary 3D carousel.
 * @property {string} badge - Concise visual badge label.
 */

/**
 * @typedef {Object} ArchiveProject
 * @property {string} name - Verified project or repository name.
 * @property {string} category - Domain or engineering category.
 * @property {string[]} stack - Verified technologies or delivery classification.
 * @property {string} url - Verified live site or GitHub repository URL.
 * @property {'Live Site' | 'GitHub Repo'} type - Artifact delivery type.
 */

/**
 * Twelve signature projects spanning 3D WebGL craft, Next.js editorial systems,
 * full-stack Java Spring Boot microservices, and AI orchestration.
 * @type {FlagshipProject[]}
 */
export const FLAGSHIP_PROJECTS = [
  {
    id: 'ipso',
    title: 'IPSO',
    category: '3D & Motion',
    year: '2026',
    tagline: 'Interactive canvas pixel-grid choreography built on React 19 and GSAP.',
    description:
      'A kinetic web experience driven by a responsive Canvas pixel grid and tactile GSAP motion sequencing, balancing playful visual feedback with crisp React 19 rendering.',
    architecture:
      'React 19 component shell paired with a custom interactive Canvas API pixel matrix, Vite build pipeline, Tailwind CSS v4 tokens, and GSAP timeline triggers.',
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'GSAP', 'Interactive Canvas Pixel Grid'],
    liveUrl: 'https://ipso-web.netlify.app/',
    githubUrl: 'https://github.com/y-satishreddy/IPSO',
    accent: '#00F0FF',
    featured: true,
    badge: 'Canvas + React 19'
  },
  {
    id: 'wtb-portfolio-2026',
    title: 'White Thoughts & Branding — Portfolio 2026',
    category: 'React & Next.js',
    year: '2026',
    tagline: '830 portfolio pages across 8 industry sectors unified with Three.js, GSAP & Lenis.',
    description:
      'The flagship agency showcase for White Thoughts & Branding, organizing 830 portfolio pages across 8 distinct sectors with fluid Lenis scrolling, GSAP transitions, and Three.js spatial accents.',
    architecture:
      'Type-safe Next.js and TypeScript multi-sector routing architecture integrating Three.js canvases, GSAP scroll timelines, and Lenis smooth scroll interpolation.',
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Lenis', 'Three.js'],
    liveUrl: 'https://branding.whitethoughts.in/',
    githubUrl: 'https://github.com/y-satishreddy/Whitethoughts-Portfolio',
    accent: '#A855F7',
    featured: true,
    badge: '830 Pages / 8 Sectors'
  },
  {
    id: 'skylimit-shopsphere',
    title: 'Skylimit / ShopSphere',
    category: 'Full-Stack & AI',
    year: '2026',
    tagline: 'Event-driven e-commerce storefront backed by Spring Boot, Kafka & Resilience4j.',
    description:
      'Production commerce platform uniting a fast React storefront with resilient Java Spring Boot backend services, asynchronous Kafka event pipelines, and MySQL persistence.',
    architecture:
      'React + Vite + Tailwind CSS v4 + Swiper client connected to Spring Boot microservices with Apache Kafka messaging, Resilience4j fault tolerance, and MySQL.',
    stack: ['React', 'Vite', 'Tailwind CSS v4', 'Swiper', 'Spring Boot', 'Kafka', 'MySQL'],
    liveUrl: 'https://shop.skylimitgroup.in/',
    githubUrl: 'https://github.com/y-satishreddy/Shopsphere-Frontend',
    accent: '#FFB020',
    featured: true,
    badge: 'Full-Stack Commerce'
  },
  {
    id: 'birdie-residences',
    title: 'Birdie Residences',
    category: '3D & Motion',
    year: '2026',
    tagline: 'Architectural luxury residential showcase with Three.js and GSAP ScrollSmoother.',
    description:
      'An atmospheric real estate presentation pairing Three.js spatial depth with butter-smooth ScrollSmoother navigation, ScrollTrigger reveals, and curated lightGallery media inspection.',
    architecture:
      'Three.js scene layer synchronized with GSAP ScrollTrigger & ScrollSmoother, styled with Tailwind CSS and backed by lightGallery media modals.',
    stack: ['Three.js', 'GSAP ScrollTrigger', 'ScrollSmoother', 'Tailwind CSS', 'lightGallery'],
    liveUrl: 'https://birdieresidences.com/',
    githubUrl: null,
    accent: '#10B981',
    featured: true,
    badge: '3D Architecture'
  },
  {
    id: 'mud-is-my-name',
    title: 'Mud Is My Name',
    category: 'React & Next.js',
    year: '2026',
    tagline: 'Tactile ceramic brand storytelling powered by Framer Motion and Spring Boot.',
    description:
      'An expressive React web platform blending organic Framer Motion transitions and Swiper galleries with a structured Java Spring Boot backend.',
    architecture:
      'React SPA utilizing Framer Motion spring physics and Swiper carousels, communicating with Spring Boot REST services.',
    stack: ['React', 'Framer Motion', 'Swiper', 'Spring Boot'],
    liveUrl: 'https://mudismyname.com/',
    githubUrl: 'https://github.com/y-satishreddy/Mud-Is-My-Name',
    accent: '#F97316',
    featured: false,
    badge: 'React + Spring Boot'
  },
  {
    id: 'bigota',
    title: 'Bigota',
    category: '3D & Motion',
    year: '2026',
    tagline: 'Extruded 3D SVG sculpture meets procedural WebAudio synthesis and GSAP.',
    description:
      'A multi-sensory brand intro experience transforming vector brand marks into extruded Three.js 3D geometry accompanied by GSAP choreography and real-time WebAudio synthesis.',
    architecture:
      'Three.js SVGLoader extrusion pipeline paired with GSAP animation timelines, procedural WebAudio Synth sound design, and Tailwind CSS UI overlays.',
    stack: ['Three.js', 'SVG Extrusion', 'GSAP', 'WebAudio Synth', 'Tailwind CSS'],
    liveUrl: 'https://bigota.in/',
    githubUrl: null,
    accent: '#EC4899',
    featured: true,
    badge: '3D + WebAudio Synth'
  },
  {
    id: 'the-creek-planet-school',
    title: 'The Creek Planet School',
    category: '3D & Motion',
    year: '2026',
    tagline: 'Interactive 3D orbital admissions portal built with Three.js and Tailwind CSS.',
    description:
      'An engaging online enquiry experience for The Creek Planet School, combining an interactive Three.js visual centerpiece with clean admissions capture and AOS scroll pacing.',
    architecture:
      'Three.js interactive scene integrated into a responsive Tailwind CSS and AOS admissions enquiry flow.',
    stack: ['Three.js', 'Tailwind CSS', 'AOS'],
    liveUrl: 'https://www.thecreekschool.com/online-enquiry/',
    githubUrl: null,
    accent: '#38BDF8',
    featured: false,
    badge: '3D Admissions Portal'
  },
  {
    id: 'vooty-golf-county',
    title: 'Vooty Golf County',
    category: 'Landing Pages',
    year: '2026',
    tagline: '14-page Golf & Hospitality web platform built for editorial scale and clarity.',
    description:
      'A comprehensive 14-page digital destination for Vooty Golf County showcasing course architecture, hospitality amenities, and residential living through structured multi-slider layouts.',
    architecture:
      '14-page responsive frontend system combining Tailwind CSS and Bootstrap layout grids with Slick and Swiper interactive carousels.',
    stack: ['Tailwind CSS', 'Bootstrap', 'Slick', 'Swiper'],
    liveUrl: 'https://vootygolfcounty.com/',
    githubUrl: null,
    accent: '#22C55E',
    featured: false,
    badge: '14-Page Platform'
  },
  {
    id: 'stock-agent-ai',
    title: 'STOCK-AGENT AI',
    category: 'Full-Stack & AI',
    year: '2025',
    tagline: 'Polyglot market intelligence: React + Java 17 Spring Boot LLM + Python FastAPI.',
    description:
      'An AI-assisted equity research system bridging a React dashboard, Java 17 Spring Boot LLM orchestration, and a Python FastAPI service consuming Alpha Vantage market feeds.',
    architecture:
      'Three-tier polyglot architecture: React client -> Java 17 Spring Boot LLM service -> Python FastAPI microservice -> Alpha Vantage financial data APIs.',
    stack: ['React', 'Java 17', 'Spring Boot', 'LLM', 'Python', 'FastAPI', 'Alpha Vantage'],
    liveUrl: null,
    githubUrl: 'https://github.com/y-satishreddy/STOCK-AGENT',
    accent: '#00F0FF',
    featured: true,
    badge: 'Java + Python AI'
  },
  {
    id: 'hr-employee-microservices',
    title: 'HR & Employee Microservices',
    category: 'Full-Stack & AI',
    year: '2025',
    tagline: 'Cloud-native Spring Cloud microservices with Kafka, Docker, Kubernetes & AWS.',
    description:
      'Distributed enterprise HR backend engineered with Spring Cloud Gateway routing, Eureka service discovery, event-driven Kafka messaging, and container orchestration on AWS.',
    architecture:
      'Java Spring Boot microservices behind Spring Cloud Gateway with Eureka registry, Apache Kafka event bus, MySQL storage, Docker images, and Kubernetes on AWS.',
    stack: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Eureka',
      'Kafka',
      'Docker',
      'Kubernetes',
      'AWS',
      'MySQL'
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/y-satishreddy/HR-Management-System-Backend',
    accent: '#6366F1',
    featured: true,
    badge: 'Cloud Microservices'
  },
  {
    id: 'orcasiq-edtech',
    title: 'OrcasIQ EdTech',
    category: 'Full-Stack & AI',
    year: '2025',
    tagline: 'Modern EdTech platform powered by Java 21 Spring Boot, React & Framer Motion.',
    description:
      'Full-stack learning and assessment experience pairing fluid Framer Motion interactions in React with a containerized Java 21 Spring Boot and MySQL backend.',
    architecture:
      'React + Framer Motion frontend communicating with Java 21 Spring Boot REST APIs backed by MySQL and packaged with Docker.',
    stack: ['React', 'Framer Motion', 'Java 21', 'Spring Boot', 'MySQL', 'Docker'],
    liveUrl: 'https://orcasiq.netlify.app/',
    githubUrl: 'https://github.com/y-satishreddy/ORCASIQ-Latest',
    accent: '#22D3EE',
    featured: false,
    badge: 'Java 21 + React'
  },
  {
    id: 'fincaa-realtors',
    title: 'FINCAA Realtors',
    category: 'Landing Pages',
    year: '2026',
    tagline: '12-page Real Estate Advisory platform engineered with Tailwind CSS and AOS.',
    description:
      'A multi-page real estate advisory showcase structured for clear property discovery, developer credibility, and lead conversion across 12 tailored pages.',
    architecture:
      '12-page static & responsive advisory site crafted with Tailwind CSS utility architecture and AOS scroll choreography.',
    stack: ['Tailwind CSS', 'AOS'],
    liveUrl: 'https://fincaa-home.netlify.app/',
    githubUrl: null,
    accent: '#F59E0B',
    featured: false,
    badge: '12-Page Advisory'
  }
];

/**
 * Remaining verified 2026 live client experiences and open-source GitHub repositories.
 * @type {ArchiveProject[]}
 */
export const ARCHIVE_PROJECTS = [
  {
    name: 'KGF',
    category: 'Brand Experience',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://thekgf.com/',
    type: 'Live Site'
  },
  {
    name: 'Nestmakers',
    category: 'Real Estate',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://nestmakers.in/',
    type: 'Live Site'
  },
  {
    name: 'Nestmakers Property Portal',
    category: 'Real Estate',
    stack: ['Property Showcase', 'Frontend'],
    url: 'https://property-show.netlify.app/',
    type: 'Live Site'
  },
  {
    name: 'Qschools',
    category: 'Education',
    stack: ['Web Platform', 'Responsive UI'],
    url: 'https://qschools.in/',
    type: 'Live Site'
  },
  {
    name: 'YULA',
    category: 'Brand Experience',
    stack: ['Interactive Web', 'Frontend'],
    url: 'https://whitethoughtsdigital.com/2026/yula',
    type: 'Live Site'
  },
  {
    name: 'Ayathi Projects',
    category: 'Real Estate',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://ayathi.in/',
    type: 'Live Site'
  },
  {
    name: 'Quantum Surfaces',
    category: 'Industrial & Design',
    stack: ['Brand Showcase', 'Responsive UI'],
    url: 'https://quantumsurfaces.in/',
    type: 'Live Site'
  },
  {
    name: 'Vanzscape',
    category: 'Architecture & Design',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://vanzscape.com/',
    type: 'Live Site'
  },
  {
    name: 'Gandipet Balaji',
    category: 'Community & Heritage',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://gandipetbalaji.org/',
    type: 'Live Site'
  },
  {
    name: 'Meru International School',
    category: 'Education',
    stack: ['Admissions Portal', 'Frontend'],
    url: 'https://meru-schools.netlify.app/',
    type: 'Live Site'
  },
  {
    name: 'OG — Obsession Guaranteed',
    category: 'Brand Campaign',
    stack: ['Interactive Landing Page', 'Frontend'],
    url: 'https://og-home.netlify.app/',
    type: 'Live Site'
  },
  {
    name: 'Svaya Robotics',
    category: 'Robotics & Deep Tech',
    stack: ['Corporate Web', 'Responsive UI'],
    url: 'https://svayarobotics.com/',
    type: 'Live Site'
  },
  {
    name: 'FERN',
    category: 'Real Estate',
    stack: ['Residential Showcase', 'Frontend'],
    url: 'https://bonsaihousing.com/fern/',
    type: 'Live Site'
  },
  {
    name: 'Applause',
    category: 'Real Estate',
    stack: ['Residential Showcase', 'Frontend'],
    url: 'https://bonsaihousing.com/applause/',
    type: 'Live Site'
  },
  {
    name: 'Ambitus Hyderabad',
    category: 'Education',
    stack: ['Admissions Enquiry', 'Responsive UI'],
    url: 'https://ambitusworldschool.com/online-enquiry/',
    type: 'Live Site'
  },
  {
    name: 'Ambitus Vijayawada',
    category: 'Education',
    stack: ['Admissions Enquiry', 'Responsive UI'],
    url: 'https://ambitusworldschool.com/online-enquiry-vjy/',
    type: 'Live Site'
  },
  {
    name: 'Village Winds',
    category: 'Hospitality & Real Estate',
    stack: ['Web Experience', 'Responsive UI'],
    url: 'https://thevillagewinds.com/',
    type: 'Live Site'
  },
  {
    name: 'Wedding Experience',
    category: 'Interactive Storytelling',
    stack: ['Event Experience', 'Frontend'],
    url: 'https://rs-wedding.netlify.app/',
    type: 'Live Site'
  },
  {
    name: 'NotificationService v2',
    category: 'Backend Microservices',
    stack: ['Java', 'Spring Boot', 'Microservices'],
    url: 'https://github.com/y-satishreddy/NotificationService-v2',
    type: 'GitHub Repo'
  },
  {
    name: 'CSR Estates',
    category: 'Real Estate',
    stack: ['React', 'Frontend'],
    url: 'https://github.com/y-satishreddy/CSREstatesWebsiteUsingReact',
    type: 'GitHub Repo'
  }
];
