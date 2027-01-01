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
    { source: '/ai-agents', destination: '/services', permanent: true },
    { source: '/solutions/:path*', destination: '/', permanent: true },
    // Dec 2026: Cytron is cybersecurity only. The old business-automation pages are off the site (files kept).
    // Temporary redirects, so they can come back as security automation without browsers caching a 308.
    { source: '/how-it-works', destination: '/services', permanent: false },
    { source: '/how-it-works/:path*', destination: '/services', permanent: false },
    { source: '/use-cases', destination: '/services', permanent: false },
    // Short links into the multi-page site (temporary while the structure settles)
    { source: '/audit', destination: '/contact', permanent: false },
    { source: '/booking', destination: '/contact', permanent: false },
    { source: '/free-audit', destination: '/contact', permanent: false },
    { source: '/industries', destination: '/services', permanent: false },
    { source: '/faq', destination: '/pricing#faq', permanent: false },
    { source: '/how', destination: '/services#how', permanent: false },
    { source: '/clinics', destination: '/services', permanent: true },
    { source: '/clinics/:path*', destination: '/services', permanent: true },
    { source: '/trades', destination: '/services', permanent: true },
    { source: '/trades/:path*', destination: '/services', permanent: true },
    { source: '/real-estate', destination: '/services', permanent: true },
    { source: '/real-estate/:path*', destination: '/services', permanent: true },
    { source: '/hospitality', destination: '/services', permanent: true },
    { source: '/hospitality/:path*', destination: '/services', permanent: true },
    { source: '/retail', destination: '/services', permanent: true },
    { source: '/retail/:path*', destination: '/services', permanent: true },
    { source: '/professional-services', destination: '/services', permanent: true },
    { source: '/professional-services/:path*', destination: '/services', permanent: true },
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
            "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
            // Supabase, Stripe, external APIs
            "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.stripe.com https://backend.blotato.com https://app.ayrshare.com https://api.outstand.so https://*.n8n.cloud",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https: http:",
            "media-src 'self' blob: https:",
            "font-src 'self' data:",
            "frame-src https://js.stripe.com",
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
