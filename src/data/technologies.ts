export type TechCategory = {
  id: string;
  title: string;
  description: string;
  technologies: {
    name: string;
    description: string;
  }[];
};

export const technologyCategories: TechCategory[] = [
  {
    id: "backend",
    title: "Backend",
    description: "Robust server-side systems built for performance, security, and maintainability.",
    technologies: [
      { name: "ASP.NET Core", description: "High-performance web APIs and MVC applications" },
      { name: "C#", description: "Type-safe, enterprise-grade application development" },
      { name: "Java", description: "Proven platform for secure, scalable enterprise systems" },
      { name: "Spring Boot", description: "Java framework for production microservices and APIs" },
      { name: "Python", description: "Versatile language for APIs, AI pipelines, and automation" },
      { name: "FastAPI", description: "Modern Python framework for high-performance APIs" },
      { name: "Node.js", description: "Event-driven JavaScript runtime for scalable services" },
      { name: "REST APIs", description: "Well-designed API contracts for system integration" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Modern, responsive interfaces engineered for performance and user experience.",
    technologies: [
      { name: "React", description: "Component-based UI development" },
      { name: "Next.js", description: "Full-stack React framework with SSR and SSG" },
      { name: "Angular", description: "Enterprise frontend framework for large-scale web applications" },
      { name: "Vue.js", description: "Progressive framework for interactive user interfaces" },
      { name: "TypeScript", description: "Type-safe JavaScript for reliable frontends" },
      { name: "Tailwind CSS", description: "Utility-first CSS for consistent design systems" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Production AI systems with multi-model support and enterprise integration.",
    technologies: [
      { name: "OpenAI", description: "GPT models for conversational AI and content generation" },
      { name: "Azure OpenAI", description: "Enterprise OpenAI deployment on Azure infrastructure" },
      { name: "Google Gemini", description: "Multi-modal AI for diverse application requirements" },
      { name: "Semantic Kernel", description: "Microsoft AI orchestration and plugin framework" },
      { name: "LangChain", description: "LLM application frameworks and workflow orchestration" },
    ],
  },
  {
    id: "database",
    title: "Databases",
    description: "Relational, document, and in-memory data stores for modern applications.",
    technologies: [
      { name: "SQL Server", description: "Enterprise relational database for .NET applications" },
      { name: "PostgreSQL", description: "Advanced open-source relational database" },
      { name: "MySQL", description: "Widely-deployed relational database system" },
      { name: "MongoDB", description: "Flexible NoSQL document database for scalable apps" },
      { name: "Redis", description: "In-memory caching and session management" },
      { name: "Firebase", description: "Real-time database and mobile backend services" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Platforms",
    description: "Cloud-native deployment and infrastructure across major providers.",
    technologies: [
      { name: "Microsoft Azure", description: "Enterprise cloud platform with AI and DevOps services" },
      { name: "Amazon Web Services", description: "Comprehensive cloud infrastructure and services" },
      { name: "Google Cloud", description: "Cloud infrastructure, data, and AI services" },
      { name: "Vercel", description: "Frontend-optimized deployment for Next.js applications" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    description: "Automated pipelines, containerization, and development workflow tooling.",
    technologies: [
      { name: "Docker", description: "Containerization for consistent deployment environments" },
      { name: "Kubernetes", description: "Container orchestration for scalable production workloads" },
      { name: "Terraform", description: "Infrastructure as code for cloud provisioning" },
      { name: "GitHub", description: "Version control and collaborative development" },
      { name: "GitHub Actions", description: "CI/CD automation for build, test, and deploy" },
      { name: "CI/CD", description: "Continuous integration and delivery pipelines" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    description: "Cross-platform and native mobile engineering for iOS and Android.",
    technologies: [
      { name: "React Native", description: "Cross-platform iOS and Android applications" },
      { name: "Flutter", description: "High-performance cross-platform UI toolkit" },
      { name: "Swift", description: "Native iOS application development" },
      { name: "Kotlin", description: "Native Android application development" },
    ],
  },
  {
    id: "commerce-cms",
    title: "E-Commerce & CMS",
    description: "Storefront, content, and commerce platform engineering.",
    technologies: [
      { name: "Shopify", description: "E-commerce platform development and integrations" },
      { name: "WordPress", description: "CMS and marketing website engineering" },
      { name: "WooCommerce", description: "WordPress-based e-commerce extensions" },
    ],
  },
  {
    id: "file-processing",
    title: "File Processing",
    description: "Document parsing, OCR, and unstructured data extraction capabilities.",
    technologies: [
      { name: "PdfPig", description: "PDF text and metadata extraction" },
      { name: "OpenXML", description: "Microsoft Word document processing" },
      { name: "EPPlus", description: "Excel spreadsheet reading and writing" },
      { name: "Tesseract OCR", description: "Optical character recognition for images and scans" },
    ],
  },
  {
    id: "security",
    title: "Security & Auth",
    description: "Enterprise authentication, authorization, and security patterns.",
    technologies: [
      { name: "ASP.NET Core Identity", description: "User management and authentication framework" },
      { name: "OAuth 2.0", description: "Secure third-party authentication flows" },
      { name: "Google Sign-In", description: "Social authentication with enhanced security" },
      { name: "Passkeys", description: "Passwordless authentication with biometric support" },
      { name: "Single Sign-On", description: "Unified authentication across applications" },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    description: "Secure payment processing and financial transaction integration.",
    technologies: [
      { name: "Stripe", description: "Payment processing and subscription billing" },
      { name: "Google Pay", description: "Mobile payment integration" },
      { name: "Payment Gateways", description: "Multi-provider payment orchestration" },
    ],
  },
];

export const techStackGrouped = technologyCategories.map((category) => ({
  title: category.title,
  items: category.technologies.map((t) => t.name),
}));

export const techStackAll = [
  ...new Set(technologyCategories.flatMap((c) => c.technologies.map((t) => t.name))),
];
