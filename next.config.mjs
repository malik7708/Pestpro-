const nextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  allowedDevOrigins: ['192.168.18.79'],
  images: {
    unoptimized: true,
    formats: ['image/webp'],
    qualities: [70, 75],
    remotePatterns: [
      { protocol: 'https', hostname: 'commons.wikimedia.org' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;
