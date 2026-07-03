import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact — Indigo Tech Solutions",
  description:
    "Book a free consultation with Indigo Tech Solutions. Let's discuss how we can help scale your operations.",
};

const details = [
  {
    label: "Email",
    value: "hello@indigotech.co",
    href: "mailto:hello@indigotech.co",
  },
  {
    label: "Location",
    value: "Lahore, Pakistan",
  },
  {
    label: "Serving",
    value: "US & Canada",
  },
];

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="relative overflow-hidden bg-[#f8fafc] px-5 pb-28 pt-36 md:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(79,70,229,0.08),transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-indigo-100/50 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm">
                <Image src="/logo.png" alt="" width={18} height={18} className="h-[18px] w-[18px]" aria-hidden />
                <span className="text-[13px] font-medium text-slate-600">Contact</span>
              </div>
              <h1 className="font-sans text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 md:text-5xl lg:text-[3.25rem]">
                Let&rsquo;s talk about{" "}
                <span className="text-gradient">your growth.</span>
              </h1>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-slate-600">
                Tell us about your business and what&rsquo;s taking up most of
                your time. We&rsquo;ll show you exactly how we can help you
                scale operations and reduce costs.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-12 space-y-6">
                {details.map((d) => (
                  <li key={d.label} className="flex items-baseline gap-6">
                    <span className="w-16 shrink-0 text-[12px] uppercase tracking-[0.25em] text-slate-400">
                      {d.label}
                    </span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-lg font-medium text-slate-900 transition-colors duration-300 hover:text-indigo-600"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <span className="text-lg font-medium text-slate-900">{d.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="card-light mt-12 inline-flex items-center gap-3 rounded-2xl px-5 py-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <p className="text-[14px] text-slate-600">
                  Typical response time:{" "}
                  <span className="font-medium text-slate-900">under one business day</span>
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
