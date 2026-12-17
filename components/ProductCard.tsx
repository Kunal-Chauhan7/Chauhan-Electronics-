import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/site";
import { delay } from "@/lib/motion";
import { ArrowIcon } from "./icons";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    // Reveal lives on a wrapper so it doesn't override the card's own hover transitions.
    <div data-reveal style={delay((index % 4) * 90)}>
      <Link
        href={`/products/${product.slug}`}
        className="group hover-border flex h-full flex-col rounded-3xl border border-black/5 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/15"
      >
        <div className="shine relative aspect-[4/3] overflow-hidden rounded-t-3xl bg-gradient-to-b from-mist to-white">
          <div
            className="absolute inset-x-8 bottom-4 h-10 rounded-full bg-brand/0 blur-2xl transition duration-500 group-hover:bg-brand/25"
            aria-hidden
          />
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6 transition duration-700 ease-out group-hover:scale-110 group-hover:-rotate-2"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-semibold text-ink transition group-hover:text-brand-700">
            {product.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{product.short}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
            View details
            <span className="flex size-7 items-center justify-center rounded-full bg-brand-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
              <ArrowIcon className="size-3.5" />
            </span>
          </span>
        </div>
      </Link>
    </div>
  );
}
