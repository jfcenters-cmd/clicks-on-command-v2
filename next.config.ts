import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The offer page moved from /start to the homepage (Dec 5, 2026). Temporary (307) so it can be moved back.
      { source: "/start", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "frame-ancestors 'self'",
              "https://builder.io",
              "https://*.builder.io",
              "https://builder.codes",
              "https://*.builder.codes",
            ].join(" "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
