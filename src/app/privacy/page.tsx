import { Container, Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/constants";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
  path: "/privacy",
});

const updated = "June 23, 2026";

export default function PrivacyPage() {
  return (
    <Section>
      <Container size="narrow">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-clinic-600">
            Legal
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-ink">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-ink-muted">Last updated: {updated}</p>
        </Reveal>

        <div className="prose-custom mt-10 space-y-8">
          <Block title="Introduction">
            <p>
              At {site.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;), accessible from {site.url}, we take your privacy
              seriously. This policy explains what information we collect, how we
              use it, and the choices you have. We comply with applicable
              Pakistani data-protection regulations and treat any patient health
              information with the strictest confidentiality.
            </p>
          </Block>

          <Block title="Information We Collect">
            <p>When you use our website or contact us, we may collect:</p>
            <ul>
              <li>
                <strong>Contact details</strong> you provide via our forms —
                name, phone number, email and any message you send.
              </li>
              <li>
                <strong>Service preferences</strong> — the treatment you&apos;re
                interested in and your preferred appointment time.
              </li>
              <li>
                <strong>Usage data</strong> — anonymous analytics such as pages
                visited, used to improve our website.
              </li>
            </ul>
          </Block>

          <Block title="How We Use Your Information">
            <ul>
              <li>To respond to your enquiries and book appointments.</li>
              <li>To provide and improve our dental and aesthetic services.</li>
              <li>To send relevant updates, where you have consented.</li>
              <li>To comply with legal and regulatory obligations.</li>
            </ul>
          </Block>

          <Block title="How We Share Information">
            <p>
              We do not sell your personal information. We use trusted
              third-party services to operate the website:
            </p>
            <ul>
              <li>
                <strong>Web3Forms</strong> — processes our contact-form
                submissions to deliver them to us by email.
              </li>
              <li>
                <strong>Google Maps</strong> — displays our location on the
                contact page.
              </li>
              <li>
                <strong>WhatsApp</strong> — when you message us via a wa.me link.
              </li>
            </ul>
            <p>
              Each provider processes data under their own privacy policies. We
              share information only as necessary to deliver these services.
            </p>
          </Block>

          <Block title="Cookies & Analytics">
            <p>
              We use minimal, privacy-respecting analytics to understand how the
              site is used. You can control cookies through your browser
              settings. We do not use advertising cookies.
            </p>
          </Block>

          <Block title="Patient Health Information">
            <p>
              Any clinical or health information shared during your care is
              treated as strictly confidential, handled only by authorised
              clinical staff, and never published or shared without your explicit
              written consent.
            </p>
          </Block>

          <Block title="Data Retention">
            <p>
              We retain enquiry information only for as long as needed to respond
              and provide care. You may request deletion of your data at any
              time.
            </p>
          </Block>

          <Block title="Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you.</li>
              <li>Request correction or deletion of your data.</li>
              <li>Opt out of any marketing communications.</li>
            </ul>
          </Block>

          <Block title="Contact Us">
            <p>
              For any privacy questions or requests, contact us at{" "}
              <a href={`mailto:${site.email}`} className="text-clinic-700 underline">
                {site.email}
              </a>{" "}
              or {site.address.full}.
            </p>
          </Block>
        </div>
      </Container>
    </Section>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-ink-soft [&_a]:font-medium [&_li]:mt-1.5 [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}
