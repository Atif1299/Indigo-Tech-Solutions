const capabilities = [
  "Virtual Assistance",
  "Dispatch Management",
  "Customer Support",
  "AI Automation",
  "CRM Management",
  "Scheduling & Calendar",
  "Appointment Scheduling",
  "Workflow Optimization",
  "E-commerce Support",
  "Email Management",
];

export default function Marquee() {
  const row = [...capabilities, ...capabilities];
  return (
    <section className="section-accent-2 relative border-y border-indigo-100 py-8">
      <p className="mb-6 text-center text-[12px] uppercase tracking-[0.3em] text-indigo-600/70">
        Comprehensive solutions for modern businesses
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
              className="flex items-center gap-14 whitespace-nowrap font-sans text-xl font-medium text-slate-700/60 transition-colors hover:text-indigo-700"
            >
              {name}
              <span
                className="h-1.5 w-1.5 rounded-sm bg-indigo-500/50"
                aria-hidden
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
