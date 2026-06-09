import Link from "next/link";
import Image from "next/image";

const navigationItems = [
  { href: "#o-nas", label: "O szkole" },
  { href: "#londyn", label: "Wyjazdy do Londynu" },
  { href: "#sukcesy", label: "Sukcesy" },
  { href: "#opinie", label: "Opinie" },
];

const navigationLinkClassName =
  "text-sm font-medium text-gray-600 transition-colors hover:text-brand-red";

export function Navbar() {
  return (
    <nav className="fixed z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md transition-all duration-300">
      <div className="page-container">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo-fs.svg" alt="Filip's School Logo" width={40} height={40} />
            <span className="font-sans font-bold text-2xl text-brand-navy tracking-tight">
              Filip&apos;s School
            </span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href} className={navigationLinkClassName}>
                {item.label}
              </Link>
            ))}
            <Link
              href="#kontakt"
              className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-navy/30 transition-colors hover:bg-brand-red"
            >
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
