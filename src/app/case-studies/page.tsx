import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { CaseStudyCard } from "@/components/shared/cards";
import { caseStudies } from "@/data/case-studies";

export const metadata = createMetadata({
  title: "Case Studies",
  description:
    "Explore Acubent's portfolio: ChatSphere AI assistant, e-commerce platforms, food delivery systems, document OCR, and enterprise software projects.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        label="Case Studies"
        title="Production systems with documented outcomes"
        description="Real projects with detailed architecture, technology choices, and measurable business impact."
      />

      <section className="section-padding">
        <div className="container-wide">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug}>
                <CaseStudyCard
                  title={study.title}
                  subtitle={study.subtitle}
                  category={study.category}
                  href={`/case-studies/${study.slug}`}
                  year={study.year}
                  image={study.image}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="Want results like these for your project?"
        description="Share your requirements and we'll discuss how our engineering approach applies to your context."
      />
    </>
  );
}
