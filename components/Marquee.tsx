const industries = [
  "HVAC",
  "Plumbing",
  "Towing & Recovery",
  "Moving Companies",
  "Electrical",
  "Cleaning Services",
  "Locksmiths",
  "Landscaping",
  "Garage Doors",
  "Pest Control",
  "Roofing",
  "Appliance Repair",
];

export default function Marquee() {
  const row = [...industries, ...industries];
  return (
    <section className="relative border-y border-line py-8">
      <p className="mb-6 text-center text-[12px] uppercase tracking-[0.3em] text-muted">
        Trusted by service companies in every trade
      </p>
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-14 will-change-transform">
          {row.map((name, i) => (
            <span
              key={i}
              className="flex items-center gap-14 whitespace-nowrap font-display text-2xl text-cream/40 transition-colors hover:text-cream/80"
            >
              {name}
              <span className="h-1.5 w-1.5 rounded-sm bg-violet/50" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
