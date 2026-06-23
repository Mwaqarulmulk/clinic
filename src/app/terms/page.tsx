import { Container, Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/constants";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: `The terms governing your use of the ${site.name} website.`,
  path: "/terms",
});

const updated = "June 23, 2026";

export default function TermsPage() {
  return (
    <Section>
      <Container size="narrow">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-clinic-600">
            Legal
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-ink">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-ink-muted">Last updated: {updated}</p>
        </Reveal>

        <div className="mt-10 space-y-8">
          <Block title="Acceptance of Terms">
            <p>
              By accessing or using {site.url} (the &ldquo;Site&rdquo;), operated
              by {site.legalName}, you agree to be bound by these Terms of
              Service. If you do not agree, please do not use the Site.
            </p>
          </Block>

          <Block title="Use of the Site">
            <p>
              This Site provides information about our dental and aesthetic
              services and allows you to contact us. You agree to use it lawfully
              and not to misuse, disrupt or attempt to gain unauthorised access
              to any part of it.
            </p>
          </Block>

          <Block title="No Medical Advice">
            <p>
              All content on this Site is for general informational purposes only
              and is <strong>not medical advice</strong>. It does not replace a
              professional consultation, diagnosis or treatment. Always consult a
              qualified clinician before making decisions about your dental or
              aesthetic care. Never disregard professional advice because of
              something you read here.
            </p>
          </Block>

          <Block title="Appointments">
            <p>
              Our contact form, WhatsApp links and phone number help you reach
              us. Appointments are confirmed only by our team directly. Treatment
              plans, suitability and exact pricing are determined after an
              in-person consultation.
            </p>
          </Block>

          <Block title="Pricing">
            <p>
              Prices shown on the Site are indicative starting prices and may
              change without notice. Your final quote will be confirmed in person
              before any treatment begins. We are transparent about all costs.
            </p>
          </Block>

          <Block title="Intellectual Property">
            <p>
              All content on this Site — including text, graphics, logos and
              design — is the property of {site.legalName} and protected by
              applicable laws. You may not reproduce or distribute it without our
              written permission.
            </p>
          </Block>

          <Block title="Third-Party Links & Services">
            <p>
              The Site links to and uses third-party services such as WhatsApp,
              Google Maps and Web3Forms. We are not responsible for the content,
              policies or practices of these third parties.
            </p>
          </Block>

          <Block title="Limitation of Liability">
            <p>
              To the fullest extent permitted by law, {site.legalName} shall not
              be liable for any indirect, incidental or consequential damages
              arising from your use of the Site. The Site is provided on an
              &ldquo;as is&rdquo; basis.
            </p>
          </Block>

          <Block title="Governing Law">
            <p>
              These Terms are governed by the laws of the Islamic Republic of
              Pakistan. Any disputes shall be subject to the exclusive
              jurisdiction of the courts in {site.address.city},{" "}
              {site.address.region}.
            </p>
          </Block>

          <Block title="Changes to These Terms">
            <p>
              We may update these Terms from time to time. Continued use of the
              Site after changes constitutes acceptance of the updated Terms.
            </p>
          </Block>

          <Block title="Contact">
            <p>
              Questions about these Terms? Contact us at{" "}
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
      <div className="mt-3 space-y-3 text-base leading-relaxed text-ink-soft [&_a]:font-medium [&_strong]:text-ink">
        {children}
      </div>
    </section>
  );
}
