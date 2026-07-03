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
  { value: 250000, suffix: "+", label: "Calls handled every year" },
  { value: 12, suffix: "s", label: "Average time to answer" },
  { value: 98, suffix: "%", label: "Booking accuracy rate" },
  { value: 24, suffix: "/7", label: "Live coverage, every day" },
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
    <span ref={ref} className="font-display text-5xl tracking-tight text-cream md:text-6xl">
      <motion.span>{display}</motion.span>
      <span className="text-violet-soft">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section id="results" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[460px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-deep/25 blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="hairline mb-16" />
        <div className="grid gap-12 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div>
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-3 text-[14px] tracking-wide text-muted">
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
