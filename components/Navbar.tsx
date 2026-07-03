"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/#process" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const barCls = scrolled
    ? "bg-white/95 shadow-[0_4px_24px_rgba(15,23,42,0.08)] border-slate-200/90"
    : "bg-white/90 border-slate-200/70";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 backdrop-blur-md transition-all duration-500 md:px-6 ${barCls} mx-4 md:mx-auto`}
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-indigo-100">
            <Image
              src="/logo.png"
              alt="Indigo Tech Solutions"
              width={32}
              height={32}
              priority
              className="h-auto w-auto"
            />
          </span>
          <span className="font-sans text-lg font-semibold tracking-tight text-slate-900">
            <span className="hidden sm:inline">Indigo Tech Solutions</span>
            <span className="sm:hidden">ITS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="group relative text-[14px] tracking-wide text-slate-600 transition-colors duration-300 hover:text-slate-900"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-indigo-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="rounded-full bg-indigo-600 px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_16px_rgba(79,70,229,0.3)] transition-all duration-300 hover:bg-indigo-500"
          >
            Book a Free Consultation
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-slate-800 transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-slate-800 transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-4 mt-2 flex flex-col gap-1 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-lg backdrop-blur-md md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] text-slate-700 transition-colors hover:bg-slate-50"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-indigo-600 px-5 py-3 text-center text-[15px] font-medium text-white"
            >
              Book a Free Consultation
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
