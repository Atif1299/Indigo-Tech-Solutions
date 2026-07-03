"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fieldCls =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 text-[15px] text-cream placeholder:text-muted/60 transition-all duration-300 focus:border-violet/60 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)]";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl p-8 md:p-10">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/20 blur-[80px]"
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
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet/15 ring-1 ring-violet/40">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="m5 13 4 4L19 7"
                  stroke="#c4b5fd"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="font-display mt-6 text-3xl tracking-tight text-cream">
              Message received.
            </h3>
            <p className="mt-3 max-w-sm text-muted">
              We&rsquo;ll get back to you within one business day with next
              steps and a proposed time for your discovery call.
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
                <label htmlFor="name" className="mb-2 block text-[13px] tracking-wide text-muted">
                  Full name
                </label>
                <input id="name" name="name" required placeholder="Jordan Miller" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="company" className="mb-2 block text-[13px] tracking-wide text-muted">
                  Company
                </label>
                <input id="company" name="company" required placeholder="Miller HVAC Ltd." className={fieldCls} />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-2 block text-[13px] tracking-wide text-muted">
                  Work email
                </label>
                <input id="email" name="email" type="email" required placeholder="jordan@millerhvac.com" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="service" className="mb-2 block text-[13px] tracking-wide text-muted">
                  What do you need?
                </label>
                <select id="service" name="service" defaultValue="" required className={`${fieldCls} appearance-none`}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Dispatch</option>
                  <option>Customer Support</option>
                  <option>Appointment Scheduling</option>
                  <option>Virtual Assistance</option>
                  <option>Full back-office coverage</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-[13px] tracking-wide text-muted">
                Tell us about your operation
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Trucks on the road, call volume, hours you need covered..."
                className={`${fieldCls} resize-none`}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              className="w-full rounded-xl bg-violet py-4 text-[15px] font-medium tracking-wide text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] transition-colors duration-300 hover:bg-[#7c4dff]"
            >
              Send message
            </motion.button>
            <p className="text-center text-[12px] text-muted/70">
              No spam, no obligation. Just a conversation about your back office.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
