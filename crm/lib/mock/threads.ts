// FICTIONAL mock data for building screens. No real customer appears here.
// Names, emails and IDs are invented; emails use example.com.
import type { Activity, Draft, TeamMember, Thread } from "../types";

// Times are relative to page load so the overview always has "today" and "older than a day" examples.
const NOW = Date.now();
const ago = (hours: number) => new Date(NOW - hours * 3600_000).toISOString();

export const CRM_TAGS = [
  "Answering · Pransu",
  "Answering · Amee",
  "Answering · Tom",
  "Senior check",
  "Plan question",
  "Identity check",
  "App issue",
  "Lumpsum",
  "Refund",
];

export const TEAM: TeamMember[] = [
  { id: "pransu", name: "Pransu", role: "Prime ops" },
  { id: "amee", name: "Amee", role: "Prime ops" },
  { id: "saurav", name: "Saurav", role: "Senior reviewer" },
  { id: "tom", name: "Tom", role: "App support" },
  { id: "aslam", name: "Aslam", role: "Global / GIFT ops" },
];

const PRATEEK = { from: "Prateek Jindal", fromEmail: "prateek@example.com", outgoing: true };

export const THREADS: Thread[] = [
  {
    id: "t-1001",
    crmTags: ["Plan question"],
    subject: "Why is my plan asking me to sell my small cap fund?",
    labels: ["Elite Prime Investor", "Prime/Plan"],
    member: { name: "Ananya Rao", email: "ananya.rao@example.com", userId: "U0000A1F3" },
    status: "new",
    assignee: null,
    gmailDraftId: null,
    messages: [
      {
        id: "m-1001-1",
        from: "Ananya Rao",
        fromEmail: "ananya.rao@example.com",
        outgoing: false,
        sentAt: ago(5),
        unread: true,
        body:
          "Hi Prateek,\n\nI got my Prime plan yesterday. It says to sell my small cap fund fully and move it to a flexi cap fund. I have held it for 3 years and it has done well. Why sell it now? Also, will I pay tax on this?\n\nThanks,\nAnanya",
      },
    ],
  },
  {
    id: "t-1002",
    crmTags: ["Answering · Amee"],
    subject: "SIP amount in plan vs what I can afford",
    labels: ["Elite Prime Investor", "Prime/SIP"],
    member: { name: "Vikram Shah", email: "vikram.shah@example.com", userId: "U0000B2C7" },
    status: "in_review",
    assignee: "amee",
    gmailDraftId: "r-mock-2002",
    messages: [
      {
        id: "m-1002-1",
        from: "Vikram Shah",
        fromEmail: "vikram.shah@example.com",
        outgoing: false,
        sentAt: ago(30),
        unread: false,
        body:
          "Hello,\n\nThe plan shows a monthly SIP of Rs 1,00,000 but I never entered that. I can do about Rs 40,000 a month. Can the plan be changed? And should I stop my existing SIPs first?\n\nRegards,\nVikram",
      },
    ],
  },
  {
    id: "t-1003",
    crmTags: ["Answering · Pransu", "Identity check"],
    subject: "Two accounts under same email?",
    labels: ["Elite Prime Investor", "Prime/Account"],
    member: { name: "Meera Iyer", email: "meera.iyer@example.com", userId: null },
    status: "needs_info",
    assignee: "pransu",
    gmailDraftId: null,
    messages: [
      {
        id: "m-1003-1",
        from: "Meera Iyer",
        fromEmail: "meera.iyer@example.com",
        outgoing: false,
        sentAt: ago(26),
        unread: true,
        body:
          "Hi team,\n\nMy husband and I both signed up and I think the plan I see is his, not mine. Can you check which plan is linked to my account?\n\nMeera",
      },
    ],
  },
  {
    id: "t-1004",
    crmTags: [],
    subject: "Re: Your Prime plan is ready",
    labels: ["Elite Prime Investor", "Prime/Plan"],
    member: { name: "Rohit Menon", email: "rohit.menon@example.com", userId: "U0000C4D9" },
    status: "replied",
    assignee: "pransu",
    gmailDraftId: null,
    messages: [
      {
        id: "m-1004-1",
        from: "Rohit Menon",
        fromEmail: "rohit.menon@example.com",
        outgoing: false,
        sentAt: ago(104),
        unread: false,
        body: "Hi Prateek, the plan has 9 funds. Isn't that too many for a Rs 12 lakh portfolio?\n\nRohit",
      },
      {
        ...PRATEEK,
        id: "m-1004-2",
        sentAt: ago(99),
        unread: false,
        body:
          "Hi Rohit,\n\nGood question. For a portfolio of your size we keep the fund count low on purpose; the plan consolidates you from 14 funds today to 9, and the next review brings that down further as older positions run out of exit load.\n\nBest,\nPrateek",
      },
      {
        id: "m-1004-3",
        from: "Rohit Menon",
        fromEmail: "rohit.menon@example.com",
        outgoing: false,
        sentAt: ago(98),
        unread: false,
        body: "Makes sense, thanks!",
      },
    ],
  },
  {
    id: "t-1005",
    crmTags: ["Answering · Tom", "App issue"],
    subject: "Global fund SIP not showing in app",
    labels: ["Elite Prime Investor", "Prime/Global"],
    member: { name: "Farhan Qureshi", email: "farhan.q@example.com", userId: "U0000D5E2" },
    status: "ai_drafting",
    assignee: "tom",
    gmailDraftId: null,
    messages: [
      {
        id: "m-1005-1",
        from: "Farhan Qureshi",
        fromEmail: "farhan.q@example.com",
        outgoing: false,
        sentAt: ago(7),
        unread: true,
        body:
          "Hi,\n\nI started the global SIP as per my plan last week but the app still shows 0% global. Attaching a screenshot. Did it go through?\n\nFarhan",
        attachments: ["screenshot.png"],
      },
    ],
  },
  {
    id: "t-1006",
    crmTags: ["Lumpsum"],
    subject: "Lumpsum of 8 lakh: where to put it?",
    labels: ["Elite Prime Investor", "Prime/Lumpsum"],
    member: { name: "Sneha Kulkarni", email: "sneha.k@example.com", userId: "U0000E6A4" },
    status: "new",
    assignee: null,
    gmailDraftId: null,
    messages: [
      {
        id: "m-1006-1",
        from: "Sneha Kulkarni",
        fromEmail: "sneha.k@example.com",
        outgoing: false,
        sentAt: ago(2),
        unread: true,
        body:
          "Dear Prateek,\n\nI have Rs 8 lakh from a bonus. The lumpsum tool suggests splitting it across 4 funds. Should I put it all at once or spread it? Also does this change my SIP plan?\n\nThanks,\nSneha",
      },
    ],
  },
  {
    id: "t-1007",
    crmTags: ["Answering · Tom", "Refund"],
    subject: "Cancel membership and refund",
    labels: ["Elite Prime Investor", "Prime/Account"],
    member: { name: "Arjun Desai", email: "arjun.desai@example.com", userId: "U0000F7B1" },
    status: "new",
    assignee: "tom",
    gmailDraftId: null,
    messages: [
      {
        id: "m-1007-1",
        from: "Arjun Desai",
        fromEmail: "arjun.desai@example.com",
        outgoing: false,
        sentAt: ago(47),
        unread: false,
        body: "Please cancel my Prime membership and refund the fee. I don't have time to follow the plan.\n\nArjun",
      },
    ],
  },
  {
    id: "t-1008",
    crmTags: ["Answering · Pransu", "Senior check"],
    subject: "Gold allocation 0% in my plan?",
    labels: ["Elite Prime Investor", "Prime/Plan"],
    member: { name: "Kavya Nair", email: "kavya.nair@example.com", userId: "U0000A9C2" },
    status: "in_review",
    assignee: "pransu",
    gmailDraftId: "r-mock-2008",
    messages: [
      {
        id: "m-1008-1",
        from: "Kavya Nair",
        fromEmail: "kavya.nair@example.com",
        outgoing: false,
        sentAt: ago(77),
        unread: false,
        body:
          "Hi Prateek,\n\nI said yes to gold in the questionnaire but the plan shows 0% for my gold fund. Should I stop my gold SIP?\n\nKavya",
      },
    ],
  },
];

