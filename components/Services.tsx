"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const services = [
  {
    num: "01",
    title: "Dispatch",
    desc: "Live dispatchers who route your crews, track jobs in real time and keep drivers moving — day, night and weekends. No missed jobs, no radio silence.",
    points: ["24/7 live coverage", "GPS & job-board management", "Driver coordination"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <path d="M16 3l4 8 8.5 1.2-6.2 6 1.5 8.4L16 22.6l-7.8 4 1.5-8.4-6.2-6L12 11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0" />
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 9v7l5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Customer Support",
    desc: "North-American-hours phone, chat and email support that sounds like your own front desk. Trained on your scripts, your tone, your promise to customers.",
    points: ["Phone, chat & email", "Brand-matched scripts", "Escalation handling"],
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
    title: "Appointment Scheduling",
    desc: "Every inbound call becomes a booked, confirmed appointment on your calendar. We handle reschedules, reminders and no-show recovery automatically.",
    points: ["Calendar management", "Confirmations & reminders", "No-show recovery"],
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
    title: "Virtual Assistance",
    desc: "Dedicated assistants who own your invoicing, data entry, CRM hygiene and follow-ups — the quiet work that keeps a service business profitable.",
    points: ["Invoicing & billing", "CRM & data entry", "Follow-up sequences"],
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="11" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 27a10 10 0 0 1 20 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="m23 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="currentColor" />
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
    <Reveal delay={i * 0.08}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group relative h-full overflow-hidden rounded-3xl glass p-8 md:p-10"
        style={
          {
            "--mx": "50%",
            "--my": "50%",
          } as React.CSSProperties
        }
      >
        {/* cursor-tracking glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx) var(--my), rgba(139,92,246,0.14), transparent 65%)",
          }}
        />
        <div className="relative">
          <div className="mb-8 flex items-start justify-between">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet/10 text-violet-soft ring-1 ring-violet/20 transition-all duration-500 group-hover:bg-violet/20 group-hover:text-cream">
              {s.icon}
            </span>
            <span className="font-display text-5xl text-cream/10 transition-colors duration-500 group-hover:text-violet/30">
              {s.num}
            </span>
          </div>
          <h3 className="font-display text-3xl tracking-tight text-cream">
            {s.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{s.desc}</p>
          <ul className="mt-7 space-y-2.5">
            {s.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[14px] text-cream/70">
                <span className="h-1.5 w-1.5 rounded-sm bg-violet" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-5 py-28 md:py-36">
      <Reveal>
        <p className="text-[12px] uppercase tracking-[0.3em] text-violet-soft">
          What we run for you
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight md:text-6xl">
          Four operations. <span className="text-gradient italic">One seamless team.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 md:gap-6">
        {services.map((s, i) => (
          <Card key={s.title} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}
