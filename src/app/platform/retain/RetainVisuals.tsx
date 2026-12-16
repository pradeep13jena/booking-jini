import { LuCheck } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { PreviewFrame, StatRow } from "../blocks";
import { MESSAGE_SCHEDULE, PROFILE_PREVIEW, type MessageStatus } from "./data";

// Intro visual: one repeat guest's profile
export function GuestProfilePreview() {
  const p = PROFILE_PREVIEW;
  return (
    <PreviewFrame>
      <div className="rounded-2xl bg-[#F7F3EF] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1E6] text-xs font-semibold text-primary">
              {p.initials}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{p.name}</span>
              <span className="block truncate text-[11px] text-[#1E0D01]/60">{p.caption}</span>
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[#FFF1E6] px-2.5 py-1 text-[11px] font-medium text-primary">{p.badge}</span>
        </div>
        <dl className="mt-3 grid grid-cols-3 gap-2">
          {p.cells.map((cell) => (
            <div key={cell.label} className="min-w-0 rounded-xl bg-white p-2.5 sm:p-3">
              <dt className="text-[11px] text-[#1E0D01]/60">{cell.label}</dt>
              <dd className="mt-1 text-sm font-semibold md:text-base">{cell.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <StatRow stats={p.stats} className="mt-5" />
    </PreviewFrame>
  );
}

const STATUS_STYLE: Record<MessageStatus, string> = {
  Sent: "bg-[#E8F7EE] text-[#1F8A4C]",
  Next: "bg-[#1E0D01] text-white",
  Scheduled: "bg-[#F7F3EF] text-[#1E0D01]/70",
};

// Automated message timeline for one stay; stacks channel + status on small screens
export function MessageSchedule() {
  const s = MESSAGE_SCHEDULE;
  return (
    <div className="rounded-3xl bg-white p-4 text-[#1E0D01] shadow-[0_20px_60px_rgba(30,13,1,0.08)] md:p-5">
      <div className="flex items-center justify-between gap-3 pb-3">
        <p className="text-sm font-semibold">{s.title}</p>
        <span className="shrink-0 text-[11px] text-[#1E0D01]/60">Sample data</span>
      </div>
      <ul>
        {s.rows.map((row) => (
          <li
            key={row.title}
            className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-t border-black/5 py-3 sm:grid-cols-[5.5rem_1fr_auto_auto]"
          >
            <span className="text-[11px] text-[#1E0D01]/60">{row.when}</span>
            <span className="min-w-0">
              <span className="block text-sm font-medium">{row.title}</span>
              <span className="block text-[11px] text-[#1E0D01]/60">{row.detail}</span>
            </span>
            <span className="hidden text-[11px] text-[#1E0D01]/60 sm:block">{row.channel}</span>
            <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", STATUS_STYLE[row.status])}>{row.status}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 flex items-start gap-2 rounded-xl bg-[#FFF1E6] px-3 py-2.5 text-xs text-[#1E0D01]/80">
        <LuCheck aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={3} />
        {s.footnote}
      </p>
    </div>
  );
}
