import Image from "next/image";
import Link from "next/link";

const CURRENT_YEAR = 2026;

const cols = [
  {
    title: "Services",
    links: [
      { label: "Dispatch", href: "/#services" },
      { label: "Customer Support", href: "/#services" },
      { label: "Appointment Scheduling", href: "/#services" },
      { label: "Virtual Assistance", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we work", href: "/#process" },
      { label: "Results", href: "/#results" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@dexora.co", href: "mailto:hello@dexora.co" },
      { label: "+1 (416) 000-0000", href: "tel:+14160000000" },
      { label: "Toronto, ON — Canada", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2">
      {/* watermark */}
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
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 ring-1 ring-violet/30">
                <Image src="/logo.png" alt="Dexora logo" width={32} height={32} className="h-auto w-auto" />
              </span>
              <span className="font-display text-2xl tracking-wide text-cream">
                Dexora
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-muted">
              The back-office partner for service companies across the United
              States and Canada. Every call answered, every job dispatched,
              every appointment kept.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[12px] uppercase tracking-[0.25em] text-violet-soft">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-muted transition-colors duration-300 hover:text-cream"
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
        <div className="mt-7 flex flex-col items-center justify-between gap-4 text-[13px] text-muted/70 md:flex-row">
          <p>&copy; {CURRENT_YEAR} Dexora. All rights reserved.</p>
          <p>Serving the United States &amp; Canada</p>
        </div>
      </div>
    </footer>
  );
}
