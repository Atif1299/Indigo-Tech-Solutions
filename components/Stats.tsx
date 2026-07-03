"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Reveal from "./Reveal";

const stats = [
  { value: 50, suffix: "+", label: "Clients served globally" },
  { value: 40, suffix: "%", label: "Average cost reduction" },
  { value: 98, suffix: "%", label: "Client satisfaction rate" },
  { value: 24, suffix: "/7", label: "Support availability" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2200, bounce: 0 });
  const display = useTransform(spring, (v) =>
    Math.round(v).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  return (
    <span
      ref={ref}
      className="font-sans text-5xl font-semibold tracking-tight text-slate-900 md:text-6xl"
    >
      <motion.span>{display}</motion.span>
      <span className="text-indigo-600">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section id="results" className="section-accent-2 relative overflow-hidden py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="hairline mb-16" />
        <div className="grid gap-12 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div>
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-3 text-[14px] tracking-wide text-slate-600">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="hairline mt-16" />
      </div>
    </section>
  );
}
