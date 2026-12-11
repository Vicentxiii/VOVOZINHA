import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    // Apenas qualidades usadas: 80 no hero, 75 no restante (70 reservado).
    qualities: [70, 75, 80],
    formats: ["image/avif", "image/webp"],
    // Sem 3840: o maior candidato e 1600 (hero desktop).
    deviceSizes: [640, 800, 1080, 1280, 1600],
    // Menores que o menor deviceSize (640), para logo/icone/cards.
    imageSizes: [96, 192, 320, 512],
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
