import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact — Dexora",
  description:
    "Book a discovery call with Dexora. We'll map your operation and show you what we'd take off your plate.",
};

const details = [
  {
    label: "Email",
    value: "hello@dexora.co",
    href: "mailto:hello@dexora.co",
  },
  {
    label: "Phone",
    value: "+1 (416) 000-0000",
    href: "tel:+14160000000",
  },
  {
    label: "Office",
    value: "Toronto, ON — Canada",
  },
];

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="relative overflow-hidden px-5 pb-28 pt-40 md:pt-48">
        <div
          aria-hidden
          className="absolute left-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-violet-deep/30 blur-[130px]"
        />
        <div
          aria-hidden
          className="absolute bottom-[-20%] right-[-8%] h-[460px] w-[460px] rounded-full bg-violet/15 blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.3em] text-violet-soft">
                Contact
              </p>
              <h1 className="font-display mt-4 text-5xl leading-[1.05] tracking-tight md:text-7xl">
                Let&rsquo;s talk about{" "}
                <span className="text-gradient italic">your back office.</span>
              </h1>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-muted">
                Tell us how your operation runs today — trucks, call volume,
                coverage hours. We&rsquo;ll come back with a clear picture of
                what Dexora would handle, and what it would cost.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-12 space-y-6">
                {details.map((d) => (
                  <li key={d.label} className="flex items-baseline gap-6">
                    <span className="w-16 shrink-0 text-[12px] uppercase tracking-[0.25em] text-muted/70">
                      {d.label}
                    </span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-lg text-cream transition-colors duration-300 hover:text-violet-soft"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <span className="text-lg text-cream">{d.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="glass mt-12 inline-flex items-center gap-3 rounded-2xl px-5 py-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <p className="text-[14px] text-muted">
                  Typical response time:{" "}
                  <span className="text-cream">under one business day</span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={40}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
