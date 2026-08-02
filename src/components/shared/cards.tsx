import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Brain,
  Building2,
  Cloud,
  Code2,
  FileSearch,
  MessageSquare,
  RefreshCw,
  ScanText,
  Server,
  Webhook,
  Workflow,
  Wrench,
  ArrowUpRight,
  Layout,
  Palette,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Building2,
  Cloud,
  Brain,
  MessageSquare,
  FileSearch,
  ScanText,
  Webhook,
  Server,
  RefreshCw,
  ArrowUpRight,
  Workflow,
  Wrench,
  Smartphone,
  Layout,
  ShoppingBag,
  Palette,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] || Code2;
  return <Icon className={cn("h-6 w-6", className)} />;
}

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon?: string;
  category?: string;
};

export function ServiceCard({ title, description, href, icon, category }: ServiceCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="h-full border-border/60 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-elevated transition-all duration-300">
        <CardHeader>
          {icon && (
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <ServiceIcon name={icon} />
            </div>
          )}
          {category && <Badge variant="muted" className="mb-2 w-fit">{category}</Badge>}
          <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Learn more <ArrowRight className="h-4 w-4" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

type CaseStudyCardProps = {
  title: string;
  subtitle: string;
  category: string;
  href: string;
  year: string;
  image?: string;
};

export function CaseStudyCard({ title, subtitle, category, href, year, image }: CaseStudyCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="h-full overflow-hidden border-border/60 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
        {image ? (
          <div className="relative aspect-video w-full overflow-hidden border-b border-border/60 bg-muted/30">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized={process.env.NODE_ENV === "development"}
            />
          </div>
        ) : (
          <div className="h-2 bg-gradient-to-r from-primary via-brand-cyan to-primary/50" />
        )}
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary">{category}</Badge>
            <span className="text-xs text-muted-foreground">{year}</span>
          </div>
          <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription className="text-base">{subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            View case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

type BlogCardProps = {
  title: string;
  excerpt: string;
  href: string;
  category: string;
  readTime: string;
  publishedAt: string;
};

export function BlogCard({ title, excerpt, href, category, readTime, publishedAt }: BlogCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="h-full border-border/60 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-elevated transition-all duration-300">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="muted">{category}</Badge>
            <span className="text-xs text-muted-foreground">{readTime}</span>
          </div>
          <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </CardTitle>
          <CardDescription className="line-clamp-3">{excerpt}</CardDescription>
        </CardHeader>
        <CardContent>
          <time className="text-xs text-muted-foreground" dateTime={publishedAt}>
            {new Date(publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </CardContent>
      </Card>
    </Link>
  );
}

type IndustryCardProps = {
  title: string;
  description: string;
  href: string;
};

export function IndustryCard({ title, description, href }: IndustryCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="h-full border-border/60 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-elevated transition-all duration-300">
        <CardHeader>
          <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Explore <ArrowRight className="h-4 w-4" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

type TechBadgeProps = {
  name: string;
  description?: string;
};

export function TechBadge({ name, description }: TechBadgeProps) {
  return (
    <div className="group relative">
      <Badge
        variant="outline"
        className="px-4 py-2 text-sm font-medium hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-default"
      >
        {name}
      </Badge>
      {description && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
          <div className="rounded-lg bg-brand-navy px-3 py-2 text-xs text-white whitespace-nowrap shadow-elevated">
            {description}
          </div>
        </div>
      )}
    </div>
  );
}
