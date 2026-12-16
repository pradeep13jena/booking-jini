import { PreviewFrame, StatRow } from "../blocks";
import { SYNC_PREVIEW } from "./data";

// Intro visual: one bulk rate change, synced to every channel
export function SyncPreview() {
  const { caption, from, to, action, channels, stats } = SYNC_PREVIEW;

  return (
    <PreviewFrame dark>
      <div className="rounded-2xl bg-white/5 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-white/60">{caption}</p>
            <p className="mt-1 font-heading text-xl font-semibold">
              {from} <span className="text-white/50">→</span> {to}
            </p>
          </div>
          <span className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">{action}</span>
        </div>

        <ul className="mt-4 space-y-2">
          {channels.map((channel) => (
            <li key={channel} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-3 text-sm sm:px-4">
              <span>{channel}</span>
              <span className="flex items-center gap-1.5 text-xs text-white/70">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Synced
              </span>
            </li>
          ))}
        </ul>
      </div>

      <StatRow dark stats={stats} className="mt-5" />
    </PreviewFrame>
  );
}