export const ACTIVITY: Activity[] = [
  {
    id: "a-1",
    threadId: "t-1002",
    at: ago(29),
    author: "amee",
    kind: "ai_request",
    text: "@AI please draft. He wants to lower the SIP to 40k.",
    mentions: ["ai"],
  },
  {
    id: "a-2",
    threadId: "t-1002",
    at: ago(28.9),
    author: "ai",
    kind: "ai_draft",
    text: "Draft saved in Gmail. @Amee please review.",
    mentions: ["amee"],
  },
  {
    id: "a-3",
    threadId: "t-1003",
    at: ago(25),
    author: "pransu",
    kind: "ai_request",
    text: "@AI draft please",
    mentions: ["ai"],
  },
  {
    id: "a-4",
    threadId: "t-1003",
    at: ago(24.9),
    author: "ai",
    kind: "ai_red_flag",
    text:
      "Red flag, nothing drafted. @Pransu the sender's email matches 2 accounts in Mapping, so I can't tell whose plan she sees. Please confirm her User ID, then tag me again.",
    mentions: ["pransu"],
  },
  {
    id: "a-5",
    threadId: "t-1005",
    at: ago(6.5),
    author: "tom",
    kind: "ai_request",
    text: "@AI can you take this one? Screenshot attached by member.",
    mentions: ["ai"],
  },
  {
    id: "a-6",
    threadId: "t-1007",
    at: ago(46),
    author: "pransu",
    kind: "comment",
    text: "@Tom refunds are yours, can you handle?",
    mentions: ["tom"],
  },
  {
    id: "a-7",
    threadId: "t-1008",
    at: ago(76),
    author: "pransu",
    kind: "ai_request",
    text: "@AI draft",
    mentions: ["ai"],
  },
  {
    id: "a-8",
    threadId: "t-1008",
    at: ago(75.9),
    author: "ai",
    kind: "ai_draft",
    text: "Draft saved in Gmail. @Pransu please review.",
    mentions: ["pransu"],
  },
  {
    id: "a-9",
    threadId: "t-1008",
    at: ago(75.5),
    author: "pransu",
    kind: "comment",
    text: "@Saurav can you check the parking netting line before I send?",
    mentions: ["saurav"],
  },
];

