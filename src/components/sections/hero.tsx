"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { trustIndicators } from "@/data/company";

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.15] dark:opacity-[0.08]" />
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] glow-orb rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] glow-orb rounded-full blur-3xl opacity-60" />

      <div className="container-wide section-padding relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <motion.div
            className="lg:pr-4 xl:pr-6"
            variants={shouldReduceMotion ? undefined : heroContainer}
            initial="hidden"
            animate="visible"
          >
          <motion.div variants={shouldReduceMotion ? undefined : heroItem}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:text-sm sm:px-4 sm:py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Premium Software Engineering
            </span>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-5 max-w-[32rem] font-display text-[1.75rem] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.375rem] xl:text-[2.625rem] leading-[1.18] text-balance"
          >
            We engineer{" "}
            <span className="gradient-text">intelligent software</span>{" "}
            that scales with your business
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-4 max-w-[26rem] text-sm leading-[1.7] text-muted-foreground sm:text-[0.9375rem] lg:text-base text-balance"
          >
            {siteConfig.usp} From AI-powered platforms to enterprise applications —
            built with engineering precision, not template thinking.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : heroItem}
            className="mt-7 flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
          >
            <Button size="default" asChild className="h-11 px-6 shadow-card hover:shadow-elevated transition-shadow">
              <Link href="/contact">
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="default" variant="outline" asChild className="h-11 px-6">
              <Link href="/case-studies">View Our Work</Link>
            </Button>
          </motion.div>
        </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : heroItem}
            initial="hidden"
            animate="visible"
            className="relative mx-auto w-full max-w-2xl lg:max-w-none"
          >
            <div className="relative aspect-[4/3] w-full lg:min-h-[24rem] xl:min-h-[28rem]">
              <Image
                src="/images/hero/Hero_PNG_image.png"
                alt="Acubent intelligent software engineering platform"
                fill
                priority
                className="object-contain object-center"
                sizes="(max-width: 1024px) 90vw, 50vw"
                unoptimized={process.env.NODE_ENV === "development"}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="border-y border-border/50 bg-muted/40 py-8">
      <div className="container-wide px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {trustIndicators.map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
