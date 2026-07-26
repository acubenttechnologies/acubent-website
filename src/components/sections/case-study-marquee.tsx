"use client";

import { CaseStudyCard } from "@/components/shared/cards";
import { HorizontalCardMarquee } from "@/components/sections/horizontal-card-marquee";
import type { CaseStudy } from "@/data/case-studies";

type CaseStudyMarqueeProps = {
  studies: CaseStudy[];
};

export function CaseStudyMarquee({ studies }: CaseStudyMarqueeProps) {
  return (
    <HorizontalCardMarquee
      items={studies}
      getKey={(study) => study.slug}
      prevLabel="Previous case studies"
      nextLabel="Next case studies"
      renderCard={(study) => (
        <CaseStudyCard
          title={study.title}
          subtitle={study.subtitle}
          category={study.category}
          href={`/case-studies/${study.slug}`}
          year={study.year}
          image={study.image}
        />
      )}
    />
  );
}
