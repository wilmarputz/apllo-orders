/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable ESLint during builds to avoid blocking deployments
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Disable type checking during builds (optional)
    ignoreBuildErrors: false,
  },
  images: {
    domains: [],
  },
}

module.exports = nextConfig
