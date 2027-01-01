import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_EMAIL_NOTE, CONTACT_FORM_PATH, LEGAL_NAME } from "@/lib/contact";
import { TRUST } from "@/lib/trust-config";

export const metadata: Metadata = {
  title: "Privacy Policy — CYTRON",
  alternates: { canonical: "/privacy" },
  description:
    "Privacy Policy for CYTRON: how Cytron handles personal information for its website security services in Australia, including the contact form, the services we use and your rights.",
};

/*
 * Keep this page true to the code: the contact form (app/api/lead-audit) stores the request in Supabase, sends
 * name, business, website and request text (not email or phone) to Google Gemini for an internal draft, and
 * alerts the team on Telegram (lib/gemini-lead.ts, lib/telegram-notify.ts). TikTok and Meta details stay in
 * section 12 while clients of the older social publishing service still have connected accounts.
 */

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 48 }}>
          Last updated: 31 December 2026
        </p>

        <Section title="1. Introduction">
          <p>
            {LEGAL_NAME} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), of
            Gold Coast, Queensland, Australia, runs the website at{" "}
            <a href="https://cytron.com.au" style={linkStyle}>
              cytron.com.au
            </a>{" "}
            and provides website security services for Australian small
            businesses: the Website Security Check, Email Protection, Fix +
            Retest, Monthly Website Care and, by enquiry, the Penetration Test
            (together, the &quot;Service&quot;).
          </p>
          <p>
            This Privacy Policy explains what personal information we collect,
            why, who we share it with, and your rights. We handle personal
            information under the Privacy Act 1988 (Cth) and the Australian
            Privacy Principles (APPs). We do not sell personal information.
          </p>
        </Section>

        <Section title="2. Information we collect">
          <h3 style={subheadingStyle}>2.1 Information you give us</h3>
          <ul style={listStyle}>
            <li>Your name, email address and phone number</li>
            <li>Your business name and website address</li>
            <li>What you ask us to look at, and the work you agree with us</li>
            <li>Messages you send us</li>
          </ul>

          <h3 style={subheadingStyle}>2.2 Information from the work</h3>
          <p>
            For a Website Security Check or Monthly Website Care, we look only
            at what your website and domain show the public: public pages,
            security settings and domain records. We do not ask for a password
            and we do not log in. For a Penetration Test, we access only what
            the written scope you approve allows. We keep the findings and the
            report we prepare for you.
          </p>

          <h3 style={subheadingStyle}>2.3 Information collected automatically</h3>
          <ul style={listStyle}>
            <li>Browser type and device type</li>
            <li>Pages viewed and the time of the visit</li>
            <li>
              A session cookie if you sign in, so the sign-in can be recognised
            </li>
          </ul>
          <p>
            We measure visits and page speed with Vercel Web Analytics and
            Vercel Speed Insights. They record pages viewed, the referring
            page, browser, device type, country and loading times. They do not
            set cookies, and we do not use them to identify you.
          </p>
        </Section>

        <Section title="3. How we use personal information">
          <ul style={listStyle}>
            <li>To reply to you and give you a price</li>
            <li>To do the work you have agreed to, and send you the report</li>
            <li>To send invoices and keep business records</li>
            <li>To protect the website and the Service against misuse</li>
            <li>To meet legal and tax obligations</li>
          </ul>
          <p>
            We do not use your information for advertising, and we do not pass
            it to another business so that they can market to you.
          </p>
        </Section>

        <Section title="4. The contact form, AI and alerts">
          <p>When you send the contact form and agree to it:</p>
          <ul style={listStyle}>
            <li>
              We store your request in our database (Supabase, hosted in
              Australia).
            </li>
            <li>
              We send your name, business name, website and what you asked us
              to look at to <strong>Google Gemini</strong>, so it can draft an
              internal assessment for our team. We do not send your email
              address or phone number. A person reads every request and makes
              every decision.
            </li>
            <li>
              We send a short alert to our team on <strong>Telegram</strong>:
              your name, business name, a short summary and a link to our admin
              page.
            </li>
            <li>We do not email you automatically about the request.</li>
          </ul>
          <p>
            Google and Telegram may process this information outside
            Australia, under their own terms (see section 9).
          </p>
        </Section>

        <Section title="5. Cookies">
          <p>
            We use a cookie that is necessary to keep a signed-in session. We
            measure how the website is used without cookies (section 2.3). You
            can control cookies in your browser. Blocking a session cookie can
            stop a signed-in area from working.
          </p>
        </Section>

        <Section title="6. Storage and security">
          <p>
            Information we store ourselves, including contact form requests,
            client accounts and reports, is kept in our database, encrypted and
            hosted in Australia. We encrypt it in transit and at rest, and only
            the people who need it to provide the Service can access it.
          </p>
          <p>
            No method of electronic storage or transmission is completely
            secure. We cannot guarantee absolute security.
          </p>
        </Section>

        <Section title="7. Retention and deletion">
          <p>
            We keep personal information for as long as we need it to provide
            the Service and for as long as Australian law requires, including
            billing records for the period tax law requires. You may ask us to
            delete personal information we are not required to keep. We
            complete a deletion request within thirty (30) days.
          </p>
        </Section>

        <Section title="8. Your rights">
          <p>
            Under the Privacy Act 1988 (Cth) and the Australian Privacy
            Principles, you may ask us to:
          </p>
          <ul style={listStyle}>
            <li>
              <strong>Access:</strong> Provide a copy of the personal
              information we hold about you
            </li>
            <li>
              <strong>Correction:</strong> Correct information that is
              inaccurate or incomplete
            </li>
            <li>
              <strong>Deletion:</strong> Delete personal information, where the
              law allows us to, within thirty (30) days of your request
            </li>
            <li>
              <strong>Complaint:</strong> Raise a concern about how we have
              handled your information
            </li>
          </ul>
          <p>
            To make a request, use one of the contact options in section 15. We
            will respond within thirty (30) days.
          </p>
        </Section>

        <Section title="9. Disclosure">
          <p>We do not sell personal information. We disclose it only:</p>
          <ul style={listStyle}>
            <li>
              To providers who run the Service for us, under a duty to keep it
              confidential:
              <ul style={listStyle}>
                <li>
                  <strong>Vercel</strong> hosts the website and runs Vercel Web
                  Analytics and Speed Insights. It processes every request to
                  the website, including what you send in a form
                </li>
                <li>
                  <strong>Supabase</strong> is our database. It stores contact
                  form requests, client accounts and reports, encrypted and
                  hosted in Australia
                </li>
                <li>
                  <strong>Resend</strong> sends our email, including internal
                  notices to our team about a request made through the website.
                  It receives the recipient address and the content of the
                  email
                </li>
                <li>
                  <strong>Google (Gemini)</strong> and{" "}
                  <strong>Telegram</strong>, for contact form requests, as
                  section 4 describes
                </li>
              </ul>
            </li>
            <li>
              To TikTok or Meta, only for the connected accounts described in
              section 12
            </li>
            <li>Where Australian law requires us to</li>
          </ul>
          <p>
            Vercel, Resend, Google and Telegram may process information outside
            Australia, including in the United States. Before we disclose
            personal information to an overseas recipient, we take reasonable
            steps so that the recipient handles it in line with the Australian
            Privacy Principles, as APP 8 requires.
          </p>
        </Section>

        <Section title="10. Children">
          <p>
            The Service is for businesses and is not directed at anyone under
            18. We do not knowingly collect personal information from children.
            If you believe a child has provided personal information, contact
            us (section 15) and we will delete it.
          </p>
        </Section>

        <Section title="11. Australian Privacy Act">
          <p>
            We follow the Privacy Act 1988 (Cth) and the Australian Privacy
            Principles (APPs), including:
          </p>
          <ul style={listStyle}>
            <li>
              <strong>APP 1 (open and transparent management):</strong> This
              Policy describes our practices
            </li>
            <li>
              <strong>APP 3 (collection):</strong> We collect personal
              information that is reasonably necessary for the Service
            </li>
            <li>
              <strong>APP 5 (notification of collection):</strong> This Policy
              and the contact form tell you what we collect and why, at or
              before the time we collect it
            </li>
            <li>
              <strong>APP 6 (use or disclosure):</strong> We use personal
              information for the purpose we collected it for
            </li>
            <li>
              <strong>APP 8 (cross-border disclosure):</strong> We take
              reasonable steps so that overseas recipients handle personal
              information in line with the APPs
            </li>
            <li>
              <strong>APP 11 (security):</strong> We take reasonable steps to
              protect personal information from misuse, interference, loss and
              unauthorised access
            </li>
            <li>
              <strong>APP 12 and 13 (access and correction):</strong> You can
              ask for access to, or correction of, the personal information we
              hold about you
            </li>
          </ul>
        </Section>

        <Section title="12. Connected social accounts (TikTok and Meta)">
          <p>
            This section applies only to businesses that use our older social
            publishing service and have connected their own TikTok, Facebook or
            Instagram account. It does not apply to the website security
            services.
          </p>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Platform</th>
                <th style={thStyle}>What we receive</th>
                <th style={thStyle}>What we use it for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>
                  <strong>TikTok</strong>
                </td>
                <td style={tdStyle}>
                  Basic profile information, such as the display name and
                  avatar, and an access token with permission to publish posts
                </td>
                <td style={tdStyle}>
                  Only to publish content the business has approved to that
                  business&apos;s own TikTok account
                </td>
              </tr>
              <tr>
                <td style={tdStyle}>
                  <strong>Meta (Facebook and Instagram)</strong>
                </td>
                <td style={tdStyle}>
                  Basic profile information, such as the display name and
                  avatar, and an access token with permission to publish posts
                </td>
                <td style={tdStyle}>
                  Only to publish content the business has approved to that
                  business&apos;s own Facebook or Instagram account
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            We publish a post only after the business approves it, and only to
            the accounts it connected. When a post is published, TikTok or Meta
            receives the approved video and caption and handles it under its
            own terms, which may include processing outside Australia. We do
            not use connected-account data for advertising or for any other
            business. Display names, avatars and access tokens are stored
            encrypted and hosted in Australia.
          </p>
          <p>
            You can disconnect an account or revoke our access in the settings
            of the TikTok, Facebook or Instagram account, or by contacting us
            (section 15). After you disconnect, or ask us to delete the data,
            we delete the display name, avatar and access tokens within thirty
            (30) days, unless a law requires us to keep a particular record.
          </p>
        </Section>

        <Section title="13. Changes to this Policy">
          <p>
            We may update this Privacy Policy from time to time. We will give
            notice of a material change by email, or by a notice on the
            website, at least fourteen (14) days before the change takes
            effect. The &quot;Last updated&quot; date at the top of this page
            is the date of the latest revision.
          </p>
        </Section>

        <Section title="14. Complaints">
          <p>
            If you believe we have breached the Australian Privacy Principles,
            contact us (section 15). We will look into the complaint and
            respond within thirty (30) days.
          </p>
          <p>
            If you are not satisfied with the response, you may contact the
            Office of the Australian Information Commissioner (OAIC) at{" "}
            <a
              href="https://www.oaic.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              www.oaic.gov.au
            </a>
            .
          </p>
        </Section>

        <Section title="15. Contact">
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

const subheadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  marginTop: 8,
  marginBottom: 4,
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: 14,
  marginTop: 4,
  marginBottom: 4,
};

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "10px 12px",
  borderBottom: "2px solid #e5e7eb",
  fontWeight: 600,
  color: "#1a1a1a",
};

const tdStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderBottom: "1px solid #f3f4f6",
  verticalAlign: "top",
};
