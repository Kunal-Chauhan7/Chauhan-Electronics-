import type { Metadata } from "next";
import type { Product } from "./site";
import { about, business, faqs, products, siteUrl } from "./site";

// schema.org structured data (JSON-LD). Helps Google show the shop correctly in local
// search, Maps and product results.

export const homeTitle = "Battery & Inverter Shop in Loharu | Chauhan Electronics";
export const homeDescription =
  "Exide & Tata Green battery dealer in Loharu, Bhiwani since 1990. Car, bike & inverter batteries, Microtek inverters, UPS, stabilizers and solar products.";

const defaultShareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Chauhan Electronics storefront on Loharu Road: batteries, inverters and solar products in Loharu, Bhiwani",
};

const abs = (path: string) => new URL(path, siteUrl).toString();
const businessId = `${siteUrl}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    "@id": businessId,
    name: business.name,
    alternateName: business.nameHindi,
    description: about.intro,
    url: siteUrl,
    logo: abs("/images/site/logo.png"),
    image: [abs("/images/site/storefront.jpg"), abs("/opengraph-image.jpg")],
    telephone: business.phones[0].tel,
    email: business.email,
    foundingDate: String(business.established),
    founder: business.partners.map((name) => ({ "@type": "Person", name: name.replace(/^Mr\.\s*/, "") })),
    taxID: business.gst,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: business.address.locality,
      addressRegion: business.address.state,
      postalCode: business.address.pincode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Loharu" },
      { "@type": "AdministrativeArea", name: "Bhiwani district" },
      { "@type": "State", name: "Haryana" },
    ],
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${business.name}, ${business.address.line1}, Loharu, Haryana ${business.address.pincode}`,
    )}`,
    contactPoint: business.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    })),
    brand: business.brands.map((name) => ({ "@type": "Brand", name })),
    sameAs: business.listings.map((l) => l.url),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Products",
      itemListElement: products.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: p.name, url: abs(`/products/${p.slug}`) },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: business.name,
    alternateName: business.nameHindi,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function productSchema(p: Product) {
  const brand = p.specs?.find((s) => s.label === "Brand" || s.label === "Brands")?.value;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: (p.gallery ?? [p.image]).map(abs),
    url: abs(`/products/${p.slug}`),
    category: p.category,
    ...(brand && { brand: { "@type": "Brand", name: brand.split(",")[0].trim() } }),
    ...(p.specs && {
      additionalProperty: p.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
    }),
    seller: { "@id": businessId },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** One-line meta description: trimmed at a word boundary to ~155 characters. */
export function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,.;:]$/, "") + "…";
}

/**
 * Full metadata for a page: title, description, canonical URL, Open Graph and Twitter card.
 * Next.js replaces (not merges) a parent's `openGraph`, so every page sets all of it here.
 * Leave `image` out to use the site-wide share image (app/opengraph-image.jpg).
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: {
  title?: string;
  description: string;
  path?: string;
  image?: { url: string; alt: string };
  keywords?: string[];
}): Metadata {
  const fullTitle = title ? `${title} | ${business.name}` : homeTitle;
  // A page that sets openGraph loses the file-based app/opengraph-image.jpg, so name it explicitly.
  const shareImage = image ?? { ...defaultShareImage };
  return {
    ...(title && { title }),
    description,
    ...(keywords && { keywords }),
    ...(path && { alternates: { canonical: path } }),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      ...(path && { url: path }),
      ...(fullTitle && { title: fullTitle }),
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      ...(fullTitle && { title: fullTitle }),
      description,
      images: [shareImage],
    },
  };
}
