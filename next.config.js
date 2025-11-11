/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable standalone output for Docker deployments (optional)
  // Uncomment the line below if deploying with Docker/EC2
  // output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media-production.lp-cdn.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'dlajgvw9htjpb.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'photos.zillowstatic.com',
        pathname: '/**',
      },
    ],
  },
  reactStrictMode: true,
}

module.exports = nextConfig

