"use client";

// /gift/claim#g=<giftId>&t=<token>: where the gift email's button lands.
// Shows who the gift is from and their note, asks the recipient to sign in
// or make a free account, then claims Premium onto that account. The link
// is kept in sessionStorage so it survives the trip through /signup.

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firebase";
import { getSiteTigerAsset } from "@/lib/tigerAssets";
import { parseGiftFragment } from "@/lib/gift";

const STORE_KEY = "tt-gift-claim";
const btn = "inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-lg font-bold transition-colors disabled:opacity-60";
const primary = `${btn} bg-orange-500 hover:bg-orange-600 text-white shadow-sm`;
const secondary = `${btn} border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-50 hover:bg-gray-50 dark:hover:bg-gray-800`;

type Link_ = { giftId: string; token: string };
type Preview = { status: string; fromName: string; recipientName: string; message: string };
type Outcome = "claimed" | "already_yours" | "already_premium" | "claimed_by_other" | "refunded" | "not_found" | "error";

function readLink(): Link_ | null {
  const fromHash = parseGiftFragment(window.location.hash);
  if (fromHash) {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(fromHash));
    // Keep the token out of the address bar (and anything that copies it).
    history.replaceState(null, "", window.location.pathname);
    return fromHash;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) ?? "null");
    return saved && typeof saved.giftId === "string" && typeof saved.token === "string" ? saved : null;
  } catch {
    return null;
  }
}

export default function ClaimGiftPage() {
  const { user, loading, logout } = useAuth();
  const [link, setLink] = useState<Link_ | null | undefined>(undefined);
  const [preview, setPreview] = useState<Preview | null | undefined>(undefined);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const l = readLink();
    setLink(l);
    if (!l) return setPreview(null);
    fetch("/api/gift/info", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(l) })
      .then((r) => (r.ok ? r.json() : null))
      .then((p) => setPreview(p))
      .catch(() => setPreview(null));
  }, []);

  const act = useCallback(async (action?: "refund") => {
    if (!link || !auth.currentUser) return;
    setBusy(true);
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch("/api/gift/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...link, ...(action && { action }) }),
      });
      const data = await res.json().catch(() => ({}));
      const o = (data.outcome ?? "error") as Outcome;
      setOutcome(o);
      if (o === "claimed" || o === "already_yours" || o === "refunded") sessionStorage.removeItem(STORE_KEY);
    } catch {
      setOutcome("error");
    } finally {
      setBusy(false);
    }
  }, [link]);

  const from = preview?.fromName ?? "Someone";
  const shell = (body: React.ReactNode, expression: 1 | 2 | 4 = 1) => (
    <main className="mx-auto w-full max-w-md px-4 py-10 sm:py-14 text-center">
      <Image src={getSiteTigerAsset(expression)} alt="Tigertest tiger" width={104} height={104} className="mx-auto" priority />
      {body}
    </main>
  );
  const h1 = "mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50";
  const para = "mt-4 text-gray-700 dark:text-gray-200 leading-relaxed";

  if (link === undefined || preview === undefined || loading) {
    return shell(<p className={para}>Opening your gift…</p>);
  }
  if (!link || !preview) {
    return shell(<>
      <h1 className={h1}>We couldn&apos;t find that gift</h1>
      <p className={para}>Open the link from the gift email again, on this device. If it still doesn&apos;t work, reply to the email and we&apos;ll sort it out.</p>
    </>, 4);
  }

  if (outcome === "claimed" || outcome === "already_yours") {
    return shell(<>
      <h1 className={h1}>Premium is yours!</h1>
      <p className={para}>
        It&apos;s on your account{user?.email ? <> (<strong>{user.email}</strong>)</> : null}, on every device you sign in on.
        Say thanks to {from}!
      </p>
      {/* A full load, so the account (and Premium) is read fresh. */}
      <button type="button" onClick={() => window.location.assign("/")} className={`${primary} mt-7`}>Start practicing</button>
    </>, 2);
  }
  if (outcome === "refunded" || preview.status === "refunded") {
    return shell(<>
      <h1 className={h1}>Gift refunded</h1>
      <p className={para}>This gift was turned down because the account already had Premium, and {from} has been refunded in full.</p>
      <Link href="/" className={`${secondary} mt-7`}>Go to Tigertest</Link>
    </>);
  }
  if (outcome === "claimed_by_other" || (preview.status === "claimed" && !outcome)) {
    return shell(<>
      <h1 className={h1}>This gift has been claimed</h1>
      <p className={para}>
        Premium from this gift is already on a Tigertest account. If that was you, sign in with that account and it&apos;s there.
      </p>
      {user && <button type="button" onClick={() => void logout()} className={`${secondary} mt-7`}>Sign in with a different account</button>}
      {!user && <Link href="/login?redirect=%2Fgift%2Fclaim" className={`${primary} mt-7`}>Sign in</Link>}
    </>, 4);
  }
  if (outcome === "already_premium") {
    return shell(<>
      <h1 className={h1}>You already have Premium</h1>
      <p className={para}>
        <strong>{user?.email}</strong> already has Tigertest Premium, so there&apos;s nothing to add. You can turn the gift down and
        we&apos;ll refund {from} in full, or claim it on a different account.
      </p>
      <div className="mt-7 space-y-3">
        <button type="button" disabled={busy} onClick={() => void act("refund")} className={primary}>
          {busy ? "Refunding…" : `Turn it down and refund ${from}`}
        </button>
        <button type="button" disabled={busy} onClick={() => { setOutcome(null); void logout(); }} className={secondary}>
          Use a different account
        </button>
      </div>
    </>);
  }

  return shell(<>
    <h1 className={h1}>{preview.recipientName ? `${preview.recipientName}, you've got a gift!` : "You've got a gift!"}</h1>
    <p className={para}>
      <strong>{from}</strong> gave you Tigertest Premium: extra practice tests, training sets and full stats on every test on Tigertest. One-time, no subscription.
    </p>
    {preview.message && (
      <blockquote className="mt-5 rounded-xl border-l-4 border-orange-400 bg-orange-50 dark:bg-orange-950/40 px-4 py-3 text-left italic text-gray-800 dark:text-gray-100 whitespace-pre-line">
        {preview.message}
        <span className="mt-1 block not-italic text-sm text-gray-500 dark:text-gray-400">{from}</span>
      </blockquote>
    )}
    {outcome === "error" || outcome === "not_found" ? (
      <p role="alert" className="mt-5 rounded-lg bg-red-50 dark:bg-red-950/40 px-3 py-2 text-sm text-red-700 dark:text-red-300">
        Something went wrong claiming the gift. Please try again.
      </p>
    ) : null}
    {user ? (
      <div className="mt-7 space-y-3">
        <button type="button" disabled={busy} onClick={() => void act()} className={primary}>
          {busy ? "Claiming…" : "Claim my Premium"}
        </button>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          It goes on <strong>{user.email}</strong>.{" "}
          <button type="button" onClick={() => void logout()} className="underline hover:text-gray-800 dark:hover:text-gray-200">Use a different account</button>
        </p>
      </div>
    ) : (
      <div className="mt-7 space-y-3">
        <Link href="/signup?redirect=%2Fgift%2Fclaim" className={primary}>Create a free account to claim it</Link>
        <Link href="/login?redirect=%2Fgift%2Fclaim" className={secondary}>I already have an account</Link>
        <p className="text-sm text-gray-500 dark:text-gray-400">Premium goes on the account you use, on every device you sign in on.</p>
      </div>
    )}
  </>);
}
