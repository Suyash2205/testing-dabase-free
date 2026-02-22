/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/projects", destination: "/work", permanent: true }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" },
    ],
  },
};

module.exports = nextConfig;
