"use client";

// Mock data store for v1 screens. Everything lives in the browser (memory plus
// localStorage) so the app can run as static files. The live version replaces
// this with server routes: Gmail for threads, Sheets for Customer 360, and a
// database for tags, statuses, comments and run logs.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Activity, Draft, Status, Thread } from "./types";
import { ACTIVITY, DRAFTS, TEAM, THREADS } from "./mock/threads";

interface State {
  threads: Thread[];
  activity: Activity[];
  drafts: Draft[];
}

interface Store extends State {
  me: string;
  setMe: (id: string) => void;
  addComment: (threadId: string, text: string) => void;
  toggleTag: (threadId: string, tag: string) => void;
  assign: (threadId: string, memberId: string | null) => void;
  reset: () => void;
}

const KEY = "prime-crm-mock-v1";
const Ctx = createContext<Store | null>(null);

const fresh = (): State => ({ threads: THREADS, activity: ACTIVITY, drafts: DRAFTS });

function load(): State | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as State) : null;
  } catch {
    return null;
  }
}

function save(s: State) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private window or storage blocked: the app still works in memory */
  }
}

export function parseMentions(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(/@([A-Za-z]+)/g)) {
    const h = m[1].toLowerCase();
    if (h === "ai") out.add("ai");
    else {
      const t = TEAM.find((p) => p.id === h || p.name.toLowerCase() === h);
      if (t) out.add(t.id);
    }
  }
  return [...out];
}

// What the mock orchestrator does when tagged. The live version calls the agents.
function mockRun(thread: Thread, requestedBy: string, note: string): { kind: "draft" | "flag"; text: string; draft?: Draft } {
  const nameOf = (id: string) => TEAM.find((p) => p.id === id)?.name ?? id;
  if (!thread.member.userId && !/U[0-9A-F]{8}/i.test(note)) {
    return {
      kind: "flag",
      text: `Red flag, nothing drafted. @${nameOf(requestedBy)} the sender's email matches more than one account, so I can't tell whose plan this is. Please confirm the User ID, then tag me again.`,
    };
  }
  const first = thread.member.name.split(" ")[0];
  const draft: Draft = {
    threadId: thread.id,
    createdAt: new Date().toISOString(),
    requestedBy,
    gmailDraftId: "r-mock-" + Math.random().toString(36).slice(2, 8),
    costUsd: 0.36,
    body: `Hi ${first},\n\nThanks for writing in. [Mock draft: in the live version the agents write this from the knowledge bank and the member's Customer 360.]\n\nBest,\nPrateek`,
    run: [
      { agent: "Orchestrator", ms: 900, inputTokens: 2100, outputTokens: 160, note: "Bank match checked; plan question" },
      { agent: "Advisory", ms: 30000, inputTokens: 19800, outputTokens: 1150, note: "Read Customer 360 for this member" },
      { agent: "Writer", ms: 12000, inputTokens: 6000, outputTokens: 400, note: "Voice + bank entries" },
      { agent: "Reviewer", ms: 8000, inputTokens: 5500, outputTokens: 120, note: "PASS" },
    ],
  };
  return { kind: "draft", text: `Draft saved in Gmail. @${nameOf(requestedBy)} please review.`, draft };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(fresh);
  const [me, setMeState] = useState("pransu");

  useEffect(() => {
    const s = load();
    if (s) setState(s);
    try {
      const m = window.localStorage.getItem(KEY + ":me");
      if (m) setMeState(m);
    } catch {}
  }, []);

  const update = useCallback((fn: (s: State) => State) => {
    setState((prev) => {
      const next = fn(prev);
      save(next);
      return next;
    });
  }, []);

  const setStatus = (s: State, threadId: string, status: Status): State => ({
    ...s,
    threads: s.threads.map((t) => (t.id === threadId ? { ...t, status } : t)),
  });

  const addComment = useCallback(
    (threadId: string, text: string) => {
      const mentions = parseMentions(text);
      const ai = mentions.includes("ai");
      const act: Activity = {
        id: "a-" + Date.now(),
        threadId,
        at: new Date().toISOString(),
        author: me,
        kind: ai ? "ai_request" : "comment",
        text,
        mentions,
      };
      update((s) => {
        let n = { ...s, activity: [...s.activity, act] };
        if (ai) n = setStatus(n, threadId, "ai_drafting");
        return n;
      });
      if (!ai) return;
      window.setTimeout(() => {
        update((s) => {
          const thread = s.threads.find((t) => t.id === threadId);
          if (!thread) return s;
          const r = mockRun(thread, me, text);
          const reply: Activity = {
            id: "a-" + Date.now() + "-ai",
            threadId,
            at: new Date().toISOString(),
            author: "ai",
            kind: r.kind === "flag" ? "ai_red_flag" : "ai_draft",
            text: r.text,
            mentions: [me],
          };
          let n: State = { ...s, activity: [...s.activity, reply] };
          if (r.draft) {
            n = { ...n, drafts: [...n.drafts.filter((d) => d.threadId !== threadId), r.draft] };
            n = {
              ...n,
              threads: n.threads.map((t) =>
                t.id === threadId ? { ...t, status: "in_review", gmailDraftId: r.draft!.gmailDraftId, assignee: t.assignee ?? me } : t,
              ),
            };
          } else {
            n = setStatus(n, threadId, "needs_info");
          }
          return n;
        });
      }, 2500);
    },
    [me, update],
  );

  const toggleTag = useCallback(
    (threadId: string, tag: string) =>
      update((s) => ({
        ...s,
        threads: s.threads.map((t) =>
          t.id !== threadId ? t : { ...t, crmTags: t.crmTags.includes(tag) ? t.crmTags.filter((x) => x !== tag) : [...t.crmTags, tag] },
        ),
      })),
    [update],
  );

  const assign = useCallback(
    (threadId: string, memberId: string | null) =>
      update((s) => ({ ...s, threads: s.threads.map((t) => (t.id === threadId ? { ...t, assignee: memberId } : t)) })),
    [update],
  );

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(KEY);
    } catch {}
    setState(fresh());
  }, []);

  const setMe = useCallback((id: string) => {
    setMeState(id);
    try {
      window.localStorage.setItem(KEY + ":me", id);
    } catch {}
  }, []);

  const value = useMemo(
    () => ({ ...state, me, setMe, addComment, toggleTag, assign, reset }),
    [state, me, setMe, addComment, toggleTag, assign, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
