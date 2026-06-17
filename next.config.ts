import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/sacola", destination: "/cart", permanent: true },
      { source: "/checkout/pagamento", destination: "/checkout/payment", permanent: true },
      { source: "/checkout/cartao", destination: "/checkout/card", permanent: true },
      {
        source: "/checkout/completar-cadastro",
        destination: "/checkout/complete-registration",
        permanent: true,
      },
      { source: "/ficha/:slug", destination: "/card/:slug", permanent: true },
      { source: "/termos", destination: "/terms", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d2d7ho1ae66ldi.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "omeletecompany.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "static.tvmaze.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.justwatch.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
