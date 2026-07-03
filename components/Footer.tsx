import Image from "next/image";
import Link from "next/link";

const CURRENT_YEAR = 2026;

const cols = [
  {
    title: "Services",
    links: [
      { label: "Virtual Assistance", href: "/services/virtual-assistance" },
      { label: "Dispatch & Logistics", href: "/services/dispatch" },
      { label: "Customer Support", href: "/services/customer-support" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we work", href: "/#process" },
      { label: "Industries", href: "/#industries" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@indigotech.co", href: "mailto:hello@indigotech.co" },
      { label: "Lahore, Pakistan", href: "/contact" },
      { label: "Serving US & Canada", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="section-footer relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 opacity-[0.04]"
      >
        <Image src="/logo.png" alt="" width={480} height={480} className="h-auto w-auto" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 ring-1 ring-indigo-100 shadow-sm">
                <Image src="/logo.png" alt="Indigo Tech Solutions" width={32} height={32} className="h-auto w-auto" />
              </span>
              <span className="font-sans text-lg font-semibold tracking-tight text-slate-900">
                Indigo Tech Solutions
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-slate-600">
              Helping businesses scale through smart virtual assistance, dispatch
              management, and AI automation. Based in Lahore, serving clients
              across the United States and Canada.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[12px] uppercase tracking-[0.25em] text-indigo-600">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-slate-600 transition-colors duration-300 hover:text-indigo-700"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline mt-14" />
        <div className="mt-7 flex flex-col items-center justify-between gap-4 text-[13px] text-slate-500 md:flex-row">
          <p>&copy; {CURRENT_YEAR} Indigo Tech Solutions. All rights reserved.</p>
          <p>Based in Lahore &bull; Serving US &amp; Canada</p>
        </div>
      </div>
    </footer>
  );
}
