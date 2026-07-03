import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services — Indigo Tech Solutions",
  description:
    "Comprehensive virtual assistance, dispatch management, customer support, and AI automation services for growing businesses.",
};

const services = [
  {
    slug: "virtual-assistance",
    title: "Virtual Assistance",
    desc: "Dedicated virtual assistants who handle administrative tasks, data entry, email management, and day-to-day operations.",
    features: ["Email & calendar management", "Data entry & research", "Document preparation"],
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    desc: "Professional multi-channel support that keeps your customers happy. Phone, chat, and email tailored to your brand.",
    features: ["Order management", "Returns & refunds", "Live chat support"],
  },
  {
    slug: "scheduling",
    title: "Scheduling & Calendar",
    desc: "Seamless appointment booking and calendar management that keeps your schedule full and organized.",
    features: ["Online booking setup", "Reminders & confirmations", "No-show follow-up"],
  },
  {
    slug: "dispatch",
    title: "Dispatch & Logistics",
    desc: "Expert dispatchers who coordinate your fleet, optimize routes, and keep operations running smoothly.",
    features: ["Fleet coordination", "Route optimization", "Real-time tracking"],
  },
  {
    slug: "crm",
    title: "CRM Management",
    desc: "Keep your customer data clean, organized, and actionable. Every lead tracked, every opportunity captured.",
    features: ["CRM data hygiene", "Pipeline management", "Lead tracking"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    desc: "Custom AI solutions that automate repetitive tasks and optimize your workflows for maximum efficiency.",
    features: ["Workflow automation", "AI chatbots", "Process optimization"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <Navbar />

      {/* Light hero */}
      <section className="relative overflow-hidden bg-[#f8fafc] px-5 pb-16 pt-36 md:pb-20 md:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(79,70,229,0.08),transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/4 h-[300px] w-[300px] rounded-full bg-violet-100/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm">
              <Image src="/logo.png" alt="" width={18} height={18} className="h-[18px] w-[18px]" aria-hidden />
              <span className="text-[13px] font-medium text-slate-600">
                Our services
              </span>
            </div>
            <h1 className="max-w-3xl font-sans text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 md:text-5xl lg:text-[3.25rem]">
              Operational support built for{" "}
              <span className="text-gradient">growing B2B teams.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-slate-600">
              From virtual assistance and customer support to dispatch, CRM,
              scheduling, and AI automation — we provide the operational backbone
              that lets you scale without the overhead.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-3">
              {["US & Canada clients", "Dedicated teams", "Human + AI hybrid"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-medium text-slate-600 shadow-sm"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service cards grid */}
      <section className="section-accent relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
              What we offer
            </p>
            <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Six core service lines
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.04}>
                <Link href={`/services/${service.slug}`} className="group block h-full">
                  <article className="card-light flex h-full flex-col rounded-2xl p-7 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-indigo-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 font-sans text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition-colors group-hover:bg-indigo-100">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M5 12h14m0 0-6-6m6 6-6 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-600">
                      {service.desc}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[12px] font-medium text-slate-600"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 flex items-center gap-2 text-[14px] font-medium text-indigo-600 transition-colors group-hover:text-indigo-700">
                      Learn more
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        <path
                          d="M5 12h14m0 0-6-6m6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </p>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we engage */}
      <section className="section-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
                How we engage
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Flexible models for every stage of growth
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
                Whether you need a single dedicated assistant or a full operations
                team across multiple functions, we structure engagements around
                your volume, tools, and goals.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="space-y-4">
                {[
                  "Dedicated team members trained on your processes",
                  "Shared support pools for seasonal or overflow volume",
                  "Hybrid human + AI workflows for repetitive tasks",
                  "Weekly reporting and continuous optimization",
                ].map((item) => (
                  <li
                    key={item}
                    className="card-light flex items-start gap-4 rounded-xl p-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100">
                      <svg className="h-3 w-3 text-indigo-600" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m5 13 4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[15px] text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
