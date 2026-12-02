// PROTOTYPE: copied from management-console@01ecf895d; agentRules off so Next does not write an AGENTS.md here.
// The root redirect (to the Banners page) lives here, not in pages/index.tsx, so no page needs a server function.
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  agentRules: false,
  async redirects() {
    return [
      { source: '/', destination: '/visual-promotions/banners', permanent: false },
    ];
  },
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  // Enable Turbopack config
  turbopack: {
    rules: {
      // SVG as React components
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },

      // CSV loader
      '*.csv': {
        loaders: [
          {
            loader: 'csv-loader',
            options: {
              dynamicTyping: true,
              header: false,
              skipEmptyLines: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
  i18n: {
    locales: ['en-US'], //TODO: Refactor this list to some different file
    defaultLocale: 'en-US',
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none'",
          },
          {
            // Short max-age during the NLB rollout so a rollback to HTTP isn't
            // pinned in browsers. Raise to 31536000 (1 year, also the `preload`
            // minimum) once stable.
            key: 'Strict-Transport-Security',
            value: 'max-age=3600; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  }
};

export default nextConfig;
