import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Webflow CDN — brand logos, Rocket Reals logo, hero images
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
      },
      // Webflow CMS items (brand logos)
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
        pathname: "/69139d77133dc3a952c5778b/**",
      },
      // Google Fonts / Web Font loader assets
      {
        protocol: "https",
        hostname: "fonts.gstatic.com",
      },
    ],
  },
};

export default nextConfig;
