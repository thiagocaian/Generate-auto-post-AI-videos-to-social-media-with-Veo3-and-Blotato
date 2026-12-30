import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — CYTRON",
  alternates: { canonical: "/terms" },
  description:
    "Terms of Service for CYTRON. Cybersecurity services for Australian businesses, and a marketing service that publishes a business's approved videos to its own TikTok, Instagram and Facebook accounts. Governing law: Queensland.",
};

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
          Last updated: 30 December 2026
        </p>

        <Section title="1. Introduction">
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your use of the
            CYTRON website at{" "}
            <a href="https://cytron.com.au" style={linkStyle}>
              cytron.com.au
            </a>{" "}
            and the services described on that website (&quot;Service&quot;),
            provided by Cytron Pty Ltd (ABN pending) (&quot;Company&quot;,
            &quot;we&quot;, &quot;us&quot;, &quot;our&quot;), of Gold Coast,
            Queensland, Australia.
          </p>
          <p>
            By using the website, asking us for a security service, connecting
            a social account, or approving a post, you agree to these Terms. If
            you do not agree, do not use the Service.
          </p>
        </Section>

        <Section title="2. Who can use the Service">
          <p>
            You must be at least 18 years of age and able to enter a binding
            contract. If you use the Service for a business, you confirm that
            you have authority to bind that business to these Terms, including
            authority to connect its social accounts and to approve content
            published in its name.
          </p>
        </Section>

        <Section title="3. The services">
          <p>
            Cytron provides cybersecurity services for Australian businesses.
            We are based on the Gold Coast, Queensland. The work is agreed with
            you. It can include a passive website security check, email
            protection, help fixing what we find and a retest, a penetration
            test only with your written authorisation and an agreed scope, and
            a marketing service that publishes a business&apos;s own videos to
            that business&apos;s own social accounts.
          </p>
          <p>For the marketing service:</p>
          <ul style={listStyle}>
            <li>
              The accounts are the business&apos;s own accounts on TikTok,
              Instagram and Facebook.
            </li>
            <li>
              We publish a post only after the business approves that post.
            </li>
            <li>
              We publish only to the accounts the business has connected. We
              do not post to any other account.
            </li>
          </ul>
          <p>
            We may change, pause or withdraw a feature of the Service. A change
            to work already agreed with you takes effect only as these Terms
            and that agreement allow.
          </p>
        </Section>

        <Section title="4. Content you approve">
          <p>
            You are responsible for every video, caption and other item you
            approve for publication. Before you
            approve it, you confirm that:
          </p>
          <ul style={listStyle}>
            <li>
              You have the rights you need in the video, audio, images, names,
              trade marks and any other material it contains, including the
              right to publish it on the accounts you have connected.
            </li>
            <li>
              The content complies with the rules of TikTok, Instagram and
              Facebook, and with Australian law.
            </li>
            <li>
              The content is not misleading, defamatory, infringing, or
              otherwise unlawful, and it does not impersonate another person or
              business.
            </li>
          </ul>
          <p>
            Approval is your instruction to publish that post to the connected
            accounts. You review the content before you approve it. We are not
            responsible for a post you have approved.
          </p>
        </Section>

        <Section title="5. No guarantee of reach or views">
          <p>
            We do not guarantee reach, views, followers, engagement, sales, or
            any other result on TikTok, Instagram, Facebook, or any other
            platform. How a platform distributes a post, and whether people
            watch it, is outside our control. Platform rules, account standing
            and audience behaviour can change without notice.
          </p>
          <p>
            A security check or test covers only what we agreed to look at, at
            the time we looked. It does not prove that a website or system is
            secure, and new risks can appear later. Output from the Service is
            not legal, financial, tax or other professional advice. We do not
            guarantee that a report will be complete, or fit for a purpose you
            have not agreed with us.
          </p>
        </Section>

        <Section title="6. Accounts and connected social accounts">
          <p>
            If we give you sign-in details for the platform, you must keep them
            confidential. You are responsible for activity under those details.
            Tell us straight away at{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>{" "}
            if you believe someone else has used them.
          </p>
          <p>
            You can disconnect a TikTok, Instagram or Facebook account, or
            revoke our access, in the platform settings or by emailing{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>
            . You can also remove Cytron&apos;s access in the settings of that
            TikTok, Facebook or Instagram account. What we receive from those
            platforms, and how we delete it, is described in our{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>
            .
          </p>
        </Section>

        <Section title="7. Fees">
          <p>
            Paid work starts only when we agree it with you. Prices are in
            Australian dollars (AUD) and are ex GST where applicable. Where GST
            applies, GST is added on top of the agreed price.
          </p>
          <p>
            Published prices for security services are on the{" "}
            <Link href="/pricing" style={linkStyle}>
              Pricing
            </Link>{" "}
            page. The marketing service is charged as agreed with you. If the
            Pricing page is updated, the updated page applies to a new enquiry.
          </p>
          <p>
            Your videos, your data and your social accounts stay yours. To stop
            a paid engagement, email{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>
            .
          </p>
        </Section>

        <Section title="8. Acceptable use">
          <p>You agree not to:</p>
          <ul style={listStyle}>
            <li>Use the Service to break the law or a platform&apos;s rules</li>
            <li>
              Approve or supply content you do not have the right to publish
            </li>
            <li>
              Connect a social account you are not authorised to use for that
              business
            </li>
            <li>
              Try to access any part of the Service, or another client&apos;s
              work, without permission
            </li>
            <li>Interfere with the Service</li>
            <li>Upload or send malicious code</li>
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

        <Section title="9. Your content">
          <p>
            You keep ownership of the videos, captions and other business
            information you provide, and of the social accounts you hold. You
            give us a limited, non-exclusive licence to host, process and
            publish that material only so we can provide the Service to you,
            including publishing a post you have approved to the accounts you
            have connected.
          </p>
          <p>
            We do not sell your content or your information. We do not use it
            for a purpose unrelated to the Service, except where the law
            requires it or the{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>{" "}
            says otherwise.
          </p>
        </Section>

        <Section title="10. Intellectual property">
          <p>
            The website, our software, our designs, the CYTRON name and our
            documentation remain the property of Cytron Pty Ltd. These Terms
            give you a limited right to use the Service during an engagement.
            They do not transfer our intellectual property to you.
          </p>
          <p>
            You may not copy, modify, sell or lease the Service or its
            underlying technology except as these Terms allow, or with our
            prior written consent.
          </p>
        </Section>

        <Section title="11. TikTok and Meta">
          <p>
            TikTok, and Meta&apos;s Facebook and Instagram services, are
            separate from Cytron. Publishing to a connected account is also
            subject to that platform&apos;s terms. We are not responsible for a
            platform removing a post, limiting its distribution, changing its
            rules, or restricting or closing an account.
          </p>
          <p>
            We are not responsible for a third-party service being unavailable,
            or for how that provider handles information under your own
            agreement with them.
          </p>
        </Section>

        <Section title="12. Availability">
          <p>
            We work to keep the Service available. We do not guarantee that it
            will be uninterrupted or error-free. We may need to maintain or
            change it. We are not liable for downtime or loss caused by
            something outside our reasonable control, including a failure of a
            social platform or of a tool you asked us to connect.
          </p>
        </Section>

        <Section title="13. Limitation of liability">
          <p>
            To the maximum extent permitted by law, Cytron Pty Ltd and its
            directors, officers and employees are not liable for indirect,
            incidental, special, consequential or punitive loss, including loss
            of profit, revenue, data, reach, views or business opportunity,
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
            You agree to indemnify Cytron Pty Ltd and its officers, directors
            and employees against claims, damages, losses, liabilities and
            expenses (including reasonable legal fees) arising out of content
            you approve or supply, your use of the Service, your breach of
            these Terms, or your infringement of any third-party or platform
            right.
          </p>
        </Section>

        <Section title="15. Ending the Service">
          <p>
            You may end an engagement by emailing{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>
            . We may suspend or stop the Service if fees that we have agreed
            and invoiced are unpaid, if these Terms are broken, or if we
            reasonably believe the use is unlawful or harmful.
          </p>
          <p>
            When an engagement ends, or when you disconnect an account, we
            delete the connected-account information described in the Privacy
            Policy within thirty (30) days, unless the law requires us to keep
            a particular record.
          </p>
        </Section>

        <Section title="16. Changes to these Terms">
          <p>
            We may update these Terms. We will give at least fourteen (14)
            days&apos; notice of a material change by email or by a notice on
            the website. The &quot;Last updated&quot; date at the top of this
            page is the date of the latest revision. Using the Service after
            the effective date means you accept the updated Terms.
          </p>
        </Section>

        <Section title="17. Governing law">
          <p>
            These Terms are governed by the laws of Queensland, Australia. The
            courts of Queensland have exclusive jurisdiction.
          </p>
          <p>
            Before starting proceedings, the parties will try to resolve the
            dispute by good-faith discussion for at least thirty (30) days.
          </p>
        </Section>

        <Section title="18. Severability">
          <p>
            If a court finds any part of these Terms invalid or unenforceable,
            the rest continues in force.
          </p>
        </Section>

        <Section title="19. Entire agreement">
          <p>
            These Terms and the{" "}
            <Link href="/privacy" style={linkStyle}>
              Privacy Policy
            </Link>{" "}
            are the entire agreement between you and Cytron Pty Ltd about the
            Service, and they replace earlier discussions about that Service. A
            written agreement for a particular engagement applies to that
            engagement. If it conflicts with these Terms, the written agreement
            applies to that conflict.
          </p>
        </Section>

        <Section title="20. Contact">
          <p>Questions about these Terms can be sent to:</p>
          <ul style={{ ...listStyle, listStyleType: "none", paddingLeft: 0 }}>
            <li>
              <strong>Cytron Pty Ltd (ABN pending)</strong>
            </li>
            <li>Gold Coast, Queensland, Australia</li>
            <li>
              Email:{" "}
              <a href="mailto:hello@cytronai.com" style={linkStyle}>
                hello@cytronai.com
              </a>
            </li>
            <li>
              Website:{" "}
              <a href="https://cytron.com.au" style={linkStyle}>
                cytron.com.au
              </a>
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
