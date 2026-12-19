import { CheckCircle2, Eye, FileText, UserCheck } from "lucide-react";

/*
 * The one story the whole site tells: a single Cytron agent, hosted on our servers,
 * works inside the client's own tools in four moves. Shared by How it works,
 * the niche pages and Services so the wording never drifts apart.
 * Only claims the site already makes (read-only first, held for a person, logs).
 */
export const AGENT_LOOP = [
  { icon: Eye, t: "Watches", d: "Picks up new orders, calls, emails and invoices the moment they land in your tools." },
  { icon: CheckCircle2, t: "Checks", d: "Compares every detail against the rules you approved before it does anything." },
  { icon: UserCheck, t: "Asks", d: "Anything unusual or important is held for a person, with the reason written down." },
  { icon: FileText, t: "Acts and logs", d: "Does the routine work across your tools and records every step, so you can see what ran and why." },
];

export default function AgentLoop({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`} aria-label="What the Cytron agent does">
      {AGENT_LOOP.map(({ icon: Icon, t, d }, i) => (
        <li key={t} className="relative rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_10px_30px_-22px_rgba(17,24,39,.35)]">
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#3f37a2]"><Icon size={18} aria-hidden="true" /></span>
            <span className="text-xs font-semibold text-[#9CA3AF]">0{i + 1}</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[#111827]">{t}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#4B5563]">{d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Card that replaces stock photos on the niche pages: your tools → the agent → done. */
export function AgentFlowCard({ inputs, outputs }: { inputs: string[]; outputs: string[] }) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(63,55,162,.45)]">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">Your tools</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {inputs.map((x) => (
          <span key={x} className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-[13px] font-medium text-[#111827]">{x}</span>
        ))}
      </div>
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C7D2FE]" />
        <div className="rounded-2xl bg-[#3f37a2] px-4 py-2.5 text-center text-white shadow-[0_12px_30px_-12px_rgba(63,55,162,.8)]">
          <p className="text-[13px] font-semibold leading-tight">Cytron agent</p>
          <p className="text-[11px] leading-tight text-[#C7D2FE]">on our servers</p>
        </div>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C7D2FE]" />
      </div>
      <ul className="space-y-2">
        {outputs.map((x) => (
          <li key={x} className="flex items-center gap-2.5 text-[14.5px] text-[#111827]">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />{x}
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-xl bg-[#ECFDF5] px-3 py-2 text-[13px] font-medium text-[#047857]">Anything unusual waits for your OK.</p>
    </div>
  );
}
