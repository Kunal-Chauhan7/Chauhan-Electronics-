import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { business, categories, getProduct, products, whatsappLink } from "@/lib/site";
import { delay } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, metaDescription, pageMetadata, productSchema } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };
  const category = categories.find((c) => c.id === product.category)!;
  return pageMetadata({
    title: `${product.name} in Loharu, Bhiwani`,
    description: metaDescription(`${product.short} ${product.description}`),
    path: `/products/${product.slug}`,
    image: { url: product.image, alt: product.name },
    keywords: [
      product.name,
      `${product.name} Loharu`,
      `${product.name} Bhiwani`,
      `${product.name} dealer Haryana`,
      category.name,
      business.name,
    ],
  });
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // URL data is read inside Suspense so the page shell stays shareable across links
  // (required for instant navigations with partialPrefetching).
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category)!;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const images = product.gallery ?? [product.image];
  const phone = business.phones[0];

  return (
    <>
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />
      <section className="bg-mist">
        <div className="container-x py-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-ink/50">
            <Link href="/" className="hover:text-brand-700">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-brand-700">
              Products
            </Link>
            <span>/</span>
            <Link href={`/products#${category.id}`} className="hover:text-brand-700">
              {category.name}
            </Link>
            <span>/</span>
            <span className="text-ink">{product.name}</span>
          </nav>
        </div>
        <div className="container-x grid gap-12 pb-16 lg:grid-cols-2 lg:pb-20">
          <div className="space-y-4">
            {images.map((src, i) => (
              <div
                key={src}
                className="hero-in shine group relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/5"
                style={delay(i * 150)}
              >
                <Image
                  src={src}
                  alt={i === 0 ? product.name : `${product.name} – photo ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain p-8 transition duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="hero-in" style={delay(150)}>
            <span className="eyebrow">{category.name}</span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">{product.description}</p>

            <h2 className="mt-8 font-display text-sm font-bold tracking-wider text-ink/50 uppercase">Highlights</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.highlights.map((h, i) => (
                <li key={h} className="hero-in flex items-center gap-3 text-ink/80" style={delay(400 + i * 80)}>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            {product.specs && (
              <>
                <h2 className="mt-10 font-display text-sm font-bold tracking-wider text-ink/50 uppercase">
                  Specifications
                </h2>
                <dl className="mt-4 divide-y divide-black/5 overflow-hidden rounded-2xl bg-white shadow-sm">
                  {product.specs.map((s) => (
                    <div
                      key={s.label}
                      className="grid grid-cols-[10rem_1fr] gap-4 px-5 py-3.5 text-sm transition hover:bg-brand-50"
                    >
                      <dt className="text-ink/50">{s.label}</dt>
                      <dd className="font-medium text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`tel:${phone.tel}`} className="btn-primary pulse-ring [--ring:#ea6a2b] px-6 py-3 text-base">
                <PhoneIcon className="size-4" /> Call for best price
              </a>
              <a
                href={whatsappLink(
                  `Hello! I am interested in ${product.name}. Kindly send the quotation for the same.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-6 py-3 text-base"
              >
                <WhatsAppIcon className="size-5 text-[#25d366]" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <span className="eyebrow">Get a quote</span>
            <h2 className="section-title mt-3">Interested in {product.name}?</h2>
            <p className="mt-4 text-ink/60">
              Tell us what you need and we will get back to you with the latest price and availability.
            </p>
          </div>
          <div
            data-reveal="right"
            className="rounded-3xl border border-black/5 bg-white p-6 shadow-xl shadow-black/5 sm:p-8"
          >
            <EnquiryForm defaultProduct={product.name} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-16 lg:py-20">
          <div className="container-x">
            <h2 className="section-title" data-reveal>
              More in {category.name}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ProductSkeleton() {
  return (
    <section className="bg-mist">
      <div className="container-x grid animate-pulse gap-12 py-16 lg:grid-cols-2">
        <div className="aspect-[4/3] rounded-3xl bg-white" />
        <div className="space-y-4">
          <div className="h-4 w-32 rounded bg-black/10" />
          <div className="h-12 w-3/4 rounded bg-black/10" />
          <div className="h-24 rounded bg-black/5" />
        </div>
      </div>
    </section>
  );
}
