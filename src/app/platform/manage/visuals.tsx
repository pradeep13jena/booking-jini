import { cn } from "@/lib/utils";
import { PreviewFrame, StatRow } from "../blocks";
import { ARRIVALS, GROUPS, PMS_APP, TAPE_CHART, type ArrivalStatus } from "./data";

// Mockups for the Manage pillar. Static markup, sample data only.

const BAR_TONE = {
  primary: "bg-primary text-white",
  muted: "bg-white/25 text-white",
  light: "bg-[#FFA25C] text-[#1E0D01]",
} as const;

// Dark tape chart shown beside the pillar intro
export function TapeChartPreview() {
  return (
    <PreviewFrame dark>
      <div className="rounded-2xl bg-white/5 p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-white/70">{TAPE_CHART.title}</span>
          <span className="font-medium text-primary">{TAPE_CHART.occupancy}</span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {TAPE_CHART.rows.map((row) => (
            <li key={row.room} className="flex items-center gap-2 sm:gap-3">
              <span className="w-7 shrink-0 text-xs text-white/60">{row.room}</span>
              <span className="relative h-7 flex-1 rounded-md bg-white/5">
                <span
                  className={cn("absolute inset-y-0 flex items-center truncate rounded-md px-2.5 text-[11px] font-medium", BAR_TONE[row.tone])}
                  style={{ left: `${row.start}%`, width: `${row.width}%` }}
                >
                  {row.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] text-white/80">
          <span className="size-1.5 rounded-full bg-green-400" />
          {TAPE_CHART.audit}
        </p>
      </div>
      <StatRow dark stats={TAPE_CHART.stats} className="mt-6" />
    </PreviewFrame>
  );
}

const STATUS_TONE: Record<ArrivalStatus, string> = {
  arriving: "bg-[#FFF1E6] text-primary",
  "checked-in": "bg-green-50 text-green-700",
  "due-out": "bg-[#F7F3EF] text-[#1E0D01]/70",
  early: "bg-[#1E0D01] text-white",
};

// Today's arrivals board inside the front-desk spotlight
export function ArrivalsBoard() {
  return (
    <div className="rounded-3xl bg-white p-4 text-[#1E0D01] md:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Today · Wed 10 Dec</p>
        <span className="text-[11px] text-[#1E0D01]/50">Sample data</span>
      </div>
      <ul className="mt-3 divide-y divide-black/5">
        {ARRIVALS.map((guest) => (
          <li key={guest.name} className="grid grid-cols-[1fr_auto_auto] items-center gap-2 py-2.5 sm:gap-3">
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{guest.name}</span>
              <span className="block truncate text-[11px] text-[#1E0D01]/50">{guest.detail}</span>
            </span>
            <span className="text-xs font-medium">{guest.room}</span>
            <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap", STATUS_TONE[guest.tone])}>
              {guest.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#1E0D01] px-3.5 py-2 text-xs font-medium text-white">Check in Rao · Room 204</span>
        <span className="rounded-full border border-black/10 px-3.5 py-2 text-xs font-medium">Print registration card</span>
      </div>
    </div>
  );
}

// Property table for chains; scrolls inside its card on narrow screens
export function GroupDashboard() {
  const { table } = GROUPS;
  return (
    <div className="rounded-3xl bg-white p-4 text-[#1E0D01] md:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{table.title}</p>
        <span className="text-[11px] text-[#1E0D01]/50">Sample data</span>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="text-[10px] tracking-[0.12em] text-[#1E0D01]/50 uppercase">
              {table.columns.map((col, i) => (
                <th key={col} scope="col" className={cn("pb-2 font-medium", i > 0 && "text-right")}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-t border-black/5">
                {row.map((cell, i) => (
                  <td key={i} className={cn("py-2.5", i > 0 && "text-right tabular-nums")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-[#FFF1E6] font-semibold">
              {table.total.map((cell, i) => (
                <td
                  key={i}
                  className={cn("py-2.5", i === 0 && "rounded-l-lg pl-2", i > 0 && "text-right tabular-nums", i === 3 && "rounded-r-lg pr-2 text-primary")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------ PMS app screens ----------------------------- */

const { glance, billing, rates } = PMS_APP.phones;

export function GlanceScreen() {
  return (
    <div className="flex min-h-[360px] flex-col gap-2.5 text-xs">
      <p className="text-sm font-semibold">{glance.hotel}</p>
      <span className="self-start rounded-full bg-[#F7F3EF] px-2.5 py-1 text-[10px] font-medium">{glance.tabs.join(" · ")}</span>
      {glance.rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between rounded-lg bg-[#F7F3EF] px-3 py-2.5">
          <span className="text-[#1E0D01]/70">{row.label}</span>
          <span className="font-semibold">{row.value}</span>
        </div>
      ))}
      <div className="mt-auto rounded-xl bg-[#1E0D01] px-3 py-3 text-white">
        <p className="text-[10px] text-white/60">{glance.revenue.label}</p>
        <p className="mt-0.5 font-heading text-2xl font-semibold">{glance.revenue.value}</p>
      </div>
    </div>
  );
}

export function BillingScreen() {
  return (
    <div className="flex min-h-[360px] flex-col gap-2 text-xs">
      <p className="text-sm font-semibold">{billing.heading}</p>
      <p className="text-[10px] text-[#1E0D01]/50">{billing.subheading}</p>
      <ul className="mt-1 divide-y divide-black/5">
        {billing.lines.map((line) => (
          <li key={line.label} className="flex justify-between py-2.5">
            <span className="text-[#1E0D01]/70">{line.label}</span>
            <span className="tabular-nums">{line.value}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between rounded-lg bg-[#FFF1E6] px-3 py-2.5 font-semibold">
        <span>{billing.balance.label}</span>
        <span className="text-primary tabular-nums">{billing.balance.value}</span>
      </div>
      <span className="mt-auto rounded-full bg-primary py-2.5 text-center text-xs font-semibold text-white">{billing.cta}</span>
    </div>
  );
}

export function RatesScreen() {
  return (
    <div className="flex min-h-[360px] flex-col gap-2 text-xs">
      <p className="text-sm font-semibold">{rates.heading}</p>
      <p className="text-[10px] text-[#1E0D01]/50">{rates.subheading}</p>
      <ul className="mt-1 space-y-2">
        {rates.days.map((d) => (
          <li
            key={d.day}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2.5",
              d.highlight ? "border border-primary/30 bg-[#FFF1E6]" : "bg-[#F7F3EF]"
            )}
          >
            <span className="font-medium">{d.day}</span>
            <span className="font-semibold tabular-nums">{d.rate}</span>
            <span className={cn("text-[10px]", d.highlight ? "text-primary" : "text-[#1E0D01]/50")}>{d.left}</span>
          </li>
        ))}
      </ul>
      <span className="mt-auto rounded-full bg-[#1E0D01] py-2.5 text-center text-xs font-semibold text-white">{rates.cta}</span>
    </div>
  );
}
