import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The header's Blog link reads /learn; /blog is the address people type.
  async redirects() {
    return [{ source: '/blog', destination: '/learn', permanent: true }];
  },
};

export default nextConfig;
