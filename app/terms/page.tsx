import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_EMAIL_NOTE, CONTACT_FORM_PATH, LEGAL_NAME } from "@/lib/contact";
import { TRUST } from "@/lib/trust-config";

export const metadata: Metadata = {
  title: "Terms of Service — CYTRON",
  alternates: { canonical: "/terms" },
  description:
    "Terms of Service for CYTRON website security services in Australia: permission and scope, Monthly Website Care, fees, limits and governing law (Queensland).",
};

/* Monthly Website Care rules approved by the owner (31 Dec 2026): month-to-month, Website Security Check first,
 * cancel any time by email, billing stops at the end of the paid month. Not a 24/7 or incident response service. */

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function TermsOfServicePage() {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#1a1a1a",
        minHeight: "100vh",
        padding: "48px 24px 96px",
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Back link */}
        <Link
          href="/"
          style={{
            display: "inline-block",
            marginBottom: 40,
            color: "#6b7280",
            textDecoration: "none",
            fontSize: 14,
          }}
        >
          &larr; Back to Home
        </Link>

        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            marginBottom: 8,
            lineHeight: 1.2,
          }}
        >
          Terms of Service
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 48 }}>
          Last updated: 31 December 2026
        </p>

        <Section title="1. Introduction">
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your use of the
            CYTRON website at{" "}
            <a href="https://cytron.com.au" style={linkStyle}>
              cytron.com.au
            </a>{" "}
            and the services described on it (&quot;Service&quot;), provided by{" "}
            {LEGAL_NAME} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), of
            Gold Coast, Queensland, Australia.
          </p>
          <p>
            By using the website or asking us for a service, you agree to these
            Terms. If you do not agree, do not use the Service.
          </p>
        </Section>

        <Section title="2. Who can use the Service">
          <p>
            You must be at least 18 years of age and able to enter a binding
            contract. If you use the Service for a business, you confirm that
            you have authority to bind that business to these Terms.
          </p>
        </Section>

        <Section title="3. The services">
          <p>We provide website security services for Australian businesses:</p>
          <ul style={listStyle}>
            <li>
              <strong>Website Security Check:</strong> a passive check of what
              your website and domain show the public. No login, no attack,
              nothing changed on your site.
            </li>
            <li>
              <strong>Email Protection:</strong> a check of your SPF, DKIM and
              DMARC records, the changes to make, and a retest after the fix.
            </li>
            <li>
              <strong>Fix + Retest:</strong> help for you or your developer to
              fix what we found, then a retest of each fix.
            </li>
            <li>
              <strong>Monthly Website Care:</strong> a monthly passive check, as
              section 6 describes.
            </li>
            <li>
              <strong>Penetration Test:</strong> by enquiry, only with your
              written authorisation and a scope agreed in writing.
            </li>
          </ul>
          <p>
            The details, price and timing of each job are confirmed with you in
            writing before it starts. Times we give are estimates. We may
            change, pause or withdraw a service. A change to work already agreed
            with you takes effect only as these Terms and that agreement allow.
          </p>
        </Section>

        <Section title="4. Permission and scope">
          <ul style={listStyle}>
            <li>
              We start work only after you give written permission and we agree
              the scope.
            </li>
            <li>
              You confirm that you own or control the website, domain and
              systems you ask us to look at, or that you have the owner&apos;s
              written permission.
            </li>
            <li>
              We look only at what the agreed scope covers. If we need to go
              further, we ask first.
            </li>
            <li>
              The Website Security Check and Monthly Website Care never ask for
              your password and never change your site.
            </li>
          </ul>
        </Section>

        <Section title="5. What a check can and cannot tell you">
          <p>
            A security check or test covers only what we agreed to look at, at
            the time we looked. It does not prove that a website or system is
            secure, and new risks can appear later. Where we could not check
            something, the report marks it as unknown, not safe.
          </p>
          <p>
            We do not guarantee that a website cannot be attacked, and we do
            not guarantee compliance with any law or standard. Reports are not
            legal, financial or other professional advice.
          </p>
        </Section>

        <Section title="6. Monthly Website Care">
          <p>
            <strong>Price:</strong> $149 per month, AUD, ex GST, confirmed in
            writing before you start.
          </p>
          <p>
            <strong>Before you start:</strong> you need a completed Website
            Security Check, so we have a starting point to compare against.
          </p>
          <p>
            <strong>Included each month:</strong>
          </p>
          <ul style={listStyle}>
            <li>
              A passive check of your website and email records: email
              protection (SPF, DKIM, DMARC), exposed files, browser protections
              and software on show
            </li>
            <li>A short update in plain English</li>
            <li>A priority list when something changes</li>
          </ul>
          <p>
            <strong>Not included:</strong> fixing issues or other development
            work (quoted separately, for example as Fix + Retest), penetration
            testing, unlimited support, 24/7 monitoring, and incident or
            emergency response.
          </p>
          <p>
            <strong>Replies:</strong> we reply on business days. Monthly
            Website Care is not an emergency service.
          </p>
          <p>
            <strong>Term and cancelling:</strong> month to month, with no
            minimum term. You can cancel at any time by email. Billing stops at
            the end of the month you have already paid for.
          </p>
        </Section>

        <Section title="7. Fees">
          <p>
            Paid work starts only when we agree it with you in writing. Prices
            are in Australian dollars (AUD) and are ex GST where applicable.
            Where GST applies, GST is added on top of the agreed price.
          </p>
          <p>
            Starting prices are on the{" "}
            <Link href="/pricing" style={linkStyle}>
              Pricing
            </Link>{" "}
            page. The final price depends on the work, for example the number of
            websites or domains, an online store or customer logins, urgency,
            or extra scope, and is confirmed in writing before we start. If the
            Pricing page is updated, the updated page applies to a new enquiry.
          </p>
        </Section>

        <Section title="8. Accounts">
          <p>
            If we give you sign-in details for a client area, keep them
            confidential. You are responsible for activity under those details.
            Tell us straight away if you believe someone else has used them.
          </p>
        </Section>

        <Section title="9. Acceptable use">
          <p>You agree not to:</p>
          <ul style={listStyle}>
            <li>Use the Service to break the law</li>
            <li>
              Ask us to check a website or system you do not own or control,
              without the owner&apos;s written permission
            </li>
            <li>
              Try to access any part of the Service, or another client&apos;s
              work, without permission
            </li>
            <li>Interfere with the Service or send malicious code</li>
            <li>
              Use automated scraping of the website without our written consent
            </li>
            <li>
              Resell or sublicense the Service without our written consent
            </li>
          </ul>
          <p>
            We may suspend the Service where we reasonably believe these rules
            have been broken.
          </p>
        </Section>

        <Section title="10. Your information and reports">
          <p>
            Your data stays yours. We keep findings and reports confidential and
            use them only to provide the Service to you, as our{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>{" "}
            describes. You may share your report with your own developer or
            advisers.
          </p>
        </Section>

        <Section title="11. Intellectual property">
          <p>
            The website, our software, our designs, the CYTRON name and our
            documentation remain our property. These Terms do not transfer our
            intellectual property to you. You may not copy, modify, sell or
            lease the Service or its underlying technology except as these
            Terms allow, or with our prior written consent.
          </p>
        </Section>

        <Section title="12. Availability">
          <p>
            We work to keep the website and the Service available. We do not
            guarantee that they will be uninterrupted or error-free. We are not
            liable for downtime or loss caused by something outside our
            reasonable control, including a failure of a third-party service.
          </p>
        </Section>

        <Section title="13. Limitation of liability">
          <p>
            To the maximum extent permitted by law, we are not liable for
            indirect, incidental, special, consequential or punitive loss,
            including loss of profit, revenue, data or business opportunity,
            arising out of the Service.
          </p>
          <p>
            Our total aggregate liability for claims under these Terms is
            limited to the amount you paid us for the Service in the twelve
            (12) months before the event giving rise to the claim.
          </p>
          <p>
            Nothing in these Terms excludes or limits liability that the
            Australian Consumer Law does not allow us to exclude or limit.
          </p>
        </Section>

        <Section title="14. Indemnity">
          <p>
            You agree to indemnify us against claims, damages, losses,
            liabilities and expenses (including reasonable legal fees) arising
            out of your breach of these Terms, including asking us to check a
            website or system you were not authorised to have checked.
          </p>
        </Section>

        <Section title="15. Ending the Service">
          <p>
            You may end an engagement by email. Monthly Website Care ends as
            section 6 describes. We may suspend or stop the Service if fees
            that we have agreed and invoiced are unpaid, if these Terms are
            broken, or if we reasonably believe the use is unlawful or harmful.
          </p>
        </Section>

        <Section title="16. Connected social accounts (TikTok and Meta)">
          <p>
            This section applies only to businesses that use our older social
            publishing service. We publish a post only after the business
            approves it, and only to the business&apos;s own connected TikTok,
            Facebook or Instagram account. The business is responsible for the
            content it approves and confirms it has the rights to publish it
            and that it follows the platform&apos;s rules and Australian law.
          </p>
          <p>
            We do not guarantee reach, views or any other result on those
            platforms. TikTok and Meta are separate from us, and we are not
            responsible for a platform removing a post, limiting its reach or
            restricting an account. You can disconnect an account at any time.
            How we handle connected-account data is described in section 12 of
            the{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>
            .
          </p>
        </Section>

        <Section title="17. Changes to these Terms">
          <p>
            We may update these Terms. We will give at least fourteen (14)
            days&apos; notice of a material change by email or by a notice on
            the website. The &quot;Last updated&quot; date at the top of this
            page is the date of the latest revision. Using the Service after
            the effective date means you accept the updated Terms.
          </p>
        </Section>

        <Section title="18. Governing law">
          <p>
            These Terms are governed by the laws of Queensland, Australia. The
            courts of Queensland have exclusive jurisdiction. Before starting
            proceedings, the parties will try to resolve the dispute by
            good-faith discussion for at least thirty (30) days.
          </p>
        </Section>

        <Section title="19. Severability">
          <p>
            If a court finds any part of these Terms invalid or unenforceable,
            the rest continues in force.
          </p>
        </Section>

        <Section title="20. Entire agreement">
          <p>
            These Terms and the{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>{" "}
            are the entire agreement between you and us about the Service. A
            written agreement for a particular engagement applies to that
            engagement. If it conflicts with these Terms, the written agreement
            applies to that conflict.
          </p>
        </Section>

        <Section title="21. Contact">
          <ul style={{ ...listStyle, listStyleType: "none", paddingLeft: 0 }}>
            <li>
              <strong>{LEGAL_NAME}</strong>, Gold Coast, Queensland, Australia
            </li>
            <li>
              Email: <Email /> ({CONTACT_EMAIL_NOTE})
            </li>
            {TRUST.phone && (
              <li>
                Phone:{" "}
                <a href={`tel:${TRUST.phoneHref || TRUST.phone}`} style={linkStyle}>
                  {TRUST.phone}
                </a>
              </li>
            )}
            <li>
              Contact form:{" "}
              <Link href={CONTACT_FORM_PATH} style={linkStyle}>
                cytron.com.au/contact
              </Link>
            </li>
          </ul>
        </Section>
      </div>
    </div>
  );
}

/* ─── Shared helpers ──────────────────────────────────────────────────────── */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 600,
          marginBottom: 12,
          lineHeight: 1.3,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          fontSize: 15,
          lineHeight: 1.75,
          color: "#374151",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {children}
      </div>
    </section>
  );
}

const linkStyle: React.CSSProperties = {
  color: "#2563eb",
  textDecoration: "underline",
};

const listStyle: React.CSSProperties = {
  paddingLeft: 24,
  display: "flex",
  flexDirection: "column",
  gap: 6,
};
