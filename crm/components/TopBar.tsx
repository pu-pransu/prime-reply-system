"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { TEAM } from "@/lib/mock/threads";

export function TopBar() {
  const { me, setMe, reset } = useStore();
  return (
    <>
      <header className="top">
        <Link href="/" className="brand">
          <span className="logo" aria-hidden="true">PR</span>
          Prime Replies
        </Link>
        <div className="me">
          <span>Mailbox: Prateek · read and draft only</span>
          <label htmlFor="me" className="sr">Signed in as</label>
          <select id="me" value={me} onChange={(e) => setMe(e.target.value)}>
            {TEAM.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </header>
      <div className="mockbar" role="note">
        Mock version: fictional members only, nothing reaches Gmail or the sheets. Changes stay in this browser.
        <button type="button" onClick={reset}>Reset mock data</button>
      </div>
    </>
  );
}
