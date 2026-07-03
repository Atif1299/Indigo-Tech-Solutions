"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Reveal from "./Reveal";

const services = [
  {
    num: "01",
    title: "Virtual Assistance",
    slug: "virtual-assistance",
    desc: "Dedicated assistants who handle your administrative tasks, data entry, email management, and day-to-day operations — so you can focus on growth.",
    points: ["Administrative support", "Email & inbox management", "Data entry & research"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="11" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 27a10 10 0 0 1 20 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="m23 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Customer Support",
    slug: "customer-support",
    desc: "Professional customer support that represents your brand perfectly. Phone, chat, and email support that keeps your customers happy and coming back.",
    points: ["Phone, chat & email", "Order management", "Returns & refunds"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <path d="M6 21v-8a10 10 0 0 1 20 0v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="3.5" y="17" width="5" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="23.5" y="17" width="5" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M26 25v1a3 3 0 0 1-3 3h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Scheduling & Calendar",
    slug: "scheduling",
    desc: "Seamless appointment scheduling that keeps your calendar full and organized. Automated reminders, follow-ups, and no-show recovery built in.",
    points: ["Calendar management", "Appointment booking", "Automated reminders"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <rect x="4" y="6" width="24" height="22" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 12h24M10 3v6M22 3v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="m12 20 3 3 5.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Dispatch & Logistics",
    slug: "dispatch",
    desc: "Expert dispatchers who coordinate your fleet, optimize routes, and keep operations running smoothly. Real-time tracking and communication.",
    points: ["Fleet coordination", "Route optimization", "Real-time tracking"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 9v7l5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "CRM Management",
    slug: "crm",
    desc: "Keep your customer data clean, organized, and actionable. We manage your CRM so every lead is tracked and every opportunity is captured.",
    points: ["Data hygiene", "Pipeline management", "Contact organization"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 12h24M12 12v16" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        <circle cx="8" cy="18" r="1.5" fill="currentColor" />
        <circle cx="8" cy="24" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "AI Automation",
    slug: "ai-automation",
    desc: "Custom AI solutions that automate repetitive tasks and optimize your workflows. From chatbots to process automation, we build what you need.",
    points: ["Workflow automation", "AI chatbots", "Process optimization"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 6v4M16 22v4M6 16h4M22 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

function Card({ s, i }: { s: (typeof services)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <Reveal delay={i * 0.05}>
      <Link href={`/services/${s.slug}`}>
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="card-light group relative h-full cursor-pointer overflow-hidden rounded-2xl p-6 md:p-8"
          style={
            {
              "--mx": "50%",
              "--my": "50%",
            } as React.CSSProperties
          }
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(420px circle at var(--mx) var(--my), rgba(79,70,229,0.08), transparent 65%)",
            }}
          />
          <div className="relative">
            <div className="mb-6 flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition-all duration-500 group-hover:bg-indigo-100">
                {s.icon}
              </span>
              <span className="font-sans text-3xl font-semibold text-slate-200 transition-colors duration-500 group-hover:text-indigo-200">
                {s.num}
              </span>
            </div>
            <h3 className="font-sans text-xl font-semibold tracking-tight text-slate-900">
              {s.title}
            </h3>
            <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-slate-600">
              {s.desc}
            </p>
            <ul className="mt-5 space-y-2">
              {s.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2.5 text-[13px] text-slate-600"
                >
                  <span className="h-1 w-1 rounded-full bg-indigo-500" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 text-[14px] font-medium text-indigo-600 transition-colors group-hover:text-indigo-700">
              Learn more
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-accent relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
            What we do
          </p>
          <h2 className="mt-4 max-w-2xl font-sans text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Comprehensive support solutions{" "}
            <span className="text-gradient">for growing businesses.</span>
          </h2>
          <p className="mt-5 max-w-xl text-slate-600">
            From virtual assistance to AI automation, we provide the operational
            backbone that lets you focus on what you do best.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Card key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
