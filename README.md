# Acubent — Premium Software Engineering Website

Production-ready marketing website for **Acubent**, a premium software engineering company specializing in intelligent software, AI-powered solutions, and enterprise applications.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Radix UI** (shadcn/ui patterns)
- **React Hook Form + Zod**
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── ui/           # Design system primitives
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Page sections
│   ├── shared/       # Reusable components
│   ├── motion/       # Animation components
│   └── forms/        # Form components
├── data/             # Content data layer
└── lib/              # Utilities, config, metadata
```

## Pages

- Home, About, Services (13 services), Industries, Technologies
- Process, Case Studies (6 projects), Why Acubent
- Insights/Blog (4 articles), FAQ, Contact
- Privacy Policy, Terms, 404, Sitemap

## Troubleshooting (Windows)

If `npm install` shows `EPERM` cleanup warnings:

```powershell
# Run PowerShell as Administrator in D:\Acubent
.\scripts\clean-install.ps1
```

Or: `npm run reinstall`

Optimized for [Vercel](https://vercel.com) deployment. Set `siteConfig.url` in `src/lib/site-config.ts` to your production domain.

## Contact

- Email: acubenttechnologies@gmail.com
- Phone: +91 8448119916, +91 8826262508, +91 7668615923
- LinkedIn: https://www.linkedin.com/company/acubent/
- GitHub: https://github.com/acubent
