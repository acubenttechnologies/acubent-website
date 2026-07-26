import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";
import { PhoneContactLink } from "@/components/shared/phone-contact-link";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

export const metadata = createMetadata({
  title: "Contact",
  description:
    `Contact Acubent for software engineering, AI solutions, and enterprise application development. Email ${siteConfig.email} or call ${siteConfig.phones.map((p) => p.display).join(" / ")}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's discuss your engineering challenges"
        description="Tell us about your project. We'll respond with an honest assessment — no sales pressure, no generic proposals."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <FadeIn>
                <ContactForm />
              </FadeIn>
            </div>

            <div className="lg:col-span-2 space-y-8">
              <FadeIn delay={0.1}>
                <div>
                  <h2 className="font-display text-xl font-bold mb-6">Get in touch</h2>
                  <div className="space-y-5">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Email</p>
                        <p className="text-muted-foreground text-sm">{siteConfig.email}</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Phone</p>
                        <div className="space-y-2">
                          {siteConfig.phones.map((phone) => (
                            <PhoneContactLink
                              key={phone.raw}
                              phone={phone}
                              className="text-muted-foreground text-sm"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Location</p>
                        <p className="text-muted-foreground text-sm">India (Serving globally)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div>
                  <h3 className="font-display font-semibold mb-4">Connect</h3>
                  <div className="flex gap-3">
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="rounded-xl border border-border/60 bg-muted/30 p-6">
                  <h3 className="font-display font-semibold mb-2">Response time</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We typically respond within one business day. For urgent inquiries,
                    message us on WhatsApp:
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {siteConfig.phones.map((phone) => (
                      <PhoneContactLink key={phone.raw} phone={phone} className="text-sm" />
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
