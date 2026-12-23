/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Ajoutez ici le domaine de votre CDN / stockage d'images
      { protocol: 'https', hostname: '**' },
    ],
  },
};

module.exports = nextConfig;
