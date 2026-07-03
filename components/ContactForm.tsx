"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fieldCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-[15px] text-slate-900 placeholder:text-slate-400 transition-all duration-300 focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(79,70,229,0.12)]";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="card-light relative overflow-hidden rounded-3xl p-8 md:p-10">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-100 blur-[80px]"
      />
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 ring-1 ring-indigo-200">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="m5 13 4 4L19 7"
                  stroke="#4f46e5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="mt-6 font-sans text-2xl font-semibold tracking-tight text-slate-900">
              Message received.
            </h3>
            <p className="mt-3 max-w-sm text-slate-600">
              We&rsquo;ll get back to you within one business day with next
              steps and a proposed time for your consultation.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5 }}
            className="relative space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[13px] tracking-wide text-slate-600">
                  Full name
                </label>
                <input id="name" name="name" required placeholder="Your name" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="company" className="mb-2 block text-[13px] tracking-wide text-slate-600">
                  Company
                </label>
                <input id="company" name="company" required placeholder="Your company" className={fieldCls} />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-2 block text-[13px] tracking-wide text-slate-600">
                  Work email
                </label>
                <input id="email" name="email" type="email" required placeholder="you@company.com" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="service" className="mb-2 block text-[13px] tracking-wide text-slate-600">
                  What do you need?
                </label>
                <select id="service" name="service" defaultValue="" required className={`${fieldCls} appearance-none`}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Virtual Assistance</option>
                  <option>Customer Support</option>
                  <option>Scheduling & Calendar</option>
                  <option>Dispatch & Logistics</option>
                  <option>CRM Management</option>
                  <option>AI Automation</option>
                  <option>Multiple Services</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-[13px] tracking-wide text-slate-600">
                Tell us about your needs
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="What challenges are you facing? What tasks take up most of your time?"
                className={`${fieldCls} resize-none`}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-4 text-[15px] font-medium tracking-wide text-white shadow-[0_4px_20px_rgba(79,70,229,0.3)] transition-colors duration-300 hover:bg-indigo-500"
            >
              Send message
            </motion.button>
            <p className="text-center text-[12px] text-slate-500">
              Free consultation. No obligation. Let&rsquo;s explore how we can help.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
