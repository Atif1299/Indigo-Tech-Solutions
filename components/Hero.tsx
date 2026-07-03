"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import PixelField from "./PixelField";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-20"
    >
      {/* Gradient mesh backdrop */}
      <motion.div aria-hidden style={{ y: yBg }} className="absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-violet-deep/40 blur-[140px]" />
        <div className="absolute left-[12%] top-[45%] h-[380px] w-[380px] rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute right-[8%] top-[30%] h-[420px] w-[420px] rounded-full bg-[#2e1065]/60 blur-[130px]" />
      </motion.div>

      <PixelField />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="glass mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[13px] tracking-wider text-muted">
            Answering calls across the US &amp; Canada, 24/7
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(3rem,8.5vw,6.5rem)] leading-[1.02] tracking-tight">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="block"
          >
            Your back office,
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
            className="text-gradient block italic"
          >
            running flawlessly.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease }}
          className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-muted md:text-lg"
        >
          Dexora handles dispatch, customer support, appointment scheduling and
          virtual assistance for service companies across the United States and
          Canada — so your team stays in the field, and your phones never go
          unanswered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="/contact">
            Book a discovery call
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12h14m0 0-6-6m6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MagneticButton>
          <MagneticButton href="/#services" variant="ghost">
            Explore services
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-12 w-7 items-start justify-center rounded-full border border-line p-2"
        >
          <div className="h-2 w-px bg-violet-soft" />
        </motion.div>
      </motion.div>
    </section>
  );
}
