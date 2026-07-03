"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const industries = [
  {
    name: "E-commerce",
    desc: "Order management, customer inquiries, returns processing, and inventory coordination for online stores.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path d="M4 8h2l3 14h14l3-10H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="22" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Logistics & Transportation",
    desc: "Dispatch coordination, route optimization, driver communication, and real-time shipment tracking.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <rect x="2" y="10" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 14h6l4 4v4h-10v-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="8" cy="24" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Agencies & Consultants",
    desc: "Client communication, project coordination, calendar management, and administrative support for service firms.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 12h24" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 12v16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "SMBs & Startups",
    desc: "Full operational support from virtual assistance to CRM management for growing small businesses.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path d="M16 4l12 8v16H4V12l12-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="12" y="18" width="8" height="10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Healthcare & Clinics",
    desc: "Appointment scheduling, patient follow-ups, insurance verification, and front-desk support.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 10v12M10 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Real Estate",
    desc: "Lead follow-up, showing coordination, CRM management, and client communication for agents and brokers.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path d="M3 28V14l13-10 13 10v14H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="12" y="18" width="8" height="10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function Industries() {
  return (
    <section id="industries" className="section-light relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="text-center">
            <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
              Industries we serve
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-sans text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Built for businesses{" "}
              <span className="text-gradient">like yours.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-slate-600">
              Whether you&apos;re managing deliveries, closing deals, or scaling
              an e-commerce empire — our solutions adapt to your industry.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="card-light group rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition-colors duration-300 group-hover:bg-indigo-100">
                    {ind.icon}
                  </span>
                </div>
                <h3 className="mt-5 font-sans text-lg font-semibold tracking-tight text-slate-900">
                  {ind.name}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                  {ind.desc}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
