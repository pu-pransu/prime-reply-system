import type { Thread } from "./types";

const IST = "Asia/Kolkata";

export const inr = (n: number | null | undefined) =>
  n === null || n === undefined ? "—" : n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const istDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { timeZone: IST, day: "numeric", month: "short", year: "numeric" });

export const istDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: IST, day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const istDay = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: IST });

/** Short "when" for lists: time today, "Yesterday", else a date. */
export function when(iso: string, now = new Date()): string {
  const d = new Date(iso);
  if (istDay(d) === istDay(now)) return d.toLocaleTimeString("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit" });
  const y = new Date(now.getTime() - 86400_000);
  if (istDay(d) === istDay(y)) return "Yesterday";
  return d.toLocaleDateString("en-IN", { timeZone: IST, day: "numeric", month: "short" });
}

export function age(iso: string, now = new Date()): string {
  const h = (now.getTime() - new Date(iso).getTime()) / 3600_000;
  if (h < 1) return "just now";
  if (h < 24) return `${Math.floor(h)} h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "1 day" : `${d} days`;
}

/** Derived facts the inbox and overview use. Plain code, no AI. */
export function meta(t: Thread, now = new Date()) {
  const last = t.messages[t.messages.length - 1];
  const memberMsgs = t.messages.filter((m) => !m.outgoing);
  const lastMember = memberMsgs[memberMsgs.length - 1] ?? last;
  const lastOut = [...t.messages].reverse().find((m) => m.outgoing);
  const pending = t.status !== "replied";
  const waitingH = (now.getTime() - new Date(lastMember.sentAt).getTime()) / 3600_000;
  return {
    last,
    lastMember,
    unread: t.messages.some((m) => m.unread),
    pending,
    // Pransu, 3 Dec: "older than a day" = 24 clock hours since the member's last message, not yet replied.
    old: pending && waitingH >= 24,
    newToday: istDay(new Date(t.messages[0].sentAt)) === istDay(now),
    repliedToday: !!lastOut && istDay(new Date(lastOut.sentAt)) === istDay(now) && !pending,
    waitingSince: lastMember.sentAt,
  };
}
