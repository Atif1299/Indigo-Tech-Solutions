"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const problems = [
  {
    stat: "67%",
    label: "of small business owners work more than 40 hours weekly on administrative tasks alone.",
  },
  {
    stat: "$4,129",
    label: "is the average monthly cost of hiring a full-time admin in the US. Outsourcing costs 60% less.",
  },
  {
    stat: "23%",
    label: "of customer inquiries go unanswered within 24 hours, leading to lost revenue.",
  },
];

export default function Problem() {
  return (
    <section className="section-white relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
                The operational burden
              </p>
              <h2 className="mt-4 font-sans text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
                Growing businesses hit the same wall.
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-slate-600">
                You started your business to do what you love — not to spend
                endless hours on emails, scheduling, and customer support. But as
                you grow, these tasks consume more time, more energy, and more
                money.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
                Hiring locally is expensive. Training takes forever. And the good
                people you do find? They burn out managing the chaos.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 space-y-6">
                {problems.map((p, i) => (
                  <motion.div
                    key={i}
                    className="card-light flex gap-5 rounded-xl p-5"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="font-sans text-3xl font-semibold text-indigo-600 md:text-4xl">
                      {p.stat}
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-600">
                      {p.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative flex items-center">
            <Reveal delay={0.2}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-72 w-72 rounded-full bg-indigo-100 blur-[80px]"
                />
                <div className="card-light relative rounded-2xl p-8 md:p-10">
                  <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
                    A different approach
                  </p>
                  <h3 className="mt-4 font-sans text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                    What if your operations ran themselves?
                  </h3>
                  <ul className="mt-8 space-y-5">
                    {[
                      "Dedicated virtual assistants who know your business",
                      "24/7 customer support that sounds like you",
                      "AI automation that eliminates repetitive tasks",
                      "Scalable solutions that grow with you",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100">
                          <svg
                            className="h-3 w-3 text-indigo-600"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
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
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
