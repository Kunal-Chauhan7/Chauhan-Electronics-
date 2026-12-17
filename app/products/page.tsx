import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/site";
import { delay } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Batteries, Inverters, UPS & Solar Products",
  description:
    "Exide & Tata Green car, bike, e-bike and inverter batteries, SMF batteries, battery testers, Microtek inverters, online UPS, servo stabilizers and solar in Loharu.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <PageHero
        title="Our Products"
        intro="Genuine batteries, power backup and solar products from trusted brands, at the most competitive prices."
      />

      <div className="sticky top-18 z-30 border-b border-black/5 bg-white/90 backdrop-blur-md md:top-28">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`#${c.id}`}
              className="shrink-0 rounded-full border border-ink/10 px-4 py-2 text-sm font-medium text-ink/75 transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white hover:shadow-md hover:shadow-brand/30"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {categories.map((c, i) => (
        <section key={c.id} id={c.id} className={i % 2 ? "bg-mist py-16 lg:py-20" : "py-16 lg:py-20"}>
          <div className="container-x">
            <div className="max-w-2xl" data-reveal style={delay(0)}>
              <h2 className="section-title">{c.name}</h2>
              <p className="mt-3 text-ink/60">{c.blurb}</p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products
                .filter((p) => p.category === c.id)
                .map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
