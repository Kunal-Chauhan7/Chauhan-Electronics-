import Image from "next/image";
import Link from "next/link";
import { business, nav } from "@/lib/site";
import { MailIcon, MenuIcon, PhoneIcon, PinIcon } from "./icons";

export function Header() {
  const phone = business.phones[0];
  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-ink text-sm text-white/75 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <span className="flex items-center gap-2">
            <PinIcon className="size-4 text-brand" />
            Loharu Road, Loharu, Bhiwani, Haryana
          </span>
          <div className="flex items-center gap-6">
            <a href={`mailto:${business.email}`} className="flex items-center gap-2 hover:text-white">
              <MailIcon className="size-4 text-brand" />
              {business.email}
            </a>
            <a href={`tel:${phone.tel}`} className="flex items-center gap-2 hover:text-white">
              <PhoneIcon className="size-4 text-brand" />
              {phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="header-bar border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className="container-x flex h-18 items-center justify-between gap-6">
          <Link href="/" className="shrink-0" aria-label={`${business.name} home`}>
            <Image
              src="/images/site/logo.png"
              alt={business.name}
              width={322}
              height={74}
              priority
              className="h-10 w-auto transition duration-300 hover:scale-[1.03] md:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-[15px] font-medium text-ink/80 transition hover:text-brand-700"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
            <Link href="/contact#enquiry" className="btn-primary ml-3">
              Get a Quote
            </Link>
          </nav>

          {/* Mobile menu: CSS-only disclosure, no client JS needed */}
          <details className="group relative md:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full text-ink hover:bg-black/5 [&::-webkit-details-marker]:hidden">
              <MenuIcon />
              <span className="sr-only">Open menu</span>
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-black/5 bg-white p-2 shadow-xl">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-4 py-3 font-medium text-ink/85 hover:bg-brand-50"
                >
                  {item.label}
                </Link>
              ))}
              <a href={`tel:${phone.tel}`} className="btn-primary mt-2 w-full justify-center">
                <PhoneIcon className="size-4" /> Call {phone.display}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
