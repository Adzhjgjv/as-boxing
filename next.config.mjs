/** @type {import('next').NextConfig} */
const nextConfig = {
  // Let the redirects below see the trailing-slash URLs, instead of
  // stripping the slash before those rules run.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: '/boxing-personal-trainer-bexley',
        destination: '/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/boxing-personal-trainer-bexley/',
        destination: '/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/private-boxing-training-bexley',
        destination: '/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/private-boxing-training-bexley/',
        destination: '/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/boxing-personal-trainer-erith',
        destination: '/personal-trainer-erith',
        permanent: true,
      },
      {
        source: '/boxing-personal-trainer-erith/',
        destination: '/personal-trainer-erith',
        permanent: true,
      },
      {
        source: '/pl/boxing-personal-trainer-bexley',
        destination: '/pl/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/pl/boxing-personal-trainer-bexley/',
        destination: '/pl/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/pl/private-boxing-training-bexley',
        destination: '/pl/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/pl/private-boxing-training-bexley/',
        destination: '/pl/boxing-coach-bexley',
        permanent: true,
      },
      {
        source: '/pl/boxing-personal-trainer-erith',
        destination: '/pl/personal-trainer-erith',
        permanent: true,
      },
      {
        source: '/pl/boxing-personal-trainer-erith/',
        destination: '/pl/personal-trainer-erith',
        permanent: true,
      },
      {
        source: '/:path+/',
        destination: '/:path+',
        permanent: true,
      },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
