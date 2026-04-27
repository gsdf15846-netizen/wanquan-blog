/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Apply security headers to every route.
        source: "/(.*)",
        headers: [
          // Prevent the page from being embedded in iframes on other origins.
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          // Stop browsers from MIME-sniffing the content type.
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Enforce HTTPS for one year (includeSubDomains covers Vercel preview URLs).
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Limit Referer information sent to cross-origin destinations.
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Restrict powerful browser features that this static blog does not need.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Content-Security-Policy:
          // - default-src 'self'                             — no external resources by default
          // - script-src 'self' 'unsafe-inline' giscus.app  — Next.js inline scripts + giscus loader
          // - style-src 'self' 'unsafe-inline'               — Tailwind + Shiki inject inline styles
          // - img-src 'self' data: https:                    — allow HTTPS images and data URIs for covers
          // - font-src 'self'                                — local fonts only
          // - connect-src 'self'                             — no external XHR/fetch
          // - frame-src giscus.app                          — allow giscus comment iframe
          // - frame-ancestors 'none'                         — belt-and-suspenders with X-Frame-Options
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://giscus.app",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self'",
              "connect-src 'self'",
              "frame-src https://giscus.app",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
