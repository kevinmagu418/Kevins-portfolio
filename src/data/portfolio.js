// Single source of truth for everything shown in Featured Products,
// Featured Projects and the /products/[slug] case studies.
//
// To add a product: append to `products` (needs a unique `slug`; the case
// study route is generated automatically). To add a client project: append to
// `clientProjects`. Icons are referenced by name; see ICONS in
// src/components/portfolioIcons.js.

// ---------------------------------------------------------------------------
// FEATURED PRODUCTS: flagship software Kevin designed and built end to end
// ---------------------------------------------------------------------------
export const products = [
  {
    slug: 'bingwa-shambani',
    title: 'Bingwa Shambani',
    category: 'AI · Agriculture Technology · Mobile',
    tagline: 'Crop Diseases Classifier and Recommender System',
    summary:
      'An AI-powered mobile application that classifies crop diseases from leaf images and provides AI-driven personalized treatment recommendations.',
    overview: [
      'An AI-powered mobile application that classifies crop diseases from leaf images and provides AI-driven personalized treatment recommendations.',
      'It combines on-device capture, a FastAPI backend that runs a MobileNetV2 classifier, and a retrieval-augmented assistant that answers follow-up questions in English, Swahili and Sheng.',
    ],
    status: { label: 'Expo build available', tone: 'info' },
    cover: { src: '/products/bingwa-shambani/cover.webp', alt: 'Bingwa Shambani onboarding, leaf scan and diagnosis screens' },
    cardStack: ['Expo / React Native', 'FastAPI', 'MobileNetV2', 'Supabase', 'RAG'],
    links: [
      { label: 'Mobile App Repo', href: 'https://github.com/kevinmagu418/Bingwa-expo', kind: 'github' },
      { label: 'FastAPI Server Repo', href: 'https://github.com/kevinmagu418/FastApi_server', kind: 'server' },
      {
        label: 'Expo Build',
        href: 'https://expo.dev/accounts/kevinmagu/projects/bingwa-shambani/builds/72488c5e-dc2a-4e1e-9f57-335f46c608b6',
        kind: 'mobile',
      },
    ],
    problem:
      'Farmers in rural areas lack access to expert agronomists, leading to up to 40% crop loss due to delayed disease identification.',
    solution:
      'An end-to-end AI pipeline that processes leaf images on a FastAPI backend, identifies diseases using MobileNetV2, and generates treatment plans using LLMs grounded in verified agricultural data.',
    features: [
      'Real-time image scanning and classification',
      'Multilingual AI Assistant (English, Swahili, Sheng)',
      'RAG-based personalized treatment recommendations',
      'Offline-ready architectural considerations',
      'MobileNetV2 crop disease classification',
      'Organic, chemical and prevention treatment plans',
      'Cross-platform mobile experience',
      'Supabase-backed data management',
    ],
    techStack: [
      { name: 'Expo/React Native', icon: 'mobile', desc: 'Cross-platform mobile interface optimized for rural connectivity.' },
      { name: 'FastAPI', icon: 'bolt', desc: 'High-performance asynchronous backend for AI model orchestration.' },
      { name: 'MobileNetV2', icon: 'chip', desc: 'Computer vision model balanced for accuracy and mobile inference speed.' },
      { name: 'Supabase', icon: 'database', desc: 'Backend-as-a-Service for secure data storage and real-time flow.' },
      { name: 'Groq / Llama 3', icon: 'brain', desc: 'LLM that turns a diagnosis and retrieved knowledge into treatment advice.' },
      { name: 'Retrieval-Augmented Generation', icon: 'search', desc: 'Grounds the assistant in verified agricultural information.' },
      { name: 'TypeScript', icon: 'code', desc: 'Typed codebase across the Expo mobile app.' },
      { name: 'Python', icon: 'terminal', desc: 'Model serving and AI orchestration on the backend.' },
    ],
    architectureTitle: 'Architecture',
    architecture: [
      { icon: 'mobile', label: 'Mobile App', sub: 'Expo/RN' },
      { icon: 'chip', label: 'FastAPI', sub: 'Python' },
      { icon: 'brain', label: 'AI Model', sub: 'MobileNetV2' },
      { icon: 'database', label: 'RAG Engine', sub: 'Vector DB' },
      { icon: 'bolt', label: 'LLM', sub: 'Llama-3' },
    ],
    gallery: {
      orientation: 'portrait',
      images: [
        { src: '/products/bingwa-shambani/onboarding.webp', width: 600, height: 1333, caption: 'Onboarding' },
        { src: '/products/bingwa-shambani/scan.webp', width: 600, height: 1333, caption: 'Leaf scan with an image quality check' },
        { src: '/products/bingwa-shambani/diagnosis.webp', width: 600, height: 1333, caption: 'Diagnosis with organic, chemical and prevention plans' },
        { src: '/products/bingwa-shambani/assistant.webp', width: 600, height: 1333, caption: 'Knowledge Hub: the multilingual AI assistant' },
        { src: '/products/bingwa-shambani/credits.webp', width: 600, height: 1333, caption: 'Scan credit bundles with an M-Pesa checkout screen' },
      ],
    },
  },
  {
    slug: 'kaziradar',
    title: 'KaziRadar',
    category: 'AI Agents · Automation · Data Pipelines',
    tagline: 'AI Agent for Autonomous Opportunity Discovery',
    summary:
      'An autonomous AI pipeline that discovers, extracts, processes and structures global job and grant opportunities, turning a manual search into an automated one.',
    overview: [
      'KaziRadar is an AI-powered autonomous opportunity discovery system designed to identify, extract, process and structure global job and grant opportunities.',
      'It is an intelligent data pipeline acting as an AI agent: scheduled discovery cycles feed headless scrapers and API fetchers, a queue distributes the work, and an LLM turns raw web text into structured, verifiable opportunities on a personal dashboard.',
    ],
    status: { label: 'Live', tone: 'live' },
    cover: { src: '/products/kaziradar/cover.webp', alt: 'KaziRadar dashboard showing discovered opportunities with match scores' },
    cardStack: ['Next.js 15', 'BullMQ', 'Redis', 'Playwright', 'LangChain', 'Llama 3.3'],
    links: [
      { label: 'Live Website', href: 'https://kazi-radar-agent.vercel.app/', kind: 'live' },
      { label: 'GitHub Repository', href: 'https://github.com/kevinmagu418/Kazi-Radar-agent', kind: 'github' },
    ],
    problem:
      'Fragmented, unstructured opportunity signals across the web make manual discovery labor-intensive and error-prone, resulting in missed signals and messy data.',
    solution:
      'A distributed producer-consumer pipeline that uses discovery heartbeats and AI-driven JSON structuring via Llama 3.3 to transform raw web signals into actionable intelligence.',
    features: [
      'Modular Micro-Task Architecture (BullMQ/Redis)',
      'AI Heartbeat for LLaMA 3.3 70B Structuring',
      'Headless Ingestion via Playwright (Dynamic React/SPA Support)',
      '12-hour Source Cooldown & High-Priority Scan Bypass',
      'Full Pipeline: Next.js Frontend → Render Backend → Redis/MongoDB',
      'Multi-source ingestion: API fetchers alongside custom scrapers',
      'Structured opportunity storage in MongoDB',
      'Discovery dashboard with match scores and category filters',
    ],
    techStack: [
      { name: 'Next.js 15 (App Router)', icon: 'layers', desc: 'Modern, high-performance frontend with Vercel optimization.' },
      { name: 'Node.js & BullMQ', icon: 'terminal', desc: 'Distributed task orchestration for scalable web scraping and processing.' },
      { name: 'Llama 3.3 (Groq)', icon: 'brain', desc: 'Structures raw scraped text into validated JSON opportunity objects.' },
      { name: 'Playwright', icon: 'search', desc: 'Headless browser automation for dynamic, JavaScript-rendered sources.' },
      { name: 'LangChain', icon: 'hub', desc: 'Composes the LLM structuring and analysis pipeline.' },
      { name: 'Express.js', icon: 'server', desc: 'Backend API and worker host.' },
      { name: 'Redis', icon: 'bolt', desc: 'Backing store for BullMQ queues and job state.' },
      { name: 'MongoDB', icon: 'database', desc: 'Stores raw signals and processed opportunities.' },
      { name: 'TypeScript', icon: 'code', desc: 'Typed frontend and backend codebase.' },
    ],
    architectureTitle: 'Pipeline Architecture',
    architecture: [
      { icon: 'public', label: 'Opportunity Sources', sub: 'Job boards / APIs / Grant sites' },
      { icon: 'schedule', label: 'Scheduler', sub: 'Discovery & AI Cycles' },
      { icon: 'search', label: 'Ingestion', sub: 'Playwright / Multi-Fetchers' },
      { icon: 'layers', label: 'Queue System', sub: 'BullMQ / Redis Orchestration' },
      { icon: 'brain', label: 'AI Pipeline', sub: 'Llama 3.3 / JSON Structuring' },
      { icon: 'database', label: 'Storage', sub: 'MongoDB' },
      { icon: 'dashboard', label: 'Dashboard', sub: 'Next.js 15' },
    ],
    deployment: 'Vercel (frontend) · Render (backend) · MongoDB',
    gallery: {
      orientation: 'landscape',
      images: [
        { src: '/products/kaziradar/landing.webp', width: 1400, height: 719, caption: 'Landing page' },
        { src: '/products/kaziradar/dashboard.webp', width: 1400, height: 709, caption: 'Personal discovery dashboard with live updates' },
        { src: '/products/kaziradar/opportunities.webp', width: 1400, height: 693, caption: 'Structured opportunities with match scores and sources' },
      ],
    },
  },
  {
    slug: 'dispense',
    title: 'Dispense',
    category: 'Fintech · Personal Finance',
    tagline: 'Give money a purpose before spending it.',
    summary:
      'A personal finance product built around purpose-based allocation: money lives in one central wallet and is distributed into sub-wallets for rent, transport, groceries and savings.',
    overview: [
      'Dispense is a personal finance product designed to make everyday money management clearer through purpose-based money allocation.',
      'It keeps money in a central wallet and lets users distribute it into dedicated sub-wallets for expenses such as rent, transport, groceries and savings, so the balance always shows what is available and what is already committed.',
    ],
    principle: 'Give money a purpose before spending it.',
    status: { label: 'In development', tone: 'dev' },
    cover: { src: '/products/dispense/cover.webp', alt: 'Dispense interface previews: wallet home and a scheduled payout' },
    cardStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    links: [{ label: 'Live Website', href: 'https://dispense-web.vercel.app/', kind: 'live' }],
    problem:
      'Traditional budgeting asks people to track spending after the money is already gone. A single account balance does not show which money is free to spend and which is already committed.',
    solution:
      'A structured wallet system that separates available money from allocated funds: a central wallet plus purpose-based sub-wallets, with scheduled payouts that only touch the sub-wallet they belong to.',
    features: [
      'Central personal wallet',
      'Dedicated purpose-based sub-wallets',
      'Purpose-based money allocation',
      'Scheduled payouts',
      'Transaction and activity history',
      'Spending visibility at a glance',
      'Direct Dispense-to-Dispense transfers',
      'Payout management with M-Pesa and bank options',
    ],
    featuresNote: 'These are the product’s designed capabilities, shown in the interface previews. See Project Status for what is built today.',
    projectStatus: {
      implemented: [
        'Live marketing website: product story, features, how-it-works, security, FAQ and download pages',
        'Design-accurate, animated previews of the wallet, sub-wallet, payout and activity screens',
        'SEO metadata, structured data, sitemap and generated social cards',
        'Consent-gated analytics and full reduced-motion support',
        'Automated QA: Playwright end-to-end suite plus design, motion, consent and performance audits',
      ],
      previews: [
        'Every balance, payee and date in the app mockups is illustrative demo data',
        'App store listings are not live yet; the download page offers a waitlist',
      ],
      pending: [
        'The Dispense mobile app (in development, not publicly released)',
        'Live payout integrations with M-Pesa and banks',
        'Scheduled payout execution and Dispense-to-Dispense transfers',
      ],
    },
    techStack: [
      { name: 'Next.js', icon: 'layers', desc: 'App Router marketing site; every route prerenders to static HTML.' },
      { name: 'TypeScript', icon: 'code', desc: 'Typed components, content layer and audit scripts.' },
      { name: 'Tailwind CSS', icon: 'palette', desc: 'Design tokens and the light, finance-grade visual system.' },
      { name: 'GSAP', icon: 'motion', desc: 'ScrollTrigger money-flow and product-story sequences.' },
      { name: 'Playwright', icon: 'search', desc: 'End-to-end tests across desktop and mobile browser profiles.' },
    ],
    architectureTitle: 'Money Flow',
    architecture: [
      { icon: 'income', label: 'Money In', sub: 'Added to the central wallet' },
      { icon: 'wallet', label: 'Central Wallet', sub: 'Available to spend' },
      { icon: 'split', label: 'Sub-wallets', sub: 'Rent / Transport / Groceries / Savings' },
      { icon: 'schedule', label: 'Scheduled Payouts', sub: 'M-Pesa / Bank / Dispense user' },
      { icon: 'receipt', label: 'Activity History', sub: 'Every movement, readable' },
    ],
    gallery: {
      orientation: 'portrait',
      note: 'Interface previews from the Dispense website. All figures are demo data.',
      images: [
        { src: '/products/dispense/wallet-preview.webp', width: 498, height: 1022, caption: 'Wallet home: available balance and active sub-wallets' },
        { src: '/products/dispense/payout-preview.webp', width: 482, height: 992, caption: 'Scheduled payout from a single sub-wallet' },
      ],
    },
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// FEATURED PROJECTS: client work
// ---------------------------------------------------------------------------
export const clientProjects = [
  {
    title: 'Mesh Tech Solutions',
    category: 'E-commerce storefront',
    description:
      'A digital storefront for a Kenyan printer supplies and servicing business: a searchable catalogue of printers, spare parts and consumables with brand filtering and a WhatsApp enquiry workflow.',
    image: '/projects/mesh-tech-site.webp',
    alt: 'Mesh Tech Solutions storefront homepage',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    live: 'https://mesh-tech-three.vercel.app/',
    github: 'https://github.com/kevinmagu418/MeshTech',
  },
  {
    title: 'Atticspace Architects & Interior Designers',
    category: 'Corporate website',
    description:
      'A corporate website for a Nairobi architecture and interior design practice, showcasing residential, commercial and hospitality work with a project gallery and enquiry pages.',
    image: '/projects/atticspace-site.webp',
    alt: 'Atticspace Architects & Interior Designers homepage',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Material UI'],
    live: 'https://constructionreview.vercel.app/',
    github: 'https://github.com/kevinmagu418/Construction-Review',
  },
  {
    title: 'Taraj Consultancy',
    category: 'Financial services website',
    description:
      'A professional platform for an insurance and financial advisory consultancy, presenting general, medical and life cover, corporate advisory and consultation pathways.',
    image: '/projects/taraj-site.webp',
    alt: 'Taraj Consultancy insurance and financial advisory homepage',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    live: 'https://taraj-consulting-insurance.vercel.app/',
    github: 'https://github.com/kevinmagu418/Taraj_Consulting_insurance',
  },
  {
    title: 'BonnieGraphics',
    category: 'Designer portfolio',
    description:
      'A portfolio site for a Kenyan graphic designer showcasing logo design, branding and digital graphics, with a featured portfolio gallery and collaboration enquiries.',
    image: '/projects/bonnie-graphics.webp',
    alt: 'BonnieGraphics designer portfolio homepage',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Material UI'],
    live: 'https://bonnie-graphics.vercel.app/',
    github: 'https://github.com/kevinmagu418/BonnieGraphics',
  },
];
