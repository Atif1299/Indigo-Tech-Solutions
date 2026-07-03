"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, Suspense } from "react";
import dynamic from "next/dynamic";
import MagneticButton from "./MagneticButton";

const OperationsScene = dynamic(() => import("./OperationsScene"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl bg-slate-50 sm:aspect-[5/4] lg:aspect-[4/3]">
      <div className="h-8 w-8 animate-pulse rounded-lg bg-indigo-100" />
    </div>
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="hero-light relative overflow-hidden bg-[#f8fafc] px-5 pt-36 pb-16 md:pt-44 md:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(79,70,229,0.08),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-violet-100/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-indigo-100/50 blur-3xl"
      />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16"
      >
        <div className="text-center lg:text-left">
          <h1 className="font-sans text-[clamp(1.85rem,4.5vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-slate-900">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="block"
            >
              Reliable virtual support and AI automation for growing operations.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-slate-600 md:text-[16px] lg:mx-0"
          >
            Indigo Tech Solutions helps businesses manage support, scheduling,
            dispatch, CRM, lead follow-up, and repetitive workflows with a mix
            of trained human assistance and smart automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <MagneticButton href="/contact">
              Book a Free Consultation
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M5 12h14m0 0-6-6m6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
            <MagneticButton
              href="/services"
              variant="ghost"
              className="!border !border-slate-200 !bg-white !text-slate-700 shadow-sm hover:!border-indigo-300 hover:!text-indigo-700"
            >
              Explore Services
            </MagneticButton>
          </motion.div>
        </div>

        <Suspense fallback={null}>
          <OperationsScene />
        </Suspense>
      </motion.div>
    </section>
  );
}
