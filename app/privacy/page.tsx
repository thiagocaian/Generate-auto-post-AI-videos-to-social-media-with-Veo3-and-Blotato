import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — CYTRON",
  alternates: { canonical: "/privacy" },
  description:
    "Privacy Policy for CYTRON. How Cytron handles personal information for its cybersecurity services, and TikTok and Meta account data used only to publish posts a business has approved.",
};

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
          Last updated: 30 December 2026
        </p>

        <Section title="1. Introduction">
          <p>
            Cytron Pty Ltd (ABN pending) (&quot;Company&quot;, &quot;we&quot;,
            &quot;us&quot;, &quot;our&quot;), of Gold Coast, Queensland,
            Australia, operates the website at{" "}
            <a href="https://cytron.com.au" style={linkStyle}>
              cytron.com.au
            </a>{" "}
            and provides cybersecurity services for Australian businesses
            (&quot;Service&quot;). The Service includes a marketing
            service that publishes a business&apos;s own videos to that
            business&apos;s own TikTok, Instagram and Facebook accounts, and
            only after the business approves each post.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, store and
            disclose personal information when you use the website, ask us for
            a security service, or connect a social account.
          </p>
          <p>
            We handle personal information in accordance with the Privacy Act
            1988 (Cth) and the Australian Privacy Principles (APPs). We do not
            sell personal information.
          </p>
        </Section>

        <Section title="2. Information we collect">
          <h3 style={subheadingStyle}>2.1 Information you give us</h3>
          <p>Depending on how you deal with us, we collect:</p>
          <ul style={listStyle}>
            <li>Your name, email address and phone number</li>
            <li>Your business name and the work you ask us to do</li>
            <li>
              Videos, captions and other content you supply or approve for
              publication
            </li>
            <li>
              Messages you send us, including email to{" "}
              <a href="mailto:hello@cytronai.com" style={linkStyle}>
                hello@cytronai.com
              </a>
            </li>
          </ul>

          <h3 style={subheadingStyle}>2.2 TikTok and Meta</h3>
          <p>
            When a business connects its own TikTok account, or its own
            Facebook or Instagram account through Meta, we receive:
          </p>
          <ul style={listStyle}>
            <li>
              Basic profile information, such as the display name and avatar
            </li>
            <li>Access tokens with permission to publish posts to that account</li>
          </ul>
          <p>
            We use that information only to publish content the business has
            approved, to that business&apos;s own account. We do not use a
            connected account to post anything the business has not approved,
            and we do not use it for any other business.
          </p>

          <h3 style={subheadingStyle}>2.3 Information collected automatically</h3>
          <p>When you use the website, we process:</p>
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
          <p>We use personal information to:</p>
          <ul style={listStyle}>
            <li>Provide, operate and support the Service you have asked for</li>
            <li>
              Publish a post to TikTok, Instagram or Facebook only after the
              business approves that post
            </li>
            <li>Show you which accounts are connected</li>
            <li>Reply to you and administer an engagement</li>
            <li>
              Review a request sent through the contact form, with the help of
              Google Gemini and a Telegram alert to our team (see section 9)
            </li>
            <li>Protect the Service against misuse</li>
            <li>Meet legal and tax obligations</li>
          </ul>
          <p>
            We do not sell personal information. We do not use TikTok or Meta
            account data for advertising, and we do not pass it to another
            business so that they can market to you.
          </p>
        </Section>

        <Section title="4. What we receive from TikTok and Meta">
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
            When a post is published, TikTok or Meta receives the video and
            caption the business approved, because that is how the post is
            delivered to the connected account. Those platforms handle that
            content under their own terms.
          </p>
        </Section>

        <Section title="5. Cookies">
          <p>
            We use a cookie that is necessary to keep a signed-in session. We
            may also measure how the website is used, such as which pages are
            viewed, so we can understand whether the site is working. You can
            control cookies in your browser. Blocking a session cookie can stop
            a signed-in area from working.
          </p>
        </Section>

        <Section title="6. Storage and security">
          <p>
            Personal information, including display names, avatars and access
            tokens received from TikTok and Meta, is stored encrypted and
            hosted in Australia. We encrypt it in transit and at rest. Access
            is limited to what is needed to provide the Service.
          </p>
          <p>
            No method of electronic storage or transmission is completely
            secure. We cannot guarantee absolute security.
          </p>
        </Section>

        <Section title="7. Retention, disconnecting, and deletion">
          <p>
            We keep a connected account&apos;s display name, avatar and access
            token only while that account stays connected and we need them to
            publish content the business has approved.
          </p>
          <p>You can disconnect an account, or revoke our access:</p>
          <ul style={listStyle}>
            <li>In the platform settings, or</li>
            <li>
              By emailing{" "}
              <a href="mailto:hello@cytronai.com" style={linkStyle}>
                hello@cytronai.com
              </a>
            </li>
          </ul>
          <p>
            You can also remove Cytron&apos;s access in the settings of the
            TikTok, Facebook or Instagram account.
          </p>
          <p>
            After you disconnect an account, or after you ask us to delete the
            connected-account data, we delete the display name, avatar and
            access tokens we hold for that account within thirty (30) days,
            unless a law requires us to keep a particular record. We do not
            keep access tokens after that deletion.
          </p>
          <p>
            We keep other personal information for as long as we need it to
            provide the Service and for as long as Australian law requires,
            including billing records for the period tax law requires. You may
            ask us to delete personal information we are not required to keep.
            We complete a deletion request within thirty (30) days.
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
            To exercise any of these rights, email{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>
            . We will respond within thirty (30) days.
          </p>
        </Section>

        <Section title="9. Disclosure">
          <p>We do not sell personal information. We disclose it only:</p>
          <ul style={listStyle}>
            <li>
              To TikTok or Meta, to publish a post the business has approved to
              the account the business connected
            </li>
            <li>
              To providers who host and operate the Service for us, under a
              duty to keep it confidential:
              <ul style={listStyle}>
                <li>
                  <strong>Vercel</strong> hosts the website and runs Vercel Web
                  Analytics and Speed Insights. It processes every request to
                  the website, including what you send in a form
                </li>
                <li>
                  <strong>Supabase</strong> is our database. It stores contact
                  form requests, client accounts and connected account details,
                  encrypted and hosted in Australia (see section 6)
                </li>
                <li>
                  <strong>Resend</strong> sends our email, including internal
                  notices to our team about a request made through the website.
                  It receives the recipient address and the content of the
                  email
                </li>
              </ul>
            </li>
            <li>
              To Google (Gemini), when you send the contact form and agree to
              it. We send your name, business name, website and what you asked
              us to look at, so Gemini can draft an internal assessment for our
              team. We do not send your email address or phone number
            </li>
            <li>
              To Telegram, to alert our team about a new contact form request.
              The alert holds your name, business name, a short summary of the
              request and a link to our admin page
            </li>
            <li>Where Australian law requires us to</li>
          </ul>
          <p>
            TikTok and Meta may process a published post outside Australia
            under their own terms. Google and Telegram may process the
            information above outside Australia under their own terms. Vercel
            and Resend may process it outside Australia, including in the
            United States. Before we disclose personal information to
            an overseas recipient, we take reasonable steps so that the
            recipient handles it in line with the Australian Privacy
            Principles, as APP 8 requires. The account data we store ourselves
            is hosted in Australia.
          </p>
        </Section>

        <Section title="10. Children">
          <p>
            The Service is for businesses and is not directed at anyone under
            18. We do not knowingly collect personal information from children.
            If you believe a child has provided personal information, email{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>{" "}
            and we will delete it.
          </p>
        </Section>

        <Section title="11. Australian Privacy Act">
          <p>
            We comply with the Privacy Act 1988 (Cth) and the Australian
            Privacy Principles (APPs), including:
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
              tells you what we collect and why, at or before the time we
              collect it
            </li>
            <li>
              <strong>APP 6 (use or disclosure):</strong> We use personal
              information for the purpose we collected it for, including
              publishing only the posts a business has approved
            </li>
            <li>
              <strong>APP 8 (cross-border disclosure):</strong> Where a
              platform processes a published post outside Australia, we take
              reasonable steps so that the overseas recipient handles personal
              information in line with the APPs
            </li>
            <li>
              <strong>APP 11 (security):</strong> We store personal information
              encrypted, hosted in Australia, and take reasonable steps to
              protect it from misuse, interference, loss and unauthorised
              access
            </li>
            <li>
              <strong>APP 12 (access):</strong> You can ask for access to the
              personal information we hold about you
            </li>
            <li>
              <strong>APP 13 (correction):</strong> You can ask us to correct
              inaccurate information
            </li>
          </ul>
        </Section>

        <Section title="12. Changes to this Policy">
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of a material change by email, or by a notice on the website, at
            least fourteen (14) days before the change takes effect. The
            &quot;Last updated&quot; date at the top of this page is the date of
            the latest revision.
          </p>
          <p>
            If you keep using the Service after that date, you acknowledge the
            updated Policy.
          </p>
        </Section>

        <Section title="13. Complaints">
          <p>
            If you believe we have breached the Australian Privacy Principles,
            email{" "}
            <a href="mailto:hello@cytronai.com" style={linkStyle}>
              hello@cytronai.com
            </a>
            . We will look into the complaint and respond within thirty (30)
            days.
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

        <Section title="14. Contact">
          <p>
            For questions about this Privacy Policy, to disconnect an account,
            or to request deletion, contact:
          </p>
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
