import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build optimizations
  compress: true,


  // Image optimization — prefer modern formats, long cache TTL
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000, // 1 year — images are versioned by hash
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Port rewrites from vercel.json
  async redirects() {
    return [
      { source: '/store/HERO-CONNECT-PDI-Automator', destination: '/store/hero-connect-pdi-automator', statusCode: 301 },
      { source: '/store/HERO-CONNECT-PDI-Automator.html', destination: '/store/hero-connect-pdi-automator', statusCode: 301 },
      { source: '/hero-connect-pdi', destination: '/store/hero-connect-pdi-automator', statusCode: 301 },
      { source: '/hero-connect', destination: '/store/hero-connect-pdi-automator', statusCode: 301 },
      // Canonical redirect for legacy construction slug
      { source: '/construction-calculator', destination: '/construction-cost-calculator', statusCode: 301 },
      // Legacy short slugs → canonical hyphenated slugs (301 permanent redirects)
      // These consolidate link equity from any backlinks/bookmarks to old URL formats.
      { source: '/compoundinterest-calculator', destination: '/compound-interest-calculator', statusCode: 301 },
      { source: '/simpleinterest-calculator', destination: '/simple-interest-calculator', statusCode: 301 },
      { source: '/carloan-calculator', destination: '/car-loan-calculator', statusCode: 301 },
      { source: '/creditcard-calculator', destination: '/credit-card-calculator', statusCode: 301 },
      { source: '/stockreturn-calculator', destination: '/stock-return-calculator', statusCode: 301 },
      { source: '/taxregime-calculator', destination: '/tax-regime-calculator', statusCode: 301 },
      { source: '/capitalgains-calculator', destination: '/capital-gains-calculator', statusCode: 301 },
      { source: '/stepupsip-calculator', destination: '/step-up-sip-calculator', statusCode: 301 },
      { source: '/savingsgoal-calculator', destination: '/savings-goal-calculator', statusCode: 301 },
      { source: '/dividendyield-calculator', destination: '/dividend-yield-calculator', statusCode: 301 },
      { source: '/goldinvestment-calculator', destination: '/gold-investment-calculator', statusCode: 301 },
      { source: '/loaneligibility-calculator', destination: '/loan-eligibility-calculator', statusCode: 301 },
      { source: '/balancetransfer-calculator', destination: '/balance-transfer-calculator', statusCode: 301 },
      { source: '/advancetax-calculator', destination: '/advance-tax-calculator', statusCode: 301 },
      { source: '/inhandsalary-calculator', destination: '/in-hand-salary-calculator', statusCode: 301 },
      { source: '/ctcbreakup-calculator', destination: '/ctc-breakup-calculator', statusCode: 301 },
      { source: '/taxsaving-calculator', destination: '/tax-saving-calculator', statusCode: 301 },
      { source: '/retirementcorpus-calculator', destination: '/retirement-corpus-calculator', statusCode: 301 },
      { source: '/bloodpressure-calculator', destination: '/blood-pressure-calculator', statusCode: 301 },
      { source: '/bodyfat-calculator', destination: '/body-fat-calculator', statusCode: 301 },
      { source: '/proteinintake-calculator', destination: '/protein-intake-calculator', statusCode: 301 },
      { source: '/smokingcost-calculator', destination: '/smoking-cost-calculator', statusCode: 301 },
      { source: '/childheight-calculator', destination: '/child-height-calculator', statusCode: 301 },
      { source: '/diabetesrisk-calculator', destination: '/diabetes-risk-calculator', statusCode: 301 },
      { source: '/caloriedeficit-calculator', destination: '/calorie-deficit-calculator', statusCode: 301 },
      { source: '/loanaffordability-calculator', destination: '/loan-affordability-calculator', statusCode: 301 },
      { source: '/caloriesfood-calculator', destination: '/calories-food-calculator', statusCode: 301 },
      { source: '/stampdutycalc-calculator', destination: '/stamp-duty-calculator', statusCode: 301 },
      { source: '/constructioncost-calculator', destination: '/construction-cost-calculator', statusCode: 301 },
      { source: '/solarpanel-calculator', destination: '/solar-panel-calculator', statusCode: 301 },
      { source: '/homerenovation-calculator', destination: '/home-renovation-calculator', statusCode: 301 },
      { source: '/proftax-calculator', destination: '/professionaltax-calculator', statusCode: 301 },
      { source: '/foturnover-calculator', destination: '/fo-turnover-calculator', statusCode: 301 },
      { source: '/presumptivetax-calculator', destination: '/presumptive-tax-calculator', statusCode: 301 },
      { source: '/homeloantaxbenefit-calculator', destination: '/homeloan-taxbenefit-calculator', statusCode: 301 },
      { source: '/indexedcost-calculator', destination: '/indexed-cost-calculator', statusCode: 301 },
      { source: '/goldcomparison-calculator', destination: '/gold-comparison-calculator', statusCode: 301 },
      { source: '/rentyield-calculator', destination: '/rent-yield-calculator', statusCode: 301 },
      { source: '/intermittentfasting-calculator', destination: '/intermittent-fasting-calculator', statusCode: 301 },
      { source: '/waistheightratio-calculator', destination: '/waist-height-ratio-calculator', statusCode: 301 },
      { source: '/cgpatopercentage-calculator', destination: '/cgpa-to-percentage-calculator', statusCode: 301 },
      { source: '/retirementdate-calculator', destination: '/retirement-date-calculator', statusCode: 301 },
      { source: '/ageunits-calculator', destination: '/age-units-calculator', statusCode: 301 },
      { source: '/datausage-calculator', destination: '/data-usage-calculator', statusCode: 301 },
      { source: '/incometax-calculator', destination: '/income-tax-calculator', statusCode: 301 },
    ];
  },

  async rewrites() {
    // Only the canonical store URL rewrites to the static file;
    // uppercase/short variants are 301 redirects above.
    return [
      { source: '/store/hero-connect-pdi-automator', destination: '/store/hero-connect-pdi-automator.html' },
    ];
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), usb=(), payment=(), browsing-topics=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // unsafe-eval: dev only (React debugging); never in production
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://*.googletagmanager.com https://pagead2.googlesyndication.com https://www.google-analytics.com https://ssl.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: https: blob:",
              "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
              "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://*.g.doubleclick.net https://pagead2.googlesyndication.com https://www.googleadservices.com https://*.adtrafficquality.google",
              "frame-src 'self' https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
              "frame-ancestors 'self'",
              "object-src 'none'",
              "base-uri 'self'",
            ].join('; '),
          },
        ],
      },
      {
        source: '/(icon-192.png|icon-512.png|calclabz-logo.png|manifest.json)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400', // unversioned filenames: never immutable
          },
        ],
      },
      {
        // HTML: 1h CDN cache + 1d stale-while-revalidate (deploys must not strand users on old chunks; /_next/static hashed assets keep Next's immutable caching)
        source: '/:path((?!api|_next|sw\\.js).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
