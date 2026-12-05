"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Calculator,
  CircleCheck,
  Database,
  FileText,
  GitCompare,
  Inbox,
  ListChecks,
  MapPin,
  Printer,
  Receipt,
  Scale,
  ScanText,
  Send,
  Server,
  ShieldCheck,
  ShoppingCart,
  Tag,
  TriangleAlert,
  User,
  UserSearch,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import type { BackofficeFlow } from "@/components/marketing/backoffice-flows";

const ICONS: Record<string, LucideIcon> = {
  inbox: Inbox,
  receipt: Receipt,
  "file-text": FileText,
  "shopping-cart": ShoppingCart,
  workflow: Workflow,
  "scan-text": ScanText,
  "user-search": UserSearch,
  database: Database,
  bell: Bell,
  "git-compare": GitCompare,
  calculator: Calculator,
  scale: Scale,
  "list-checks": ListChecks,
  "shield-check": ShieldCheck,
  "map-pin": MapPin,
  tag: Tag,
  printer: Printer,
  send: Send,
  "circle-check": CircleCheck,
  "triangle-alert": TriangleAlert,
  user: User,
  server: Server,
};

const FLOW_ICONS: Record<
  string,
  { trigger: string; steps: [string, string, string, string] }
> = {
  intake: { trigger: "inbox", steps: ["scan-text", "user-search", "database", "bell"] },
  invoice: { trigger: "receipt", steps: ["scan-text", "git-compare", "calculator", "scale"] },
  document: { trigger: "file-text", steps: ["scan-text", "list-checks", "shield-check", "database"] },
  fulfilment: { trigger: "shopping-cart", steps: ["map-pin", "tag", "printer", "send"] },
};

type IconKind = "tint" | "solid" | "ok" | "warn" | "person";

const ICON_WRAP: Record<IconKind, string> = {
  tint: "bg-[#EFEEFF] text-[#3F37A2]",
  solid: "bg-[#3F37A2] text-white",
  ok: "bg-[#ecfdf5] text-[#059669]",
  warn: "bg-[#fff7ed] text-[#d97706]",
  person: "bg-[#f1f5f9] text-[#475569]",
};

function FlowIcon({ name, kind }: { name: string; kind: IconKind }) {
  const Icon = ICONS[name] ?? FileText;
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${ICON_WRAP[kind]}`}
      aria-hidden
    >
      <Icon size={18} strokeWidth={1.85} />
    </span>
  );
}

function Label({ children }: { children: string }) {
  return (
    <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
      {children}
    </p>
  );
}

function Card({
  children,
  hub,
  dashed,
}: {
  children: React.ReactNode;
  hub?: boolean;
  dashed?: boolean;
}) {
  return (
    <div
      className={`rounded-xl bg-white p-3.5 ${
        hub
          ? "border-[1.5px] border-[#C9C5FF] shadow-[0_6px_22px_rgba(63,55,162,0.12)]"
          : dashed
            ? "border-[1.5px] border-dashed border-[#cbd5e1]"
            : "border border-[#e5e7eb] shadow-[0_3px_12px_rgba(15,18,34,0.05)]"
      }`}
    >
      {children}
    </div>
  );
}

function CardBody({
  icon,
  kind,
  title,
  sub,
  badge,
}: {
  icon: string;
  kind: IconKind;
  title: string;
  sub: string;
  badge?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <FlowIcon name={icon} kind={kind} />
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-snug text-[#0F1222]">{title}</p>
        <p className="mt-0.5 text-[14px] leading-snug text-[#64748b]">{sub}</p>
        {badge ? (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EFEEFF] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3F37A2]">
            <Server size={11} strokeWidth={2.2} aria-hidden />
            {badge}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Connector({ dashed }: { dashed?: boolean }) {
  return (
    <div className="flex flex-col items-center py-1.5" aria-hidden>
      <span
        className={`block h-5 w-0 ${
          dashed ? "border-l-[1.5px] border-dashed border-[#94a3b8]" : "border-l-[2px] border-[#3F37A2]"
        }`}
      />
      <span
        className={`block h-0 w-0 border-x-[5px] border-x-transparent border-t-[6px] ${
          dashed ? "border-t-[#94a3b8]" : "border-t-[#3F37A2]"
        }`}
      />
    </div>
  );
}

export default function FlowDiagramMobile({
  flow,
  className = "",
}: {
  flow: BackofficeFlow;
  className?: string;
}) {
  const reduced = useReducedMotionSafe();
  const icons = FLOW_ICONS[flow.id] ?? FLOW_ICONS.intake;
  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <article
      className={`relative overflow-hidden bg-white px-4 pb-5 pt-5 ${className}`.trim()}
      aria-label={`${flow.t1} to ${flow.t2}: Cytron back-office automation flow`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(#d9dbe3_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden
      />
      <div className="relative">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
          Back-office flow <span className="text-[#3F37A2]">{flow.n}</span>
        </p>
        <h3 className="mt-1.5 text-[22px] font-semibold leading-tight tracking-tight text-[#0F1222]">
          {flow.t1} <span className="text-[#3F37A2]">→ {flow.t2}</span>
        </h3>
        {flow.badge ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#F6F5FF] px-3 py-1 text-[13px] font-medium text-[#334155]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden />
            {flow.badge}
          </p>
        ) : null}

        <div className="mt-5">
          <motion.div {...appear(0)}>
            <Label>Trigger</Label>
            <Card>
              <CardBody icon={icons.trigger} kind="tint" title={flow.trigger.title} sub={flow.trigger.sub} />
            </Card>
          </motion.div>

          <Connector />

          <motion.div {...appear(0.08)}>
            <Label>Solution</Label>
            <Card hub>
              <CardBody
                icon="workflow"
                kind="solid"
                title="Cytron automation"
                sub="Custom code and AI"
                badge="On Cytron's server"
              />
            </Card>
          </motion.div>

          <Connector />

          <motion.div {...appear(0.16)}>
            <Label>What it does</Label>
            <div className="rounded-[18px] border border-[#e5e7eb] bg-[#F6F5FF] p-2.5">
              <ol className="flex flex-col gap-2">
                {flow.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-2.5 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5"
                  >
                    <span className="mt-0.5 w-6 shrink-0 text-[12px] font-semibold tabular-nums tracking-wide text-[#3F37A2]">
                      {`0${i + 1}`}
                    </span>
                    <FlowIcon name={icons.steps[i] ?? "scan-text"} kind="tint" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold leading-snug text-[#0F1222]">{step.title}</p>
                      <p className="mt-0.5 text-[14px] leading-snug text-[#64748b]">{step.sub}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          <Connector />

          <motion.div {...appear(0.24)}>
            <Label>Result</Label>
            <Card>
              <CardBody icon="circle-check" kind="ok" title={flow.result.title} sub={flow.result.sub} />
            </Card>
          </motion.div>

          <Connector dashed />

          <motion.div {...appear(0.32)}>
            <Label>Exception</Label>
            <Card dashed>
              <CardBody icon="triangle-alert" kind="warn" title="Out of the ordinary?" sub={flow.exception} />
            </Card>
          </motion.div>

          <Connector dashed />

          <motion.div {...appear(0.4)}>
            <Card>
              <CardBody icon="user" kind="person" title="Human review" sub={flow.human} />
            </Card>
          </motion.div>
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#64748b]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 bg-[#3F37A2]" aria-hidden />
            Automated
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-6 border-t-[1.5px] border-dashed border-[#94a3b8]" aria-hidden />
            Exception path
          </span>
        </p>
      </div>
    </article>
  );
}
