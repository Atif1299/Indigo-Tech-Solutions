import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="section-dark relative overflow-hidden border-b border-white/10 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[640px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[110px]"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-sans text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            Ready to scale your operations{" "}
            <span className="text-gradient-light">
              without the growing pains?
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-indigo-100/80">
            Book a free consultation. We&rsquo;ll analyze your current
            workflows and show you exactly how we can help you save time,
            reduce costs, and grow efficiently.
          </p>
          <div className="mt-10">
            <MagneticButton href="/contact">
              Book a Free Consultation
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
