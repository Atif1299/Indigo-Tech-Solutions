import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="section-white relative py-24 md:py-32">
      <div className="relative mx-auto max-w-4xl px-5">
        <Reveal>
          <figure className="relative text-center">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 font-sans text-[180px] font-semibold leading-none text-indigo-100"
            >
              &ldquo;
            </span>
            <blockquote className="relative font-sans text-2xl font-medium leading-snug tracking-tight text-slate-800 md:text-[2rem]">
              Indigo Tech Solutions transformed our customer support operations.
              Response times dropped by 60% and our team finally has bandwidth{" "}
              <span className="text-gradient">
                to focus on what matters most.
              </span>
            </blockquote>
            <figcaption className="mt-9">
              <p className="text-[15px] font-semibold tracking-wide text-slate-900">
                Operations Manager
              </p>
              <p className="mt-1 text-[13px] uppercase tracking-[0.25em] text-slate-500">
                E-commerce Company &mdash; New York, USA
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
