import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { PhoneContactLink } from "@/components/shared/phone-contact-link";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Acubent's privacy policy — how we collect, use, and protect your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const lastUpdated = "July 11, 2025";

  return (
    <>
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        description={`Last updated: ${lastUpdated}`}
      />

      <section className="section-padding">
        <div className="container-narrow prose-custom space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Introduction</h2>
            <p>
              {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy
              and is committed to protecting your personal data. This privacy policy explains how we collect,
              use, disclose, and safeguard your information when you visit our website or contact us.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Information We Collect</h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Contact information (name, email address, phone number, company name)</li>
              <li>Communication content (messages sent through our contact form)</li>
              <li>Technical data (IP address, browser type, device information, pages visited)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>To respond to your inquiries and provide requested services</li>
              <li>To improve our website and user experience</li>
              <li>To send relevant communications about our services (with your consent)</li>
              <li>To comply with legal obligations</li>
              <li>To protect against fraudulent or unauthorized activity</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal
              data against unauthorized access, alteration, disclosure, or destruction. However, no
              method of transmission over the Internet is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Your Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct, delete, or restrict
              the processing of your personal data. To exercise these rights, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Contact Us</h2>
            <p>
              For questions about this privacy policy, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>{" "}
              or on WhatsApp:
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {siteConfig.phones.map((phone) => (
                <PhoneContactLink key={phone.raw} phone={phone} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
