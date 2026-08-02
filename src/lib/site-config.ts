export const siteConfig = {
  name: "Acubent",
  legalName: "Acubent Technologies Private Limited",
  tagline: "Intelligent Software Engineering",
  description:
    "Acubent designs and develops intelligent software, AI-powered solutions, enterprise applications, and scalable SaaS products for modern businesses.",
  url: "https://acubent.com",
  email: "contact@acubent.com",
  phones: [
    { display: "+91 8448119916", raw: "8448119916" },
    { display: "+91 8826262508", raw: "8826262508" },
    { display: "+91 7668615923", raw: "7668615923" },
  ],
  linkedin: "https://www.linkedin.com/company/acubent/",
  logo: "/api/logo",
  logoLight: "/api/logo-light",
  ogImage: "/images/og/OG%20IMAGE.png",
  github: "https://github.com/acubent",
  philosophy:
    "Technology should solve business problems, not create complexity.",
  mission:
    "To empower businesses through intelligent software engineering, AI innovation, and scalable digital solutions that create long-term business value.",
  vision:
    "To become a globally trusted software engineering company known for building innovative digital products and AI-powered solutions that transform industries.",
  promise:
    "We don't just write code. We engineer software that creates measurable business value.",
  usp: "We engineer intelligent digital products that help businesses innovate, automate, and scale.",
  keywords: [
    "software engineering",
    "custom software development",
    "AI solutions",
    "enterprise applications",
    "SaaS development",
    "cloud engineering",
    "digital transformation",
    "ASP.NET Core",
    "Next.js",
    "Semantic Kernel",
    "LLM integration",
    "India software company",
  ],
  markets: {
    phase1: ["India"],
    phase2: ["UAE", "Singapore", "United Kingdom"],
    phase3: ["United States", "Australia", "Canada"],
  },
} as const;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Why Acubent", href: "/why-acubent" },
    { label: "Our Process", href: "/process" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Custom Software", href: "/services/custom-software-development" },
    { label: "Enterprise Applications", href: "/services/enterprise-applications" },
    { label: "SaaS Development", href: "/services/saas-development" },
    { label: "AI Solutions", href: "/services/ai-solutions" },
    { label: "Cloud Engineering", href: "/services/cloud-engineering" },
    { label: "Digital Transformation", href: "/services/digital-transformation" },
  ],
  resources: [
    { label: "Insights", href: "/insights" },
    { label: "Reviews", href: "/reviews" },
    { label: "FAQ", href: "/faq" },
    { label: "Industries", href: "/industries" },
    { label: "Sitemap", href: "/sitemap" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
