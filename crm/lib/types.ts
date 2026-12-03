// Shared types for the CRM. Gmail and Customer 360 shapes are kept close to the
// real sources so the mock adapters can be swapped for live ones later.

export type Status =
  | "new" // nobody has picked it up
  | "ai_drafting" // orchestrator is running
  | "needs_info" // red flag: AI stopped and tagged a person
  | "in_review" // Gmail draft saved, reviewer tagged
  | "replied"; // a person sent the reply from Gmail

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  ai_drafting: "AI drafting",
  needs_info: "Needs info",
  in_review: "In review",
  replied: "Replied",
};

export interface TeamMember {
  id: string; // short handle used in @mentions
  name: string;
  role: string;
}

export interface EmailMessage {
  id: string;
  from: string; // display name
  fromEmail: string;
  outgoing: boolean; // sent by Prateek's mailbox
  sentAt: string; // ISO
  body: string;
  unread: boolean; // mirrors Gmail's UNREAD label; the CRM never changes it
  attachments?: string[];
}

export interface Thread {
  id: string; // Gmail thread id in live mode
  subject: string;
  labels: string[];
  member: { name: string; email: string; userId: string | null };
  messages: EmailMessage[];
  status: Status;
  assignee: string | null; // TeamMember.id
  crmTags: string[]; // our own tags, stored in the CRM only, never written to Gmail
  gmailDraftId: string | null;
}

export type ActivityKind = "comment" | "ai_request" | "ai_draft" | "ai_red_flag" | "status";

export interface Activity {
  id: string;
  threadId: string;
  at: string; // ISO
  author: string; // TeamMember.id or "ai"
  kind: ActivityKind;
  text: string;
  mentions: string[]; // TeamMember ids, "ai" for the AI
}

export interface AgentRunStep {
  agent: string;
  ms: number;
  inputTokens: number;
  outputTokens: number;
  note: string;
}

export interface Draft {
  threadId: string;
  createdAt: string;
  requestedBy: string;
  body: string;
  gmailDraftId: string;
  run: AgentRunStep[];
  costUsd: number;
}

// ---- Customer 360 (read-only view of the sheets) ----

export interface AllocationRow {
  group: string; // e.g. "Equity core", "Debt", "Gold & Silver", "Global"
  idealPct: number;
  snapshotPct: number;
}

export interface LumpsumMove {
  fromFund: string;
  action: "SELL" | "HOLD";
  reason: string;
  toFund: string | null;
  amount: number; // Rs
  mode: "LUMPSUM" | "SWP" | null;
}

export interface PlanSip {
  fund: string;
  category: string;
  amount: number; // Rs per month
}

export interface Holding {
  fund: string;
  category: string;
  currentValue: number;
  investedValue: number;
  xirr: number | null;
  exitLoad: number;
  stcg: number;
  ltcg: number;
  sips: { amount: number; external: boolean }[];
}

export interface Customer360 {
  userId: string;
  puUserId: string;
  file: string; // e.g. "C360-07"
  fetchDate: string | null; // last MF Central fetch, yyyy-mm-dd
  plan: {
    snapshotDate: string; // allocationSnapshotDate, ISO (shown in IST)
    createdAt: string;
    riskProfile: string;
    idealSipAmount: number | null; // null = skipped, app uses Rs 1,00,000
    allocation: AllocationRow[];
    sips: PlanSip[];
    lumpsum: LumpsumMove[];
    preferences: { global: string; goldSilver: string; emergency: string };
  } | null;
  idealFunds: { fund: string; category: string; idealPct: number }[];
  progress: { step: string; planValue: number | null; today: number | null; status: "Done" | "Partly" | "Not started" | "Can't tell" }[];
  submissions: { form: "Strategy" | "Preferences"; submittedAt: string; status: string; summary: string }[];
  notes: string[]; // reviewer notes worked out from the data (mismatches, netting, stale fetch)
  holdings: Holding[];
  lumpsumTool: { savedAt: string; amount: number; split: { fund: string; amount: number }[] } | null;
}

export interface SyncMeta {
  lastSuccess: string; // Meta!B1
  status: "OK" | "FAILED"; // Meta!B3
}