export const DRAFTS: Draft[] = [
  {
    threadId: "t-1002",
    createdAt: ago(28.9),
    requestedBy: "amee",
    gmailDraftId: "r-mock-2002",
    costUsd: 0.41,
    body:
      "Hi Vikram,\n\nThanks for writing in. You're right that you didn't enter an SIP amount: when that step is skipped, the app uses Rs 1,00,000 a month as a starting point.\n\nYou can set Rs 40,000 by retaking the SIP step in the app, and the plan will be regenerated within 48 hours. Please keep your existing SIPs running until the new plan is ready; it will tell you which ones to keep.\n\nBest,\nPrateek",
    run: [
      { agent: "Orchestrator", ms: 900, inputTokens: 2100, outputTokens: 180, note: "Plan question: Advisory + Writer + Reviewer" },
      { agent: "Advisory", ms: 38000, inputTokens: 21000, outputTokens: 1400, note: "idealSipAmount empty, default 1L; 3 running SIPs" },
      { agent: "Writer", ms: 14000, inputTokens: 6200, outputTokens: 420, note: "KB SIP-03, PS-02" },
      { agent: "Reviewer", ms: 9000, inputTokens: 5800, outputTokens: 160, note: "PASS" },
    ],
  },
  {
    threadId: "t-1008",
    createdAt: ago(75.9),
    requestedBy: "pransu",
    gmailDraftId: "r-mock-2008",
    costUsd: 0.38,
    body:
      "Hi Kavya,\n\nPlease don't stop your gold SIP. The 0% you see is for your own gold fund inside the plan's parking bucket, and it is netted against the parking target, not an instruction to stop.\n\nYour gold preference is in the plan as a yes. Keep the SIP running as it is.\n\nBest,\nPrateek",
    run: [
      { agent: "Orchestrator", ms: 800, inputTokens: 2000, outputTokens: 150, note: "Plan question" },
      { agent: "Advisory", ms: 31000, inputTokens: 19500, outputTokens: 1200, note: "Gold pref yes; own gold fund in parking" },
      { agent: "Writer", ms: 12000, inputTokens: 5900, outputTokens: 380, note: "KB GS-04" },
      { agent: "Reviewer", ms: 8000, inputTokens: 5400, outputTokens: 120, note: "PASS" },
    ],
  },
];
