import type { MetadataRoute } from "next";
import { business } from "@/lib/site";

// Served at /manifest.webmanifest: name, icon and colours when the site is added to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Chauhan Elec.",
    description: "Batteries, inverters, UPS, stabilizers and solar products in Loharu, Bhiwani, Haryana.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ea6a2b",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
