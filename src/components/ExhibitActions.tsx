"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function ExhibitActions({ exhibitId, slug, signedIn, saved, voted, votes, compact }: {
  exhibitId: string; slug: string; signedIn: boolean; saved: boolean; voted: boolean; votes: number; compact?: boolean;
}) {
  const router = useRouter();
  const [state, setState] = useState({ saved, voted, votes });
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);

  async function toggle(kind: "save" | "vote") {
    if (!signedIn) {
      router.push("/signin?next=" + encodeURIComponent("/exhibit/" + slug));
      return;
    }
    setBusy(kind);
    try {
      const res = await fetch("/api/" + kind, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ exhibitId }) });
      if (res.status === 401) { router.push("/signin?next=" + encodeURIComponent("/exhibit/" + slug)); return; }
      const data = await res.json();
      if (res.ok) {
        setState((s) => kind === "save" ? { ...s, saved: data.saved } : { ...s, voted: data.voted, votes: data.votes });
        start(() => router.refresh());
      }
    } finally { setBusy(null); }
  }

  return (
    <div className={"actions" + (compact ? " compact" : "")}>
      <button type="button" className={"btn vote" + (state.voted ? " on" : "")} onClick={() => toggle("vote")} disabled={busy === "vote" || pending} aria-pressed={state.voted} title={signedIn ? "Upvote" : "Sign in to vote"}>
        <span aria-hidden>▲</span> {state.votes}
      </button>
      <button type="button" className={"btn" + (state.saved ? " on" : "")} onClick={() => toggle("save")} disabled={busy === "save" || pending} aria-pressed={state.saved}>
        {state.saved ? "★ In my collection" : "☆ Save"}
      </button>
    </div>
  );
}

