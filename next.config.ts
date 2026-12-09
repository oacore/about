import type { NextConfig } from 'next'

import envConfig from './env.config.js'

const MOVED_PDFS = [
  'Flyer-API-Service.pdf',
  'core-api-flyer.pdf',
  'core-dataset-flyer.pdf',
  'core_flyer_recomender.pdf',
  'flyer_CORE_Consulting_services.pdf',
  'CORE-Dashboard-tool-for-the-management-of-open-access-content.pdf',
]

const nextConfig: NextConfig = {
  env: {
    API_URL: process.env.API_URL || envConfig.API_URL,
    GA_CODE: process.env.GA_CODE ?? 'GA',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oacore.github.io',
        pathname: '/content/**',
      },
      {
        protocol: 'https',
        hostname: 'core.ac.uk',
        pathname: '/images/**',
      },
    ],
  },
  turbopack: {
    root: process.cwd(),
  },
  // Netlify CMS editor for oacore/content (public/edit.html + public/netlify-cms.config.yml),
  // reachable at /edit as on the old site
  async rewrites() {
    return [{ source: '/edit', destination: '/edit.html' }]
  },
  //TODO  Legacy URLs (old about repo legacy.config.yml)
  async redirects() {
    return [
      {
        source: '/documentation/discovery/plugin',
        destination: '/documentation/discovery-plugin',
        permanent: true,
      },
      {
        source: '/documentations',
        destination: '/documentation/membership-documentation',
        permanent: true,
      },
      {
        source: '/membership-documentation',
        destination: '/documentation/membership-documentation',
        permanent: true,
      },
      { source: '/services/repository-edition', destination: '/', permanent: true },
      // The SDG page lives at /sdg here; the old site (and content links) used /labs/sdg
      { source: '/labs/sdg', destination: '/sdg', permanent: true },
      // PDFs removed from public/resources (CORE-4914) that old links still point to.
      // Copies live in the content repo under images/pdfs.
      ...MOVED_PDFS.map((file) => ({
        source: `/resources/${file}`,
        destination: `https://oacore.github.io/content/images/pdfs/${file}`,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
