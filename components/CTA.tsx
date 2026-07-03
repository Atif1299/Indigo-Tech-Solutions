import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-28 md:pb-36">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-violet-deep/60 via-ink-2 to-ink p-10 text-center md:p-20">
          <div
            aria-hidden
            className="absolute -top-24 left-1/2 h-[340px] w-[640px] -translate-x-1/2 rounded-full bg-violet/25 blur-[110px]"
          />
          {/* pixel corners echoing the logo */}
          <span aria-hidden className="absolute left-8 top-8 h-4 w-4 rounded-md bg-violet/40 animate-float" />
          <span aria-hidden className="absolute right-12 top-14 h-2.5 w-2.5 rounded-sm bg-violet-soft/40 animate-float" style={{ animationDelay: "1.4s" }} />
          <span aria-hidden className="absolute bottom-10 left-16 h-3 w-3 rounded-sm bg-violet-soft/30 animate-float" style={{ animationDelay: "2.2s" }} />
          <span aria-hidden className="absolute bottom-14 right-8 h-5 w-5 rounded-md bg-violet/30 animate-float" style={{ animationDelay: "0.8s" }} />

          <div className="relative">
            <h2 className="font-display mx-auto max-w-3xl text-4xl leading-tight tracking-tight md:text-6xl">
              Ready to stop losing calls{" "}
              <span className="text-gradient italic">and start booking them?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">
              Book a 20-minute discovery call. We&rsquo;ll map your current
              operation and show you exactly what Dexora would take off your
              plate — no pressure, no scripts.
            </p>
            <div className="mt-10">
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
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
