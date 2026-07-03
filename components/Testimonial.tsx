import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="relative mx-auto max-w-4xl px-5 py-24 md:py-32">
      <Reveal>
        <figure className="relative text-center">
          <span
            aria-hidden
            className="font-display pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 text-[180px] leading-none text-violet/15"
          >
            &ldquo;
          </span>
          <blockquote className="font-display relative text-3xl leading-snug tracking-tight text-cream md:text-[2.6rem]">
            We stopped missing after-hours calls the week Dexora went live.
            They don&rsquo;t feel like an outsourced desk —{" "}
            <span className="text-gradient italic">
              they feel like the sharpest people in our office.
            </span>
          </blockquote>
          <figcaption className="mt-9">
            <p className="text-[15px] font-medium tracking-wide text-cream">
              Operations Director
            </p>
            <p className="mt-1 text-[13px] uppercase tracking-[0.25em] text-muted">
              HVAC company &mdash; Ontario, Canada
            </p>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
