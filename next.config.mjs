/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["isomorphic-dompurify", "jsdom"],
  /* config options here */
  images: {
    // Keep optimized images for 31 days (the default is 4 hours). To replace an
    // image, upload it under a new file name.
    minimumCacheTTL: 2678400,
    // Fewer widths means fewer billed transformations
    deviceSizes: [640, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.ivtccampus.lk',
        port: '',
        pathname: '/**',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
