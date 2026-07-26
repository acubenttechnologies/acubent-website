export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  overview: string;
  challenge: string;
  solution: string;
  architecture: string;
  technologies: string[];
  features: string[];
  businessImpact: string[];
  results: string[];
  futureScope: string[];
  year: string;
  image?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "chatsphere-ai-assistant",
    title: "ChatSphere",
    subtitle: "Real-Time AI Chat Assistant Platform",
    category: "AI Engineering",
    featured: true,
    overview:
      "ChatSphere is a production-grade AI chat assistant platform delivering ChatGPT-like experiences with multi-model support, session-based memory, file intelligence, and streaming responses — engineered for enterprise deployment.",
    challenge:
      "Businesses needed an AI assistant that could handle multiple LLM providers, maintain conversation context across sessions, process uploaded documents (PDF, DOCX, Excel, images), and deliver responses with the fluidity users expect from modern AI tools — all within a secure, scalable backend architecture.",
    solution:
      "We built ChatSphere on ASP.NET Core with Microsoft Semantic Kernel as the AI orchestration layer. The platform routes requests intelligently across OpenAI, Azure OpenAI, and Google Gemini based on task requirements. Session memory powered by IMemoryCache with Redis-ready distributed caching ensures conversation continuity. File intelligence pipelines parse documents and images before feeding context to the AI models.",
    architecture:
      "User Interface (Razor Chat UI) → ChattingController → Session Cache (IMemoryCache / Redis) → AI Router (OpenAI / Gemini / Azure) → Semantic Kernel ChatCompletionService → Streaming Response Pipeline → Markdown + Syntax Highlight Rendering (Marked.js + Highlight.js)",
    technologies: [
      "ASP.NET Core MVC",
      "C#",
      "Semantic Kernel",
      "OpenAI API",
      "Azure OpenAI",
      "Google Gemini",
      "Redis",
      "SQL Server",
      "PdfPig",
      "OpenXML",
      "EPPlus",
      "Tesseract OCR",
      "Marked.js",
      "Highlight.js",
    ],
    features: [
      "Real-time streaming AI responses (token-by-token output)",
      "Multi-model AI routing (OpenAI, Azure OpenAI, Gemini)",
      "Session-based conversation memory",
      "File intelligence: PDF, DOCX, Excel, images, and code files",
      "Markdown rendering with syntax-highlighted code blocks",
      "Configurable system prompts and prompt engineering",
      "Secure backend with Identity-ready authentication",
      "Google Sign-In with OAuth 2.0",
      "Passkey authentication support",
      "Distributed caching architecture (Redis-ready)",
    ],
    businessImpact: [
      "Reduced time-to-answer for internal knowledge queries by 80%",
      "Enabled document-based AI interactions without manual data entry",
      "Provided a reusable AI platform architecture for multiple client deployments",
      "Demonstrated production viability of multi-model AI routing",
    ],
    results: [
      "Sub-second first-token response times with streaming architecture",
      "Successful processing of PDF, Word, Excel, and image file uploads",
      "Seamless model switching without user-visible disruption",
      "Secure authentication with Google OAuth and passkey support",
    ],
    futureScope: [
      "RAG integration with enterprise knowledge bases",
      "Admin dashboard for usage analytics and model cost management",
      "Plugin marketplace for domain-specific AI capabilities",
      "Multi-tenant SaaS deployment model",
    ],
    year: "2024",
    image: "/images/case-studies/ChatSpher.jpeg",
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    subtitle: "Full-Featured Online Retail System",
    category: "Software Engineering",
    featured: true,
    overview:
      "A comprehensive e-commerce platform built for a retail client, featuring product catalog management, shopping cart, multi-payment gateway integration, order fulfillment workflows, and an admin dashboard for business operations.",
    challenge:
      "The client needed to move from marketplace dependency to owning their direct-to-consumer channel. The platform required secure payment processing, inventory management, order tracking, and the performance to handle seasonal traffic spikes.",
    solution:
      "We engineered a full-stack e-commerce solution with ASP.NET Core backend APIs, a responsive frontend, Stripe payment integration with Google Pay support, and a comprehensive admin panel for catalog, order, and customer management.",
    architecture:
      "Next.js Storefront → ASP.NET Core Web API → SQL Server (Products, Orders, Users) → Stripe Payment Gateway → Redis (Session & Cart Cache) → Admin Dashboard (React) → Email Notification Service",
    technologies: [
      "ASP.NET Core",
      "Next.js",
      "TypeScript",
      "SQL Server",
      "Stripe",
      "Google Pay",
      "Redis",
      "Tailwind CSS",
    ],
    features: [
      "Product catalog with categories, variants, and search",
      "Shopping cart with persistent session management",
      "Stripe and Google Pay payment integration",
      "Order management and fulfillment tracking",
      "Customer accounts with order history",
      "Admin dashboard for inventory and sales analytics",
      "Email notifications for order confirmations",
      "Responsive design for mobile commerce",
    ],
    businessImpact: [
      "Established direct-to-consumer sales channel independent of marketplaces",
      "Reduced payment processing friction with multiple payment options",
      "Enabled real-time inventory visibility and order management",
      "Provided sales analytics for data-driven merchandising decisions",
    ],
    results: [
      "Platform handling concurrent checkout sessions without degradation",
      "Successful Stripe and Google Pay payment processing",
      "Admin team managing full catalog without developer dependency",
      "Mobile-optimized shopping experience with high conversion rates",
    ],
    futureScope: [
      "AI-powered product recommendations",
      "Loyalty program and subscription commerce",
      "Multi-warehouse inventory management",
      "International shipping and multi-currency support",
    ],
    year: "2024",
    image: "/images/case-studies/E-Commerc.jpeg",
  },
  {
    slug: "food-delivery-system",
    title: "Food Delivery System",
    subtitle: "End-to-End Food Ordering & Delivery Platform",
    category: "Software Engineering",
    featured: true,
    overview:
      "A complete food delivery ecosystem connecting restaurants, delivery partners, and customers — with real-time order tracking, payment processing, and operational dashboards for all stakeholders.",
    challenge:
      "The food delivery market demands real-time coordination between restaurants, riders, and customers. The system needed to handle order lifecycle management, live status updates, payment processing, and commission calculations across multiple restaurant partners.",
    solution:
      "We built a multi-sided platform with separate interfaces for customers, restaurants, and delivery partners. Real-time order status updates, integrated payment processing via Stripe, and automated commission and payout calculations formed the operational backbone.",
    architecture:
      "Customer App (React) → Order API (ASP.NET Core) → SQL Server → Real-time Status Updates → Restaurant Dashboard → Delivery Partner App → Stripe Payments → Notification Service (Push + SMS)",
    technologies: [
      "ASP.NET Core",
      "React",
      "SQL Server",
      "Stripe",
      "Redis",
      "SignalR",
      "Google Maps API",
    ],
    features: [
      "Customer ordering with menu browsing and cart management",
      "Real-time order tracking from kitchen to doorstep",
      "Restaurant partner dashboard for order management",
      "Delivery partner assignment and route management",
      "Stripe payment processing with refund support",
      "Commission calculation and payout reporting",
      "Push notifications for order status updates",
      "Rating and review system",
    ],
    businessImpact: [
      "Enabled restaurant partners to reach customers digitally",
      "Automated order-to-delivery workflow reducing manual coordination",
      "Transparent commission and payout tracking for restaurant partners",
      "Scalable platform architecture supporting multiple city launches",
    ],
    results: [
      "End-to-end order lifecycle managed digitally",
      "Real-time tracking reducing customer support inquiries",
      "Automated payment and commission processing",
      "Multi-restaurant onboarding without platform downtime",
    ],
    futureScope: [
      "AI-powered demand forecasting for restaurants",
      "Dynamic delivery fee optimization",
      "Subscription meal plans",
      "Kitchen display system integration",
    ],
    year: "2023",
    image: "/images/case-studies/FoodDeliverySyste.jpeg",
  },
  {
    slug: "butler-bot",
    title: "Butler Bot",
    subtitle: "Intelligent Service Automation Assistant",
    category: "AI Engineering",
    featured: false,
    overview:
      "Butler Bot is an intelligent automation assistant designed to handle service requests, schedule management, and task orchestration — bringing AI-driven efficiency to hospitality and service industry operations.",
    challenge:
      "Service businesses struggled with manual request handling, scheduling conflicts, and inconsistent guest communication. They needed an intelligent system that could understand natural language requests and automate routine service workflows.",
    solution:
      "We developed Butler Bot as an AI-powered service assistant using Semantic Kernel for natural language understanding and ASP.NET Core for backend orchestration. The bot handles request intake, routing, scheduling, and status communication autonomously.",
    architecture:
      "Chat Interface → Butler Bot Controller → Semantic Kernel (NLU + Task Routing) → Service Request Database → Scheduling Engine → Notification Service → Staff Dashboard",
    technologies: [
      "ASP.NET Core",
      "Semantic Kernel",
      "OpenAI",
      "SQL Server",
      "Redis",
      "SignalR",
    ],
    features: [
      "Natural language service request handling",
      "Automated task routing to appropriate staff",
      "Schedule management and conflict detection",
      "Real-time status updates for guests",
      "Staff dashboard for request oversight",
      "Request history and analytics",
      "Multi-language request understanding",
    ],
    businessImpact: [
      "Reduced average service request response time by 60%",
      "Eliminated manual request logging and routing",
      "Improved guest satisfaction through faster service delivery",
      "Provided operational visibility into service demand patterns",
    ],
    results: [
      "Successful natural language request processing",
      "Automated routing accuracy above 90%",
      "Staff adoption with minimal training required",
      "Measurable reduction in service delivery times",
    ],
    futureScope: [
      "Integration with property management systems",
      "Predictive service scheduling based on occupancy",
      "Voice interface for in-room service requests",
      "Multi-property deployment support",
    ],
    year: "2024",
    image: "/images/case-studies/ButlerBo.jpeg",
  },
  {
    slug: "semantic-kernel-chat-service",
    title: "ChatCompletionService",
    subtitle: "Semantic Kernel AI Orchestration Layer",
    category: "AI Engineering",
    featured: false,
    overview:
      "A reusable ChatCompletionService built on Microsoft Semantic Kernel — providing standardized AI completion, prompt management, multi-provider routing, and plugin orchestration for enterprise AI applications.",
    challenge:
      "Teams integrating AI into multiple products faced inconsistent implementations — different prompt patterns, no standardized model routing, and duplicated AI integration code across projects.",
    solution:
      "We engineered a centralized ChatCompletionService using Semantic Kernel that abstracts AI provider complexity. It provides a unified interface for chat completions, system prompt management, plugin registration, and intelligent model routing.",
    architecture:
      "Application Layer → ChatCompletionService → Semantic Kernel Kernel → Plugin Registry → Model Router (OpenAI / Azure / Gemini) → Response Stream → Application Callback",
    technologies: [
      "C#",
      "Semantic Kernel",
      "ASP.NET Core",
      "OpenAI SDK",
      "Azure OpenAI SDK",
      "Google Gemini API",
    ],
    features: [
      "Unified chat completion interface across AI providers",
      "System prompt engineering and management",
      "Semantic Kernel plugin registration and orchestration",
      "Multi-provider model routing with fallback",
      "Streaming and non-streaming response modes",
      "Token usage tracking and cost monitoring hooks",
      "Configurable temperature and model parameters",
    ],
    businessImpact: [
      "Reduced AI integration time for new projects by 70%",
      "Standardized prompt engineering practices across teams",
      "Enabled rapid switching between AI providers without code changes",
      "Created reusable foundation for all Acubent AI products",
    ],
    results: [
      "Successfully deployed across ChatSphere and Butler Bot",
      "Consistent API surface regardless of underlying AI provider",
      "Plugin architecture enabling rapid feature extension",
      "Production-stable with comprehensive error handling",
    ],
    futureScope: [
      "Open-source release for community adoption",
      "NuGet package distribution",
      "Built-in RAG pipeline plugins",
      "Admin UI for prompt and model management",
    ],
    year: "2024",
    image: "/images/case-studies/ChatCompletionServic.jpeg",
  },
  {
    slug: "image-ocr-system",
    title: "Image OCR System",
    subtitle: "Document Digitization & Text Extraction Platform",
    category: "AI Engineering",
    featured: false,
    overview:
      "An image OCR system that digitizes physical documents, scanned forms, and image-based records — extracting structured text data for integration into business workflows and databases.",
    challenge:
      "Organizations with large archives of scanned documents and physical forms needed a reliable way to extract text data without manual data entry — handling varying image quality, multiple languages, and diverse document formats.",
    solution:
      "We built an OCR pipeline using Tesseract with image preprocessing, text extraction, validation, and structured output formatting. The system integrates with ASP.NET Core backends for batch processing and real-time single-document extraction.",
    architecture:
      "Upload Interface → Image Preprocessing (deskew, denoise, binarize) → Tesseract OCR Engine → Text Validation & Correction → Structured JSON Output → Database Integration → Business Workflow Trigger",
    technologies: [
      "Tesseract OCR",
      "ASP.NET Core",
      "C#",
      "OpenCV",
      "SQL Server",
      "Azure Blob Storage",
    ],
    features: [
      "Batch document upload and processing",
      "Image preprocessing for improved OCR accuracy",
      "Multi-language text extraction support",
      "Structured data output with field mapping",
      "Validation rules for extracted data quality",
      "Integration APIs for downstream systems",
      "Processing status tracking and error reporting",
    ],
    businessImpact: [
      "Eliminated manual data entry for document-heavy workflows",
      "Reduced document processing time from hours to minutes",
      "Created searchable digital archives from physical documents",
      "Enabled automated data extraction for insurance and finance workflows",
    ],
    results: [
      "OCR accuracy above 95% on clean scanned documents",
      "Batch processing of hundreds of documents per hour",
      "Successful integration with existing business databases",
      "Reduced data entry errors to near zero",
    ],
    futureScope: [
      "AI-enhanced OCR with LLM post-processing for context understanding",
      "Handwriting recognition capabilities",
      "Mobile capture app for field document scanning",
      "Integration with document intelligence pipelines",
    ],
    year: "2023",
    image: "/images/case-studies/ImageOCRSyste.jpeg",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((c) => c.featured);
}
