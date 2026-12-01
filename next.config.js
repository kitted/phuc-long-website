/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "photo.znews.vn",
        port: "",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client"],
  },
};

// Keep development chunks separate when building while the storefront is open.
module.exports = phase => ({ ...nextConfig, distDir: phase === require("next/constants").PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next" });
