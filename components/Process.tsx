"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    title: "Deep-dive onboarding",
    desc: "We map your call flows, job types, service area and pricing in a structured two-week onboarding — then build your playbook around it.",
  },
  {
    num: "02",
    title: "A team trained as yours",
    desc: "Your dedicated pod learns your scripts, software and standards. They answer as your company, not as a call centre.",
  },
  {
    num: "03",
    title: "Go live, quietly",
    desc: "We shadow your existing operation, then take over gradually. Your customers never notice a handoff — only faster answers.",
  },
  {
    num: "04",
    title: "Measure and tighten",
    desc: "Weekly reporting on answer rates, booking rates and response times. We tune the operation the way you tune your crews.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.6"],
  });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative bg-ink-2 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.3em] text-violet-soft">
            How we work
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight md:text-6xl">
            From first call to <span className="text-gradient italic">full coverage.</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* progress spine */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-line md:left-1/2">
            <motion.div
              style={{ height: lineH }}
              className="w-px bg-gradient-to-b from-violet to-violet-soft shadow-[0_0_16px_rgba(139,92,246,0.6)]"
            />
          </div>

          <div className="space-y-14 md:space-y-24">
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={0.05}>
                <div
                  className={`relative flex gap-8 pl-14 md:w-1/2 md:pl-0 ${
                    i % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:ml-auto md:pl-16"
                  }`}
                >
                  <span
                    className={`absolute left-[7px] top-1 flex h-6 w-6 items-center justify-center rounded-lg bg-violet/20 ring-1 ring-violet/50 md:top-2 ${
                      i % 2 === 0
                        ? "md:left-auto md:-right-3"
                        : "md:-left-3"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-sm bg-violet-soft" />
                  </span>
                  <div>
                    <span className="font-display text-lg text-violet-soft/60">
                      {s.num}
                    </span>
                    <h3 className="mt-1 font-display text-3xl tracking-tight text-cream">
                      {s.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
