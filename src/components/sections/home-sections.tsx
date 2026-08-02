"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { ServiceMarquee } from "@/components/sections/service-marquee";
import { CaseStudyMarquee } from "@/components/sections/case-study-marquee";
import { siteConfig } from "@/lib/site-config";
import { services, getHomepageServices } from "@/data/services";
import { industries } from "@/data/industries";
import { processSteps, aiCapabilities, whyAcubent, statistics, faqs, testimonialsStructure } from "@/data/company";
import { getFeaturedReviews } from "@/data/reviews";
import { caseStudies } from "@/data/case-studies";
import { IndustryCard } from "@/components/shared/cards";
import { ReviewCard } from "@/components/shared/review-card";
import { AnimatedCounter } from "@/components/motion/counter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CTASection } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
export function IntroSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn>
            <SectionHeader
              label="Who We Are"
              title="Engineering partners for businesses that build for the long term"
              description={siteConfig.philosophy}
            />
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="space-y-6">
              <blockquote className="border-l-4 border-primary pl-6 text-lg text-muted-foreground italic leading-relaxed">
                &ldquo;{siteConfig.promise}&rdquo;
              </blockquote>
              <p className="text-muted-foreground leading-relaxed">
                Acubent is a software engineering company specializing in intelligent applications,
                AI-powered solutions, and enterprise-grade systems. We work with startups, SMBs, and
                enterprise teams across healthcare, finance, logistics, retail, and more.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
              >
                Learn about our approach <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const featured = getHomepageServices();

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Services"
            title="End-to-end engineering across software, AI, and cloud"
            description="From architecture to deployment, we deliver production-ready systems engineered for your business context."
            align="center"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <ServiceMarquee services={featured} />
        </FadeIn>
        <FadeIn className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Industries"
            title="Domain expertise across regulated and high-growth sectors"
            description="We understand the compliance, performance, and integration requirements unique to each industry we serve."
            align="center"
          />
        </FadeIn>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.slice(0, 6).map((industry) => (
            <StaggerItem key={industry.slug}>
              <IndustryCard
                title={industry.title}
                description={industry.description}
                href={`/industries#${industry.slug}`}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeIn className="mt-12 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            Explore all industries <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Our Process"
            title="Structured delivery from discovery to production"
            description="Every engagement follows a proven methodology — transparent milestones, documented decisions, and working software at every stage."
            align="center"
          />
        </FadeIn>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />
          <StaggerContainer className="space-y-8">
            {processSteps.map((step) => (
              <StaggerItem key={step.step}>
                <div className="relative flex gap-6 md:gap-10">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-display font-bold text-lg z-10">
                    {step.step}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                      <Badge variant="muted">{step.duration}</Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
        <FadeIn className="mt-8 text-center">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            Learn more about our process <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export function CaseStudiesSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Case Studies"
            title="Systems we've engineered in production"
            description="Real projects with documented architecture, measurable outcomes, and production-proven engineering."
            align="center"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <CaseStudyMarquee studies={caseStudies} />
        </FadeIn>
        <FadeIn className="mt-12 text-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            View all case studies <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export function AICapabilitiesSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="AI Capabilities"
            title="Production AI — not prototypes"
            description="We build AI systems that survive real traffic, handle real documents, and deliver real business value."
            align="center"
          />
        </FadeIn>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiCapabilities.map((cap) => (
            <StaggerItem key={cap.title}>
              <div className="rounded-xl border border-border/60 bg-card p-6 h-full hover:border-primary/30 hover:shadow-card transition-all duration-300">
                <h3 className="font-display text-lg font-semibold mb-2">{cap.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function WhyAcubentSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Why Acubent"
            title="We compete on engineering quality, not price"
            description="Our clients choose us for technical depth, honest communication, and systems that perform under real-world conditions."
            align="center"
          />
        </FadeIn>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyAcubent.map((item) => (
            <StaggerItem key={item.title}>
              <div className="rounded-xl border border-border/60 bg-card p-6 h-full">
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeIn className="mt-12 text-center">
          <Link
            href="/why-acubent"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            Read more <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export function StatisticsSection() {
  return (
    <section className="section-padding relative overflow-hidden border-y border-border bg-muted/40">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="container-wide relative">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-foreground">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const featuredReviews = getFeaturedReviews();

  return (
    <section className="section-padding">
      <div className="container-wide">
        <FadeIn>
          <SectionHeader
            label="Client Voices"
            title="Trusted by teams building for growth"
            align="center"
          />
        </FadeIn>
        {featuredReviews.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredReviews.map((review, index) => (
              <FadeIn key={review.id} delay={index * 0.05}>
                <ReviewCard review={review} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center rounded-xl border border-dashed border-border bg-muted/30 p-12">
              <p className="text-muted-foreground leading-relaxed">
                {testimonialsStructure.message}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Share your review <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary hover:gap-3 transition-all"
                >
                  Explore case studies <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <FadeIn>
            <SectionHeader
              label="FAQ"
              title="Common questions about working with Acubent"
              description="Can't find what you're looking for? Reach out directly — we respond within one business day."
            />
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
            >
              View all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.slice(0, 5).map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function HomeCTASection() {
  return (
    <CTASection
      title="Ready to engineer your next system?"
      description="Tell us about your project. We'll respond with an honest assessment of how we can help — no sales pressure, no generic proposals."
    />
  );
}
