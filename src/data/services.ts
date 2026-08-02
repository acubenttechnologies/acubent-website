export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: "software" | "ai" | "cloud" | "transformation";
  problem: string;
  solution: string;
  process: string[];
  benefits: string[];
  technologies: string[];
  useCases: string[];
  icon: string;
  image?: string;
};

export const serviceCategories = [
  { id: "software", label: "Software Engineering" },
  { id: "ai", label: "AI Engineering" },
  { id: "cloud", label: "Cloud Engineering" },
  { id: "transformation", label: "Digital Transformation" },
] as const;

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored applications engineered for your specific business workflows and growth trajectory.",
    description:
      "We design and build custom software that fits your operations — not the other way around. From internal tools to customer-facing platforms, every system is architected for maintainability, security, and scale.",
    category: "software",
    problem:
      "Off-the-shelf software forces businesses to adapt their processes to generic tools, creating inefficiencies and limiting growth.",
    solution:
      "Purpose-built applications designed around your workflows, integrated with your existing systems, and engineered to evolve with your business.",
    process: [
      "Requirements analysis and workflow mapping",
      "System architecture and technology selection",
      "Iterative development with milestone deliverables",
      "Integration testing and production deployment",
    ],
    benefits: [
      "Software that matches your exact business logic",
      "Reduced operational friction and manual workarounds",
      "Competitive advantage through proprietary tooling",
      "Full ownership of your intellectual property",
    ],
    technologies: ["ASP.NET Core", "C#", "React", "Next.js", "TypeScript", "SQL Server", "PostgreSQL"],
    useCases: [
      "Internal operations platforms",
      "Customer portals and dashboards",
      "Industry-specific workflow systems",
      "Data management and reporting tools",
    ],
    icon: "Code2",
    image: "/images/services/CustomSoftwareDevelopmen.jpeg",
  },
  {
    slug: "enterprise-applications",
    title: "Enterprise Applications",
    shortDescription:
      "Robust, secure systems built for complex organizations and high-stakes operations.",
    description:
      "Enterprise software demands reliability, security, and scalability. We build applications that handle complex business rules, multi-tenant architectures, role-based access, and integration with legacy systems.",
    category: "software",
    problem:
      "Enterprise teams need systems that are secure, auditable, and capable of handling complex workflows across departments — without sacrificing performance.",
    solution:
      "Architected enterprise applications with identity management, granular permissions, audit trails, and API-first integration patterns.",
    process: [
      "Stakeholder workshops and requirements documentation",
      "Security and compliance architecture review",
      "Phased development with UAT cycles",
      "Production rollout with monitoring and support",
    ],
    benefits: [
      "Enterprise-grade security and access control",
      "Seamless integration with existing systems",
      "Audit-ready logging and compliance support",
      "Scalable architecture for organizational growth",
    ],
    technologies: ["ASP.NET Core", "C#", "SQL Server", "Redis", "Azure AD", "OAuth 2.0", "REST APIs"],
    useCases: [
      "Internal enterprise portals",
      "Multi-department workflow systems",
      "Compliance and audit platforms",
      "B2B partner management systems",
    ],
    icon: "Building2",
    image: "/images/services/EnterpriseApplication.jpeg",
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    shortDescription:
      "Multi-tenant SaaS platforms engineered for subscription economics and rapid scaling.",
    description:
      "We build SaaS products from architecture to launch — multi-tenancy, subscription billing, onboarding flows, admin dashboards, and the infrastructure to scale from first customer to thousands.",
    category: "software",
    problem:
      "Building a SaaS product requires more than a web app — it needs billing, tenant isolation, onboarding, analytics, and infrastructure that scales economically.",
    solution:
      "End-to-end SaaS engineering with multi-tenant architecture, payment integration, and cloud-native deployment patterns.",
    process: [
      "Product architecture and tenant model design",
      "Core platform and billing integration",
      "Admin tooling and analytics dashboards",
      "Launch support and scaling optimization",
    ],
    benefits: [
      "Recurring revenue-ready platform architecture",
      "Stripe and payment gateway integration",
      "Tenant isolation and data security",
      "Infrastructure that scales with user growth",
    ],
    technologies: ["Next.js", "ASP.NET Core", "Stripe", "PostgreSQL", "Redis", "Vercel", "Azure"],
    useCases: [
      "B2B SaaS platforms",
      "Vertical SaaS for specific industries",
      "API-first product platforms",
      "White-label software solutions",
    ],
    icon: "Cloud",
    image: "/images/services/SaaSDevelopmen.jpeg",
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    shortDescription:
      "Production AI systems — assistants, automation, and intelligent workflows that deliver real value.",
    description:
      "We engineer AI solutions that work in production environments. From conversational assistants to document intelligence and workflow automation, our AI implementations are secure, scalable, and grounded in real business outcomes.",
    category: "ai",
    problem:
      "Most AI initiatives stall at the prototype stage — lacking proper architecture, security, monitoring, and integration with business systems.",
    solution:
      "Production-grade AI engineering with multi-model support, session management, streaming architecture, and enterprise security patterns.",
    process: [
      "Use case validation and feasibility assessment",
      "AI architecture and model selection",
      "Development with prompt engineering and testing",
      "Production deployment with monitoring",
    ],
    benefits: [
      "AI features that survive production traffic",
      "Multi-provider flexibility (OpenAI, Azure, Gemini)",
      "Secure, identity-ready AI backends",
      "Measurable productivity and cost improvements",
    ],
    technologies: ["Semantic Kernel", "OpenAI", "Azure OpenAI", "Google Gemini", "ASP.NET Core", "Redis"],
    useCases: [
      "Customer support AI assistants",
      "Internal knowledge assistants",
      "Automated document processing",
      "Intelligent workflow automation",
    ],
    icon: "Brain",
    image: "/images/services/AISolution.jpeg",
  },
  {
    slug: "llm-integration",
    title: "LLM Integration",
    shortDescription:
      "Integrate large language models into your products with proper routing, memory, and security.",
    description:
      "We integrate LLMs into existing and new products with intelligent model routing, conversation memory, streaming responses, and the backend infrastructure to support them at scale.",
    category: "ai",
    problem:
      "Adding an LLM to a product requires more than an API call — it needs memory management, context handling, cost optimization, and fallback strategies.",
    solution:
      "Structured LLM integration with ChatCompletionService patterns, multi-model routing, caching, and production monitoring.",
    process: [
      "Integration architecture design",
      "Model routing and prompt system development",
      "Memory and session management implementation",
      "Performance optimization and cost management",
    ],
    benefits: [
      "Reliable multi-model AI routing",
      "Session continuity and context management",
      "Token streaming for responsive UX",
      "Cost-optimized model selection",
    ],
    technologies: ["Semantic Kernel", "OpenAI API", "Azure OpenAI", "Google Gemini", "Redis", "ASP.NET Core"],
    useCases: [
      "In-app AI assistants",
      "Code generation tools",
      "Content creation platforms",
      "Domain-specific copilots",
    ],
    icon: "MessageSquare",
    image: "/images/services/LLMIntegratio.jpeg",
  },
  {
    slug: "document-intelligence",
    title: "Document Intelligence",
    shortDescription:
      "Extract, process, and understand documents — PDFs, Word files, spreadsheets, and images.",
    description:
      "We build document processing pipelines that handle PDF parsing, Word document extraction, Excel data processing, and image OCR — turning unstructured documents into actionable structured data.",
    category: "ai",
    problem:
      "Businesses sit on mountains of unstructured documents — invoices, contracts, reports — with manual processing creating bottlenecks and errors.",
    solution:
      "Automated document intelligence pipelines with multi-format parsing, OCR, data extraction, and integration into business workflows.",
    process: [
      "Document type analysis and pipeline design",
      "Parser and OCR implementation",
      "Validation and error handling systems",
      "Integration with downstream business systems",
    ],
    benefits: [
      "Automated data extraction from documents",
      "Reduced manual processing time",
      "Higher accuracy through validation pipelines",
      "Scalable processing for high document volumes",
    ],
    technologies: ["PdfPig", "OpenXML", "EPPlus", "Tesseract OCR", "ASP.NET Core", "Semantic Kernel"],
    useCases: [
      "Invoice and receipt processing",
      "Contract analysis and extraction",
      "Insurance document processing",
      "Compliance document review",
    ],
    icon: "FileSearch",
    image: "/images/services/DocumentIntelligenc.jpeg",
  },
  {
    slug: "ocr-solutions",
    title: "OCR Solutions",
    shortDescription:
      "Optical character recognition systems for digitizing physical and scanned documents.",
    description:
      "We implement OCR solutions using Tesseract and cloud OCR services, integrated into document workflows for automated text extraction, classification, and data entry elimination.",
    category: "ai",
    problem:
      "Physical documents, scanned forms, and image-based records remain trapped in formats that can't be searched, analyzed, or integrated with digital systems.",
    solution:
      "OCR pipelines with preprocessing, text extraction, validation, and structured output integration.",
    process: [
      "Document source analysis and preprocessing design",
      "OCR engine configuration and tuning",
      "Accuracy validation and correction workflows",
      "System integration and automation",
    ],
    benefits: [
      "Digitization of physical document archives",
      "Searchable, indexable document repositories",
      "Automated form data extraction",
      "Integration with existing business systems",
    ],
    technologies: ["Tesseract", "ASP.NET Core", "Azure Cognitive Services", "Python", "SQL Server"],
    useCases: [
      "Form digitization",
      "Archive scanning projects",
      "ID and certificate verification",
      "Medical record digitization",
    ],
    icon: "ScanText",
  },
  {
    slug: "api-development",
    title: "API Development",
    shortDescription:
      "Well-designed REST APIs that power integrations, mobile apps, and third-party ecosystems.",
    description:
      "We design and build APIs with clear contracts, comprehensive documentation, versioning strategies, and the performance characteristics your integrations demand.",
    category: "cloud",
    problem:
      "Poorly designed APIs create integration debt — brittle connections, versioning nightmares, and performance bottlenecks that compound over time.",
    solution:
      "API-first development with OpenAPI documentation, consistent error handling, rate limiting, and versioning built in from the start.",
    process: [
      "API contract design and documentation",
      "Implementation with authentication and authorization",
      "Performance testing and optimization",
      "Developer portal and integration support",
    ],
    benefits: [
      "Clean, documented API contracts",
      "Secure authentication and authorization",
      "Versioned APIs for backward compatibility",
      "Performance-optimized endpoints",
    ],
    technologies: ["ASP.NET Core Web API", "REST", "OpenAPI", "OAuth 2.0", "Redis", "PostgreSQL"],
    useCases: [
      "Mobile app backends",
      "Third-party integration platforms",
      "Microservices communication",
      "Partner API ecosystems",
    ],
    icon: "Webhook",
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering",
    shortDescription:
      "Cloud architecture, migration, and infrastructure engineered for reliability and cost efficiency.",
    description:
      "We architect and deploy cloud infrastructure on Azure and AWS — from initial provisioning to CI/CD pipelines, monitoring, and cost optimization strategies.",
    category: "cloud",
    problem:
      "Cloud adoption without proper architecture leads to runaway costs, security gaps, and systems that are harder to maintain than the on-premise systems they replaced.",
    solution:
      "Cloud-native architecture with infrastructure as code, automated deployments, monitoring, and cost management built into the foundation.",
    process: [
      "Cloud readiness assessment",
      "Architecture design and cost modeling",
      "Infrastructure provisioning and CI/CD setup",
      "Migration execution and optimization",
    ],
    benefits: [
      "Scalable, resilient cloud infrastructure",
      "Automated deployment pipelines",
      "Cost-optimized resource allocation",
      "Production monitoring and alerting",
    ],
    technologies: ["Azure", "AWS", "Docker", "GitHub Actions", "Terraform", "Vercel"],
    useCases: [
      "Cloud migration projects",
      "Containerized application deployment",
      "Auto-scaling web applications",
      "Multi-region infrastructure",
    ],
    icon: "Server",
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    shortDescription:
      "Modernize operations, automate workflows, and digitize business processes end to end.",
    description:
      "Digital transformation isn't about adopting technology for its own sake — it's about reengineering how your business operates. We help organizations modernize systems, automate manual processes, and build the digital foundation for future growth.",
    category: "transformation",
    problem:
      "Manual processes, disconnected systems, and legacy technology create operational drag that limits growth and increases risk.",
    solution:
      "Strategic digital transformation with workflow automation, system integration, and modern platform development.",
    process: [
      "Current-state assessment and opportunity mapping",
      "Transformation roadmap and prioritization",
      "Phased implementation with change management",
      "Measurement and continuous improvement",
    ],
    benefits: [
      "Eliminated manual process bottlenecks",
      "Connected, integrated business systems",
      "Data-driven operational visibility",
      "Foundation for future innovation",
    ],
    technologies: ["ASP.NET Core", "React", "Azure", "Power Automate", "REST APIs", "SQL Server"],
    useCases: [
      "End-to-end process digitization",
      "Paper-to-digital transitions",
      "Cross-department system integration",
      "Operational dashboard development",
    ],
    icon: "RefreshCw",
  },
  {
    slug: "legacy-modernization",
    title: "Legacy Modernization",
    shortDescription:
      "Migrate and modernize legacy systems without disrupting critical business operations.",
    description:
      "We modernize legacy applications using strangler fig patterns, API layers, and phased migrations — preserving business continuity while upgrading technology foundations.",
    category: "transformation",
    problem:
      "Legacy systems are expensive to maintain, difficult to integrate with modern tools, and increasingly risky as technical talent familiar with them retires.",
    solution:
      "Structured modernization with risk-managed migration paths, parallel running, and incremental value delivery.",
    process: [
      "Legacy system audit and dependency mapping",
      "Modernization strategy and risk assessment",
      "Incremental migration with parallel operations",
      "Decommissioning and knowledge transfer",
    ],
    benefits: [
      "Reduced maintenance costs",
      "Modern, maintainable technology stack",
      "Improved security and compliance posture",
      "Integration capability with modern systems",
    ],
    technologies: ["ASP.NET Core", "React", "Azure", "Docker", "SQL Server", "PostgreSQL"],
    useCases: [
      "Desktop-to-web migrations",
      "Monolith-to-modular refactoring",
      "Database modernization",
      "Technology stack upgrades",
    ],
    icon: "ArrowUpRight",
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    shortDescription:
      "Automate repetitive business processes with intelligent, reliable workflow systems.",
    description:
      "We build workflow automation systems that eliminate manual handoffs, reduce errors, and accelerate business operations — from simple approval chains to complex multi-system orchestration.",
    category: "transformation",
    problem:
      "Manual workflows with email chains, spreadsheet tracking, and human handoffs create delays, errors, and zero visibility into process status.",
    solution:
      "Automated workflow engines with configurable rules, notifications, audit trails, and integration with existing business systems.",
    process: [
      "Workflow mapping and bottleneck identification",
      "Automation rules and exception handling design",
      "System development and integration",
      "Monitoring and optimization",
    ],
    benefits: [
      "Faster process completion times",
      "Eliminated manual data entry errors",
      "Full process visibility and audit trails",
      "Scalable handling of increased volume",
    ],
    technologies: ["ASP.NET Core", "Azure Functions", "REST APIs", "SQL Server", "Redis"],
    useCases: [
      "Approval workflow systems",
      "Order processing automation",
      "Employee onboarding workflows",
      "Compliance review automation",
    ],
    icon: "Workflow",
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    shortDescription:
      "Ongoing engineering support to keep your systems secure, performant, and evolving.",
    description:
      "Software doesn't end at launch. We provide ongoing maintenance, security updates, performance optimization, bug fixes, and feature development to keep your systems running at their best.",
    category: "software",
    problem:
      "Without dedicated engineering support, production systems accumulate technical debt, security vulnerabilities, and performance degradation.",
    solution:
      "Structured maintenance engagements with SLA-backed response times, proactive monitoring, and planned improvement cycles.",
    process: [
      "System health assessment",
      "Support agreement and SLA definition",
      "Proactive monitoring and maintenance",
      "Planned improvement and feature backlog",
    ],
    benefits: [
      "Reduced downtime and faster issue resolution",
      "Proactive security patching",
      "Continuous performance optimization",
      "Dedicated engineering continuity",
    ],
    technologies: ["ASP.NET Core", "Azure", "Docker", "GitHub Actions", "Application Insights"],
    useCases: [
      "Post-launch application support",
      "Security patch management",
      "Performance tuning",
      "Feature iteration and enhancement",
    ],
    icon: "Wrench",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Native and cross-platform iOS and Android applications engineered for performance, security, and scale.",
    description:
      "We design and build mobile applications that deliver reliable experiences on iOS and Android. From consumer apps to B2B field tools, every build includes solid architecture, secure API integration, and production-ready deployment to the App Store and Google Play.",
    category: "software",
    problem:
      "Businesses need mobile presence, but poorly built apps suffer from crashes, slow performance, weak security, and painful store approval processes.",
    solution:
      "Mobile engineering with clear architecture, native or cross-platform options, secure backend integration, and structured release management.",
    process: [
      "Product scoping and platform strategy",
      "UX alignment and technical architecture",
      "Iterative development with device testing",
      "Store submission and post-launch support",
    ],
    benefits: [
      "Reliable iOS and Android experiences",
      "Secure API and authentication integration",
      "Performance-optimized mobile architecture",
      "App Store and Play Store deployment support",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "ASP.NET Core", "Firebase", "REST APIs"],
    useCases: [
      "Customer-facing mobile applications",
      "B2B field service and operations apps",
      "E-commerce and loyalty mobile apps",
      "Internal productivity and workflow apps",
    ],
    icon: "Smartphone",
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    shortDescription:
      "Custom WordPress websites and CMS solutions built for performance, security, and easy content management.",
    description:
      "We build professional WordPress sites and content platforms — custom themes, plugin integration, SEO-friendly structure, and hardened deployments. Whether marketing sites or content-heavy portals, we engineer WordPress as a maintainable business asset.",
    category: "software",
    problem:
      "Generic WordPress templates create slow, insecure sites that are difficult to maintain, poorly optimized, and hard to scale as content and traffic grow.",
    solution:
      "Custom WordPress development with performance optimization, security best practices, structured content modeling, and clean handoff for your team.",
    process: [
      "Requirements and content structure planning",
      "Theme and component development",
      "Plugin integration and customization",
      "Performance, security, and launch optimization",
    ],
    benefits: [
      "Fast, SEO-ready WordPress experiences",
      "Custom design aligned with your brand",
      "Secure configuration and update strategy",
      "Content workflows your team can manage",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "Elementor", "WooCommerce", "Cloudflare", "REST APIs"],
    useCases: [
      "Corporate and marketing websites",
      "Blog and content publishing platforms",
      "Landing pages and campaign sites",
      "WordPress + WooCommerce storefronts",
    ],
    icon: "Layout",
  },
  {
    slug: "shopify-development",
    title: "Shopify Store Development",
    shortDescription:
      "Shopify e-commerce stores with custom themes, integrations, and conversion-focused storefront engineering.",
    description:
      "We build and optimize Shopify stores for brands that need more than a basic template — custom theme development, app integrations, checkout optimization, and scalable storefront architecture that supports growth.",
    category: "software",
    problem:
      "Out-of-the-box Shopify setups often limit branding, conversion optimization, and integration with inventory, CRM, and fulfillment systems.",
    solution:
      "Engineered Shopify storefronts with custom themes, third-party integrations, performance tuning, and analytics-ready e-commerce architecture.",
    process: [
      "Store strategy and catalog structure planning",
      "Theme customization or custom development",
      "Payment, shipping, and app integrations",
      "Launch, QA, and conversion optimization",
    ],
    benefits: [
      "Brand-aligned Shopify storefronts",
      "Reliable payment and fulfillment integrations",
      "Mobile-optimized shopping experiences",
      "Scalable foundation for catalog growth",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "Shopify Apps", "Stripe", "Klaviyo", "Google Analytics"],
    useCases: [
      "D2C brand Shopify stores",
      "Shopify redesign and migration projects",
      "Custom product and collection experiences",
      "Multi-channel commerce integrations",
    ],
    icon: "ShoppingBag",
  },
  {
    slug: "ux-ui-design",
    title: "UX/UI Design & Product Design",
    shortDescription:
      "User-centered interface design, wireframes, and prototypes that improve usability and support business goals.",
    description:
      "We design digital experiences that are clear, usable, and aligned with your product strategy. From research and wireframes to high-fidelity UI and design systems, our design work bridges user needs and engineering execution.",
    category: "transformation",
    problem:
      "Products with poor UX create friction, low conversion, and expensive rework during development because design decisions were never validated early.",
    solution:
      "Structured UX/UI design with user flows, wireframes, interactive prototypes, and developer-ready design specifications.",
    process: [
      "Discovery, user flows, and information architecture",
      "Wireframing and interactive prototyping",
      "Visual UI design and component systems",
      "Design handoff and implementation support",
    ],
    benefits: [
      "Improved usability and user satisfaction",
      "Higher conversion and engagement rates",
      "Reduced development rework and ambiguity",
      "Consistent, scalable design systems",
    ],
    technologies: ["Figma", "Adobe XD", "Design Systems", "Prototyping", "User Flow Mapping", "Accessibility (WCAG)"],
    useCases: [
      "Web and mobile app interface design",
      "SaaS dashboard and admin UX",
      "E-commerce UX optimization",
      "Design system creation for product teams",
    ],
    icon: "Palette",
  },
];

export const homepageExcludedServiceSlugs = [
  "api-development",
  "ocr-solutions",
  "legacy-modernization",
] as const;

export function getHomepageServices(): Service[] {
  const excluded = new Set<string>(homepageExcludedServiceSlugs);
  return services.filter((service) => !excluded.has(service.slug));
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((s) => s.category === category);
}
