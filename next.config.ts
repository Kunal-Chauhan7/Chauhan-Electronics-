import type { NextConfig } from "next";
import { siteUrl } from "./lib/site";

const nextConfig: NextConfig = {
  // Keep links from the old site (and search results pointing at it) working.
  async redirects() {
    const productPages = [
      "solar-water-heater",
      "sealed-lead-acid-battery",
      "battery-tester",
      "microtek-inverter",
      "online-ups",
      "servo-voltage-stabilizer",
      "solar-panel",
      "inverter-battery",
      "electric-bike-battery",
      "two-wheeler-battery",
      "four-wheeler-battery",
    ];
    // Old page address -> new page address
    const oldPages: [string, string][] = [
      ["/about-us.htm", "/about"],
      ["/contact-us.htm", "/contact"],
      ["/business-enquiry.htm", "/contact#enquiry"],
      ["/enquiry-form-:id.htm", "/contact#enquiry"],
      ["/products.htm", "/products"],
      ["/automotive-batteries.htm", "/products#batteries"],
      ["/testimonials.htm", "/#testimonials"],
      ["/sitemap.htm", "/products"],
      ...productPages.map((slug): [string, string] => [`/${slug}.htm`, `/products/${slug}`]),
    ];

    // Requests arriving on the old .in domain (point its DNS at this site), or on .com without "www".
    const oldDomain = [{ type: "host" as const, value: "(www\\.)?chauhanelectronics\\.in" }];
    const bareCom = [{ type: "host" as const, value: "chauhanelectronics\\.com" }];

    return [
      // 1. Old .in pages go straight to the matching .com page (one hop keeps search rankings).
      ...oldPages.map(([source, path]) => ({
        source,
        has: oldDomain,
        destination: `${siteUrl}${path}`,
        permanent: true,
      })),
      // 2. Anything else on .in, or on bare chauhanelectronics.com, moves to the same path on www.chauhanelectronics.com.
      { source: "/:path*", has: oldDomain, destination: `${siteUrl}/:path*`, permanent: true },
      { source: "/:path*", has: bareCom, destination: `${siteUrl}/:path*`, permanent: true },
      // 3. Old page addresses typed on the new domain.
      ...oldPages.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
