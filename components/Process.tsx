"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    title: "Discovery & analysis",
    desc: "We learn your business inside out — workflows, tools, pain points, and goals. This lets us design solutions that actually fit how you work.",
  },
  {
    num: "02",
    title: "Custom team setup",
    desc: "We assemble your dedicated team and train them on your processes, tools, and brand voice. They become an extension of your company.",
  },
  {
    num: "03",
    title: "Seamless integration",
    desc: "We integrate with your existing systems and start handling tasks gradually. You stay in control while we take work off your plate.",
  },
  {
    num: "04",
    title: "Optimize & scale",
    desc: "Weekly performance reviews and continuous improvement. As your needs grow, we scale our support to match your ambitions.",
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
    <section id="process" className="section-white relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
            How we work
          </p>
          <h2 className="mt-4 max-w-2xl font-sans text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            From first call to{" "}
            <span className="text-gradient">full integration.</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16 md:mt-20">
          <div className="absolute left-[19px] top-0 h-full w-px bg-slate-200 md:left-1/2">
            <motion.div
              style={{ height: lineH }}
              className="w-px bg-gradient-to-b from-indigo-600 to-indigo-400"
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
                    className={`absolute left-[7px] top-1 flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 ring-1 ring-indigo-200 md:top-2 ${
                      i % 2 === 0
                        ? "md:left-auto md:-right-3"
                        : "md:-left-3"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-sm bg-indigo-600" />
                  </span>
                  <div>
                    <span className="font-sans text-lg font-medium text-indigo-500">
                      {s.num}
                    </span>
                    <h3 className="mt-1 font-sans text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{s.desc}</p>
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
