/** @type {import('next').NextConfig} */
const nextConfig = {
  generateBuildId: () => 'build-' + Date.now(),
  // Retired public pages: send visitors to the home page
  redirects: async () => [
    // Old canonical domain: permanent redirect to cytron.com.au, keeping path and query.
    { source: '/:path*', has: [{ type: 'host', value: 'cytronai.com' }], destination: 'https://cytron.com.au/:path*', permanent: true },
    { source: '/:path*', has: [{ type: 'host', value: 'www.cytronai.com' }], destination: 'https://cytron.com.au/:path*', permanent: true },
    { source: '/landing', destination: '/', permanent: true },
    // Dec 2026: the old AI agents page told the order/weight-check story; the agent story now lives on How it works.
    { source: '/ai-agents', destination: '/how-it-works', permanent: true },
    { source: '/solutions/:path*', destination: '/', permanent: true },
    // Short links into the multi-page site (temporary while the structure settles)
    { source: '/audit', destination: '/contact', permanent: false },
    { source: '/booking', destination: '/contact', permanent: false },
    { source: '/free-audit', destination: '/contact', permanent: false },
    { source: '/industries', destination: '/use-cases', permanent: false },
    { source: '/faq', destination: '/pricing#faq', permanent: false },
    { source: '/how', destination: '/how-it-works', permanent: false },
    { source: '/clinics', destination: '/use-cases', permanent: true },
    { source: '/clinics/:path*', destination: '/use-cases', permanent: true },
    { source: '/trades', destination: '/use-cases', permanent: true },
    { source: '/trades/:path*', destination: '/use-cases', permanent: true },
    { source: '/real-estate', destination: '/use-cases', permanent: true },
    { source: '/real-estate/:path*', destination: '/use-cases', permanent: true },
    { source: '/hospitality', destination: '/use-cases', permanent: true },
    { source: '/hospitality/:path*', destination: '/use-cases', permanent: true },
    { source: '/retail', destination: '/use-cases', permanent: true },
    { source: '/retail/:path*', destination: '/use-cases', permanent: true },
    { source: '/professional-services', destination: '/use-cases', permanent: true },
    { source: '/professional-services/:path*', destination: '/use-cases', permanent: true },
  ],
  headers: async () => [
    // Immutable static assets (production only: in dev the chunk names don't change, so the browser would keep stale code)
    ...(process.env.NODE_ENV === 'production'
      ? [{
          source: '/_next/static/:path*',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          ],
        }]
      : []),
    // API routes — no cache
    {
      source: '/api/:path*',
      headers: [
        { key: 'Cache-Control', value: 'no-store' },
      ],
    },
    // Security headers on all pages
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        // Allow camera/mic for self (scanner, video recording); block geolocation
        { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            // Next.js inline scripts + Vercel analytics
            "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.googleadservices.com https://www.google.com",
            // Supabase, Stripe, external APIs, and Google tag collection
            "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.stripe.com https://backend.blotato.com https://app.ayrshare.com https://api.outstand.so https://*.n8n.cloud https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googleadservices.com https://*.doubleclick.net https://*.g.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com",
            "style-src 'self' 'unsafe-inline'",
            // img-src already allows every https image, including Google beacons
            "img-src 'self' data: blob: https: http:",
            "media-src 'self' blob: https:",
            "font-src 'self' data:",
            "frame-src https://js.stripe.com https://www.googletagmanager.com",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
          ].join('; '),
        },
      ],
    },
  ],
}

export default nextConfig
