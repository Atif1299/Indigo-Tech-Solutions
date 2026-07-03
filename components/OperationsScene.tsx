"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const statusCards = [
  { label: "New lead", color: "bg-indigo-500", delay: 0.5 },
  { label: "Call booked", color: "bg-violet-500", delay: 0.65 },
  { label: "Dispatch assigned", color: "bg-purple-500", delay: 0.8 },
  { label: "Ticket resolved", color: "bg-emerald-500", delay: 0.95 },
];

const avatars = [
  { initials: "AK", bg: "bg-indigo-100 text-indigo-700" },
  { initials: "JM", bg: "bg-violet-100 text-violet-700" },
  { initials: "SR", bg: "bg-purple-100 text-purple-700" },
];

function Panel({
  className = "",
  delay = 0,
  children,
  style,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -3, 0] }}
      transition={{
        opacity: { duration: 0.7, delay, ease },
        y: { duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay: delay + 0.7 },
      }}
      className={`hero-panel absolute rounded-xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export default function OperationsScene() {
  return (
    <div
      className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
      style={{ perspective: "1200px" }}
    >
      <div className="hero-workspace relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/3]">
        <div
          aria-hidden
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/40"
        />
        <div
          aria-hidden
          className="absolute inset-0 rounded-3xl opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(79,70,229,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Central dashboard */}
        <Panel
          delay={0.15}
          className="left-1/2 top-[8%] z-20 w-[72%] -translate-x-1/2 p-3 sm:p-4"
          style={{ transform: "translateX(-50%) translateZ(40px)" }}
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-[11px] font-medium text-slate-500 sm:text-xs">
                Operations dashboard
              </span>
            </div>
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Open tickets", value: "12", trend: "-3 today" },
              { label: "Calls today", value: "8", trend: "+2 booked" },
              { label: "Active jobs", value: "5", trend: "On route" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg bg-slate-50 px-2 py-2 sm:px-3 sm:py-2.5"
              >
                <p className="text-[9px] text-slate-400 sm:text-[10px]">{stat.label}</p>
                <p className="text-sm font-semibold text-slate-800 sm:text-base">
                  {stat.value}
                </p>
                <p className="text-[9px] text-indigo-600 sm:text-[10px]">{stat.trend}</p>
              </div>
            ))}
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
              initial={{ width: "0%" }}
              animate={{ width: "68%" }}
              transition={{ duration: 1.2, delay: 0.8, ease }}
            />
          </div>
        </Panel>

        {/* Support inbox */}
        <Panel
          delay={0.3}
          className="left-[2%] top-[38%] z-30 w-[38%] p-2.5 sm:left-[4%] sm:p-3"
          style={{ transform: "translateZ(60px)" }}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 sm:text-[11px]">
            Support inbox
          </p>
          {[
            { name: "Sarah M.", msg: "Need ETA for technician", unread: true },
            { name: "Mike R.", msg: "Invoice question", unread: false },
          ].map((item) => (
            <div
              key={item.name}
              className="mb-1.5 flex items-start gap-2 rounded-lg bg-slate-50 px-2 py-1.5 last:mb-0"
            >
              <span
                className={`hero-status-dot mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${item.unread ? "bg-indigo-500" : "bg-slate-300"}`}
              />
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium text-slate-700 sm:text-[11px]">
                  {item.name}
                </p>
                <p className="truncate text-[9px] text-slate-400 sm:text-[10px]">
                  {item.msg}
                </p>
              </div>
            </div>
          ))}
        </Panel>

        {/* Calendar */}
        <Panel
          delay={0.4}
          className="right-[2%] top-[32%] z-30 w-[34%] p-2.5 sm:right-[4%] sm:p-3"
          style={{ transform: "translateZ(50px)" }}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 sm:text-[11px]">
            Schedule
          </p>
          <div className="mb-2 flex gap-1">
            {["M", "T", "W", "T", "F"].map((d, i) => (
              <span
                key={`${d}-${i}`}
                className={`flex h-5 w-5 items-center justify-center rounded text-[8px] sm:h-6 sm:w-6 sm:text-[9px] ${i === 2 ? "bg-indigo-600 font-medium text-white" : "bg-slate-100 text-slate-500"}`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 px-2 py-1.5">
            <p className="text-[9px] font-medium text-indigo-700 sm:text-[10px]">
              2:00 PM — Site visit
            </p>
            <p className="text-[8px] text-indigo-500 sm:text-[9px]">Oakridge client</p>
          </div>
        </Panel>

        {/* Dispatch map */}
        <Panel
          delay={0.55}
          className="bottom-[18%] right-[2%] z-20 w-[42%] overflow-hidden p-2 sm:right-[4%] sm:p-2.5"
          style={{ transform: "translateZ(30px)" }}
        >
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400 sm:text-[11px]">
            Dispatch map
          </p>
          <div className="relative h-16 rounded-lg bg-slate-50 sm:h-20">
            <svg
              viewBox="0 0 120 60"
              className="h-full w-full"
              aria-hidden
            >
              <path
                d="M10 45 Q40 20 70 35 T110 15"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="2"
              />
              <motion.path
                d="M10 45 Q40 20 70 35 T110 15"
                fill="none"
                stroke="#4F46E5"
                strokeWidth="2"
                strokeLinecap="round"
                className="hero-route-line"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 1, ease }}
              />
              <circle cx="10" cy="45" r="3" fill="#4F46E5" />
              <circle cx="70" cy="35" r="3" fill="#7c3aed" />
              <circle cx="110" cy="15" r="3" fill="#4F46E5" />
            </svg>
            <span className="absolute bottom-1 left-2 text-[8px] text-slate-400 sm:text-[9px]">
              Route active
            </span>
          </div>
        </Panel>

        {/* CRM contact card */}
        <Panel
          delay={0.45}
          className="bottom-[22%] left-[2%] z-30 w-[36%] p-2.5 sm:left-[4%] sm:p-3"
          style={{ transform: "translateZ(55px)" }}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 sm:text-[11px]">
            CRM
          </p>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-semibold text-indigo-700 sm:h-8 sm:w-8 sm:text-xs">
              DL
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium text-slate-800 sm:text-[11px]">
                Dana Lewis
              </p>
              <p className="text-[9px] text-slate-400 sm:text-[10px]">Lead · Follow-up</p>
            </div>
          </div>
          <div className="mt-2 flex gap-1">
            <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] text-emerald-700 sm:text-[9px]">
              Qualified
            </span>
            <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[8px] text-indigo-700 sm:text-[9px]">
              HVAC
            </span>
          </div>
        </Panel>

        {/* Workflow nodes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute left-[28%] top-[62%] z-10 hidden sm:block"
          aria-hidden
        >
          <svg width="140" height="50" viewBox="0 0 140 50" className="overflow-visible">
            <motion.line
              x1="0"
              y1="25"
              x2="45"
              y2="25"
              stroke="#c7d2fe"
              strokeWidth="1.5"
              className="hero-workflow-line"
            />
            <motion.line
              x1="45"
              y1="25"
              x2="95"
              y2="25"
              stroke="#c7d2fe"
              strokeWidth="1.5"
              className="hero-workflow-line"
              style={{ animationDelay: "0.3s" }}
            />
            <motion.line
              x1="95"
              y1="25"
              x2="140"
              y2="25"
              stroke="#c7d2fe"
              strokeWidth="1.5"
              className="hero-workflow-line"
              style={{ animationDelay: "0.6s" }}
            />
            {[
              { x: 0, label: "Trigger" },
              { x: 45, label: "Assign" },
              { x: 95, label: "Notify" },
              { x: 130, label: "Done" },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y="15"
                  width="28"
                  height="20"
                  rx="4"
                  fill="white"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={node.x + 14}
                  y="28"
                  textAnchor="middle"
                  className="fill-slate-500 text-[7px]"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>

        {/* Team avatars */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease }}
          className="absolute right-[6%] top-[12%] z-40 flex -space-x-2"
        >
          {avatars.map((a) => (
            <div
              key={a.initials}
              className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[8px] font-semibold shadow-sm sm:h-7 sm:w-7 sm:text-[9px] ${a.bg}`}
            >
              {a.initials}
            </div>
          ))}
          <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[8px] font-medium text-slate-500 shadow-sm sm:h-7 sm:w-7 sm:text-[9px]">
            +2
          </div>
        </motion.div>

        {/* Status cards */}
        <div className="absolute bottom-[4%] left-1/2 z-40 flex w-[94%] -translate-x-1/2 flex-wrap justify-center gap-1.5 sm:gap-2">
          {statusCards.map((card) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: card.delay, ease }}
              className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-2 py-1 shadow-sm sm:px-2.5 sm:py-1.5"
            >
              <span
                className={`hero-status-dot h-1.5 w-1.5 rounded-full ${card.color}`}
              />
              <span className="whitespace-nowrap text-[9px] font-medium text-slate-600 sm:text-[10px]">
                {card.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
