export const SITE = {
  name: "RAXUS Protocol",
  tagline: "The on-chain access layer for African real estate",
  url: "https://www.raxusprotocol.xyz",
  docs: "https://raxus-protocol-1.gitbook.io/raxus-protocol-docs",
  email: "contact@raxus.xyz",
  social: {
    twitter: "https://x.com/Raxusprotocol",
    linkedin: "https://linkedin.com/company/109080962",
    telegram: "https://t.me/raxusmarketplace",
    website: "https://www.raxusprotocol.xyz",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: "$12 Trillion", label: "Global Real Estate Market" },
  { value: "0.15%", label: "Africa's Current Share" },
  { value: "$104B+", label: "Annual African Diaspora Remittances" },
  { value: "$20.98B", label: "Nigeria Remittances 2024" },
  { value: "$4.95B", label: "Kenya Remittances 2024" },
  { value: "5 Phases", label: "Protocol Roadmap" },
] as const;

export const PROBLEMS = [
  {
    title: "High Capital Requirements",
    description:
      "Traditional African real estate investment demands substantial capital, excluding diaspora investors with limited upfront funds.",
    icon: "TrendingUp",
  },
  {
    title: "Illiquidity",
    description:
      "Real estate assets are inherently illiquid, making it difficult for investors to exit positions or access capital when needed.",
    icon: "Lock",
  },
  {
    title: "Currency Volatility",
    description:
      "Local currency fluctuations expose investors to significant exchange rate risk when investing across borders.",
    icon: "ArrowLeftRight",
  },
  {
    title: "Lack of Transparency",
    description:
      "Cross-border investments often lack visibility into property management, revenue distribution, and governance decisions.",
    icon: "EyeOff",
  },
  {
    title: "Complex Cross-Border Investment",
    description:
      "Regulatory complexity, legal structuring, and operational hurdles make African real estate inaccessible to global investors.",
    icon: "Globe",
  },
] as const;

export const SOLUTIONS = [
  {
    title: "Real Estate Tokenization",
    description:
      "Fractional ownership of African properties, unlocking access to high-value projects with lower capital requirements.",
  },
  {
    title: "USD-Denominated Investment & Off-Ramping",
    description:
      "Stable investment reference and flexible withdrawal into local currencies, mitigating currency risk for diaspora investors.",
  },
  {
    title: "Blockchain Governance & Security",
    description:
      "Immutable records, automated revenue distribution, and on-chain voting for transparent investor decision-making.",
  },
  {
    title: "Global Access & Liquidity",
    description:
      "Secondary market token trading provides real-time liquidity in traditionally illiquid real estate assets.",
  },
  {
    title: "Alignment with African Market Growth",
    description:
      "Data-driven strategy connecting diaspora investors with emerging opportunities across Nigeria, Kenya, South Africa, and beyond.",
  },
] as const;

export const JOURNEY_STEPS = [
  {
    step: 1,
    title: "Onboard via KYC/AML",
    description:
      "Complete identity verification and compliance checks to access the platform securely.",
  },
  {
    step: 2,
    title: "Select a Property",
    description:
      "Browse tokenized African real estate opportunities with full transparency on terms and projections.",
  },
  {
    step: 3,
    title: "Invest in USD Tokens",
    description:
      "Purchase fractional ownership tokens denominated in USD, lowering capital entry barriers.",
  },
  {
    step: 4,
    title: "Receive Revenue Distributions",
    description:
      "Automated on-chain revenue distribution from rental income and property appreciation.",
  },
  {
    step: 5,
    title: "Trade on Secondary Market",
    description:
      "Exit or adjust positions through the secondary market for real-time liquidity.",
  },
] as const;

export const MARKET_STATS = [
  { value: 12, prefix: "$", suffix: "T+", label: "Global Real Estate Market" },
  { value: 0.15, prefix: "", suffix: "%", label: "Africa's Share Today" },
  { value: 104, prefix: "$", suffix: "B", label: "Annual African Remittances" },
  { value: 22, prefix: "", suffix: "M+", label: "Nigeria Housing Deficit Units" },
] as const;

export const ROADMAP_PHASES = [
  {
    phase: 1,
    title: "Foundation & Pilot Properties",
    description:
      "Launch platform, tokenize first African properties, integrate USD investment system, onboard initial investors.",
    status: "active" as const,
  },
  {
    phase: 2,
    title: "Market Expansion & Secondary Market",
    description:
      "Enable secondary trading, integrate payment gateways, expand investor base across diaspora communities.",
    status: "future" as const,
  },
  {
    phase: 3,
    title: "Governance & Community Growth",
    description:
      "Full on-chain governance, investor engagement tools, analytics dashboard for portfolio tracking.",
    status: "future" as const,
  },
  {
    phase: 4,
    title: "Scaling & African Market Integration",
    description:
      "Expand tokenization across African markets, forge institutional partnerships, scale diaspora participation.",
    status: "future" as const,
  },
  {
    phase: 5,
    title: "Long-Term Vision",
    description:
      "Establish RAXUS as the premier global platform for African real estate, enabling fractional ownership of multi-billion-dollar developments.",
    status: "future" as const,
  },
] as const;

export const RISK_CATEGORIES = [
  {
    risk: "Currency Risk",
    mitigation: "USD denomination + off-ramping to local currencies",
  },
  {
    risk: "Regulatory Risk",
    mitigation: "KYC/AML compliance + legal structuring",
  },
  {
    risk: "Liquidity Risk",
    mitigation: "Secondary market trading for real-time exits",
  },
  {
    risk: "Operational Risk",
    mitigation: "Smart contract automation for distributions",
  },
  {
    risk: "Market Risk",
    mitigation: "Data analytics + geographic diversification",
  },
  {
    risk: "Governance Risk",
    mitigation: "On-chain proportional voting for decisions",
  },
] as const;

export const FOOTER_LINKS = {
  Protocol: [
    { href: "/about", label: "About" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/roadmap", label: "Roadmap" },
    { href: SITE.docs, label: "Documentation", external: true },
  ],
  Resources: [
    { href: SITE.docs, label: "Whitepaper", external: true },
    { href: "/how-it-works", label: "Investor Guide" },
    { href: "/roadmap", label: "Roadmap" },
  ],
  Community: [
    { href: SITE.social.twitter, label: "Twitter/X", external: true },
    { href: SITE.social.telegram, label: "Telegram", external: true },
    { href: SITE.social.linkedin, label: "LinkedIn", external: true },
    { href: "/contact", label: "Contact" },
  ],
  Legal: [
    { href: SITE.docs, label: "Terms of Service", external: true },
    { href: SITE.docs, label: "Privacy Policy", external: true },
    { href: SITE.docs, label: "Risk Disclosure", external: true },
  ],
} as const;
