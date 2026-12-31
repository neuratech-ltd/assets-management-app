import type { NextConfig } from 'next'

const backendUrl = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001')
  .replace(/\/+$/, '')
  .replace(/\/api$/, '')

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.68.125', 'localhost'],
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ]
  },
}

export default nextConfig
