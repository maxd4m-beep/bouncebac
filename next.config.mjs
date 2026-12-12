/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    '/shop': ['./.v0-cms/**/*.md'],
    '/quick-plans/access': ['./.v0-cms/**/*.md'],
    '/api/quick-plans/[planId]/download': ['./.v0-cms/**/*.md', './private/quick-plans/*.pdf'],
  },
}

export default nextConfig
