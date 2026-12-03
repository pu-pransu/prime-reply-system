// FICTIONAL Customer 360 data for the screens. Shapes follow the sheets
// (Mapping, Allocation, Holdings, Strategy, Preferences); values are invented.
import type { Customer360, SyncMeta } from "../types";

export const SYNC: SyncMeta = {
  lastSuccess: new Date(Date.now() - 2.5 * 3600_000).toISOString(),
  status: "OK",
};

const day = (daysAgo: number) => new Date(Date.now() - daysAgo * 86400_000).toISOString();

const aggressive = (userId: string, file: string): Customer360 => ({
  userId,
  puUserId: "PU-" + userId.slice(-4),
  file,
  fetchDate: day(5).slice(0, 10),
  plan: {
    snapshotDate: day(12),
    createdAt: day(12),
    riskProfile: "Aggressive",
    idealSipAmount: 50000,
    allocation: [
      { group: "Equity core", idealPct: 70, snapshotPct: 61 },
      { group: "Debt", idealPct: 10, snapshotPct: 8 },
      { group: "Gold & Silver", idealPct: 8, snapshotPct: 12 },
      { group: "Global", idealPct: 7, snapshotPct: 0 },
      { group: "Parking", idealPct: 5, snapshotPct: 19 },
    ],
    sips: [
      { fund: "Flexi cap fund A", category: "Flexi cap", amount: 20000 },
      { fund: "Large & mid cap fund B", category: "Large & mid cap", amount: 15000 },
      { fund: "Global fund E", category: "US equity FoF", amount: 10000 },
      { fund: "Short duration fund G", category: "Debt", amount: 5000 },
    ],
    lumpsum: [
      { fromFund: "Sectoral fund F", action: "SELL", reason: "Overlaps the core funds", toFund: "Flexi cap fund A", amount: 140000, mode: "LUMPSUM" },
      { fromFund: "Large & mid cap fund B", action: "HOLD", reason: "Exit load applies for 3 more months", toFund: null, amount: 0, mode: null },
      { fromFund: "Liquid fund D", action: "SELL", reason: "Parking above target", toFund: "Global fund E", amount: 70000, mode: "SWP" },
    ],
    preferences: { global: "Yes", goldSilver: "Yes", emergency: "Set aside separately" },
  },
  idealFunds: [
    { fund: "Flexi cap fund A", category: "Flexi cap", idealPct: 40 },
    { fund: "Large & mid cap fund B", category: "Large & mid cap", idealPct: 30 },
    { fund: "Short duration fund G", category: "Debt", idealPct: 10 },
    { fund: "Gold ETF FoF C", category: "Gold", idealPct: 8 },
    { fund: "Global fund E", category: "US equity FoF", idealPct: 7 },
    { fund: "Liquid fund D", category: "Parking", idealPct: 5 },
  ],
  progress: [
    { step: "Sell Sectoral fund F, move to Flexi cap fund A", planValue: 140000, today: 0, status: "Done" },
    { step: "Start Global fund E SIP", planValue: null, today: 0, status: "Not started" },
    { step: "Bring parking down to 5%", planValue: 191000, today: 95000, status: "Partly" },
    { step: "Hold Large & mid cap fund B", planValue: 302000, today: 310500, status: "Done" },
  ],
  submissions: [
    { form: "Strategy", submittedAt: day(14), status: "SUBMITTED", summary: "Aggressive · SIP 50,000" },
    { form: "Preferences", submittedAt: day(14), status: "SUBMITTED", summary: "Gold yes · Global yes · Emergency set aside" },
    { form: "Strategy", submittedAt: day(62), status: "INVALID", summary: "Replaced by a retake" },
  ],
  holdings: [
    { fund: "Flexi cap fund A", category: "Equity", currentValue: 482000, investedValue: 390000, xirr: 14.2, exitLoad: 0, stcg: 0, ltcg: 92000, sips: [{ amount: 20000, external: false }] },
    { fund: "Large & mid cap fund B", category: "Equity", currentValue: 310500, investedValue: 260000, xirr: 12.8, exitLoad: 1200, stcg: 18000, ltcg: 32500, sips: [{ amount: 15000, external: false }] },
    { fund: "Gold ETF FoF C", category: "Gold", currentValue: 122300, investedValue: 90000, xirr: 18.9, exitLoad: 0, stcg: 0, ltcg: 32300, sips: [{ amount: 5000, external: true }] },
    { fund: "Liquid fund D", category: "Parking", currentValue: 95000, investedValue: 89000, xirr: 6.9, exitLoad: 0, stcg: 6000, ltcg: 0, sips: [] },
  ],
  lumpsumTool: {
    savedAt: day(8),
    amount: 300000,
    split: [
      { fund: "Flexi cap fund A", amount: 150000 },
      { fund: "Global fund E", amount: 70000 },
      { fund: "Short duration fund G", amount: 80000 },
    ],
  },
  notes: [
    "Gold SIP (5,000, external) is running though the plan shows 0% for that fund: it is netted against parking, not a stop.",
    "Global fund E SIP is in the plan but not started.",
  ],
});

const skippedSip = (userId: string, file: string): Customer360 => {
  const base = aggressive(userId, file);
  return {
    ...base,
    plan: base.plan && { ...base.plan, riskProfile: "Moderate", idealSipAmount: null },
    notes: [
      "SIP step was skipped, so the plan uses the app default of Rs 1,00,000 a month.",
      "3 SIPs are running; the member wants to lower the total to about Rs 40,000.",
    ],
  };
};

const noPlan = (userId: string, file: string): Customer360 => ({
  ...aggressive(userId, file),
  plan: null,
  idealFunds: [],
  progress: [],
  notes: ["No valid plan yet: the latest Strategy row is NOT_INITIATED."],
});

// Keyed by the fictional User IDs in threads.ts.
export const C360: Record<string, Customer360> = {
  U0000A1F3: aggressive("U0000A1F3", "C360-04"),
  U0000B2C7: skippedSip("U0000B2C7", "C360-23"),
  U0000C4D9: aggressive("U0000C4D9", "C360-26"),
  U0000D5E2: aggressive("U0000D5E2", "C360-11"),
  U0000E6A4: aggressive("U0000E6A4", "C360-15"),
  U0000F7B1: noPlan("U0000F7B1", "C360-31"),
  U0000A9C2: aggressive("U0000A9C2", "C360-19"),
};

// Several accounts for one email (shown on the red-flag thread; never merged).
export const MULTI_MATCH: Record<string, { userId: string; summary: string }[]> = {
  "meera.iyer@example.com": [
    { userId: "U0000B7D1", summary: "Plan 18 Nov · Moderate · phone ends 41" },
    { userId: "U0000B7E8", summary: "Plan 20 Nov · Aggressive · phone ends 77" },
  ],
};
