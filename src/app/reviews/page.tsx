import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ReviewForm } from "@/components/forms/review-form";
import { ReviewCard } from "@/components/shared/review-card";
import { getPublishedReviews } from "@/data/reviews";

export const metadata = createMetadata({
  title: "Client Reviews",
  description:
    "Read client reviews of Acubent and share your experience working with our software engineering team.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const publishedReviews = getPublishedReviews();

  return (
    <>
      <PageHeader
        label="Reviews"
        title="What our clients say"
        description="Real feedback from teams we've partnered with. Share your experience — we review every submission before publishing."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <FadeIn>
                <ReviewForm />
              </FadeIn>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <FadeIn delay={0.1}>
                <div className="rounded-xl border border-border/60 bg-muted/30 p-6">
                  <h2 className="font-display text-lg font-semibold mb-2">How it works</h2>
                  <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Submit your review using the form.</li>
                    <li>We receive it by email and review it internally.</li>
                    <li>Approved reviews appear on this page and may be featured on our homepage.</li>
                  </ol>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {publishedReviews.length > 0 && (
        <section className="section-padding bg-muted/30 border-t border-border/60">
          <div className="container-wide">
            <FadeIn>
              <h2 className="font-display text-2xl font-bold mb-8">Published reviews</h2>
            </FadeIn>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedReviews.map((review, index) => (
                <FadeIn key={review.id} delay={index * 0.05}>
                  <ReviewCard review={review} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {publishedReviews.length === 0 && (
        <section className="section-padding bg-muted/30 border-t border-border/60">
          <div className="container-wide">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center rounded-xl border border-dashed border-border bg-background p-10">
                <p className="text-muted-foreground leading-relaxed">
                  Published client reviews will appear here. Explore our case studies for detailed
                  project outcomes in the meantime.
                </p>
                <Link
                  href="/case-studies"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Explore case studies <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      )}
    </>
  );
}
