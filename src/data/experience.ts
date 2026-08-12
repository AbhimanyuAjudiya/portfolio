export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  duration: string;
  description: string;
  highlights?: string[];
  links?: { label: string; url: string }[];
  technologies?: string[];
}

export const experiences: Experience[] = [
  {
    id: 'skepsis',
    role: 'Full-Stack Engineer Intern',
    company: 'Skepsis',
    companyUrl: 'https://skepsis.live/',
    duration: 'Remote · Apr 2026 - May 2026',
    description:
      'Built oracle-backed prediction market infrastructure on Arbitrum Sepolia, spanning smart contracts, backend automation, and indexing.',
    highlights: [
      'Built an oracle-backed prediction market on Arbitrum Sepolia with Chainlink feeds, LMSR market mechanics, and automated series scheduling (hourly/daily/weekly).',
      'Integrated Chainlink feeds with staleness protection, price validation, and decimal normalization to ensure reliable market creation and settlement.',
      'Shipped backend automation for market scheduling and resolution keepers, enabling hourly, daily, weekly, and custom recurring prediction markets.',
      'Improved indexer reliability through event-driven state synchronization, reducing dependence on expensive periodic on-chain syncs.',
      'Owned full stack: Solidity smart contracts, TypeScript integration scripts, deployment tooling, and protocol guardrails.',
    ],
    technologies: [
      'Solidity',
      'Arbitrum',
      'Chainlink',
      'LMSR',
      'TypeScript',
      'Node.js',
      'Indexers',
      'Event Systems',
    ],
  },
  {
    id: 'suisign',
    role: 'Software Engineer',
    company: 'SuiSign',
    companyUrl: 'https://suisign.io/',
    duration: 'Remote · Apr 2025 - May 2026',
    description:
      'Built a production-ready document-signing platform on Sui, owning protocol design through deployment and billing.',
    highlights: [
      'Built a production-ready document-signing platform on Sui; won 1st place at Sui Overflow 2025 ($30K + $10K AWS) among 3,000+ developers.',
      'Authored Move smart contracts for agreement lifecycle, multi-party signing, and cryptographic audit trails; integrated Walrus storage cutting costs ~67% vs. incumbents.',
      'Implemented gasless UX via sponsored transactions + zkLogin (Google OAuth → ZK proof), abstracting all blockchain complexity for end users.',
      'Shipped full-stack product: React/Vite SPA with drag-and-drop signatures, Node.js/Express API, PostgreSQL, AES-256-GCM encryption, and hardened security (CSP, HSTS, rate limiting).',
      'Owned 0→1 execution: protocol design, AWS EC2/Docker deployment, Razorpay billing, and webhook infrastructure.',
    ],
    technologies: [
      'Sui Move',
      'Walrus',
      'zkLogin',
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Docker',
      'AWS',
    ],
  },
  {
    id: 'freelance',
    role: 'Full-Stack Developer',
    company: 'Freelancer',
    duration: 'Jan 2024 - Feb 2025',
    description:
      'Built production web apps for clients across payments, Web3, and real estate.',
    highlights: [
      "Built Toradle's frontend with React, adding fiat and crypto payments, wallet-based Web3 authentication, and real-time functionality using thirdweb, wagmi, RESTful APIs, and WebSocket.",
      'Developed a real estate platform using React and FastAPI enabling property listings, search, and lead generation, improving inquiry conversions.',
      'Delivered complete features from architecture and development to deployment.',
    ],
    links: [
      { label: 'Toradle', url: 'https://toradle.com/' },
      { label: 'ESM Property', url: 'https://www.esmproperty.com/' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'thirdweb',
      'wagmi',
      'FastAPI',
      'WebSocket',
      'REST',
    ],
  },
];

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location: string;
  duration: string;
}

export const education: Education[] = [
  {
    id: 'ddu',
    institution: 'Dharmsinh Desai University',
    degree: 'B.Tech, Information Technology',
    location: 'Nadiad, India',
    duration: 'Aug 2023 - May 2026',
  },
  {
    id: 'gtu',
    institution: 'Gujarat Technological University',
    degree: 'Diploma, Computer Engineering',
    location: 'Jamnagar, India',
    duration: 'Aug 2020 - May 2023',
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export const certifications: Certification[] = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Mar 2025',
    url: 'https://www.credly.com/badges/a4fdacf3-e71c-4fc6-a9ec-26565e813765/public_url',
  },
  {
    id: 'solana-bootcamp',
    title: 'Solana Bootcamp',
    issuer: 'Rise In',
    date: 'Oct 2023',
    url: 'https://www.risein.com/certificates/3cb47200',
  },
  {
    id: 'web-dev-bootcamp',
    title: 'The Complete 2022 Web Development Bootcamp',
    issuer: 'Udemy',
    date: 'Jul 2022',
    url: 'https://www.udemy.com/certificate/UC-4e1707d7-ccb4-45aa-bf12-9a3201202d09/',
  },
];
