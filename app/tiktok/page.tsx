import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TikTok connected — CYTRON",
  description: "Your TikTok account is connected to Cytron.",
  robots: { index: false, follow: false },
};

// TikTok sends the browser here after the business connects its account.
// This page does not read, log, store or display the query string.
export default function TikTokConnectedPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 440,
          backgroundColor: "#ffffff",
          color: "#0B1020",
          borderRadius: 16,
          padding: "40px 32px",
          textAlign: "center",
          boxShadow:
            "0 1px 2px rgba(15, 18, 34, 0.04), 0 10px 28px -14px rgba(63, 55, 162, 0.18)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 1024 1024" aria-hidden="true">
            <rect width="1024" height="1024" rx="224" fill="#0B1020" />
            <path
              d="M713.1 309.2A280 280 0 1 0 713.1 714.8L611 607.6A132 132 0 1 1 611 416.4Z"
              fill="#FFFFFF"
            />
            <circle cx="725.5" cy="511.5" r="60" fill="#8B8CFF" />
          </svg>
          <span
            style={{
              fontWeight: 700,
              letterSpacing: "0.16em",
              fontSize: 13,
            }}
          >
            CYTRON
          </span>
        </div>
        <h1
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            fontWeight: 600,
            margin: 0,
          }}
        >
          Your TikTok account is connected to Cytron. You can close this window.
        </h1>
      </div>
    </main>
  );
}
