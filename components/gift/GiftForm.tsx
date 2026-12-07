"use client";

// The /gift form: who it is for, who it is from, a note, when to send it.
// Posts to /api/gift/checkout and goes to Stripe. Back from Stripe with
// ?sent=1 it shows the thank-you instead.

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { auth } from "@/lib/firebase";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import { giftTigerSrc } from "@/lib/giftOccasions";
import { isInternalBrowser } from "@/lib/internal";
import { giftSourceFromParams, isGiftSource, type GiftSource } from "@/lib/giftSource";
import { GIFT_PITCH, GIFT_UNLOCKS, GIFT_MAX_DAYS_AHEAD, GIFT_MESSAGE_MAX, GIFT_NAME_MAX, isGiftEmail, localSendAt } from "@/lib/gift";

const field = "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-base text-gray-900 dark:text-gray-50 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400";
const label = "block text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1.5";

const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export interface OccasionOption {
  id: string;
  name: string;
  /** Next date (YYYY-MM-DD) for a dated occasion, else null. */
  date: string | null;
}

export function GiftForm({ occasions, initialOccasion, initialDay, headlineFor }: {
  occasions: OccasionOption[];
  initialOccasion: string | null;
  initialDay: string | null;
  /** "for Diwali": the headline's ending when an occasion is suggested. */
  headlineFor: string | null;
}) {
  const params = useSearchParams();
  const price = usePremiumPrice();
  const now = useMemo(() => new Date(), []);
  const minDay = isoDay(now);
  const maxDay = isoDay(new Date(now.getTime() + GIFT_MAX_DAYS_AHEAD * 86400000));
  const preset = initialDay && initialDay >= minDay && initialDay <= maxDay ? initialDay : null;

  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [fromName, setFromName] = useState("");
  const [message, setMessage] = useState("");
  const [occasion, setOccasion] = useState<string>(initialOccasion ?? "");
  const [when, setWhen] = useState<"now" | "date">(preset ? "date" : "now");
  const [day, setDay] = useState(preset ?? minDay);

  // Picking a dated occasion moves the delivery day to it.
  const pickOccasion = (id: string) => {
    setOccasion(id);
    const d = occasions.find((o) => o.id === id)?.date;
    if (d && d >= minDay && d <= maxDay) {
      setDay(d);
      setWhen("date");
    }
  };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.get("canceled")) setError("Checkout was canceled. Nothing was charged.");
  }, [params]);

  // Where this visit came from (lib/giftSource.ts), counted once per tab for
  // /admin and sent with the checkout. Kept in sessionStorage so a canceled
  // checkout, which comes back to a bare /gift, keeps its source.
  const [source, setSource] = useState<GiftSource>("other");
  useEffect(() => {
    if (params.get("sent")) return;
    let s = giftSourceFromParams(params);
    try {
      const kept = sessionStorage.getItem(GIFT_SOURCE_KEY);
      if (s === "other" && isGiftSource(kept)) s = kept;
      else sessionStorage.setItem(GIFT_SOURCE_KEY, s);
    } catch {
      // Storage blocked: use the URL's source.
    }
    setSource(s);
    void recordGiftVisit(s);
  }, [params]);

  if (params.get("sent")) {
    return (
      <div className="text-center">
        <Image src={giftTigerSrc(params.get("occasion"))} alt="Tigertest tiger holding a gift" width={160} height={160} className="mx-auto" priority />
        <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-gray-50">Thank you! Your gift is paid for.</h1>
        <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
          {params.get("sent") === "now"
            ? "We're emailing the gift to them now, with your note and a button to claim it."
            : "We'll email the gift to them at about 8am on the day you picked, with your note and a button to claim it."}{" "}
          We&apos;ve also emailed you a receipt with the gift code, in case you&apos;d rather hand it over yourself.
        </p>
        <Link href="/" className="mt-6 inline-block font-semibold text-orange-600 dark:text-orange-400 hover:underline">
          Back to Tigertest
        </Link>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isGiftEmail(recipientEmail)) return setError("Enter the email address the gift should go to.");
    if (!fromName.trim()) return setError("Add your name so they know who it is from.");
    const sendAt = when === "date" ? localSendAt(day) : null;
    if (when === "date" && !sendAt) return setError("Pick a delivery date.");
    setBusy(true);
    try {
      await auth.authStateReady();
      const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;
      const res = await fetch("/api/gift/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
        body: JSON.stringify({
          occasion: occasion || null, recipientEmail, recipientName, fromName, message,
          sendNow: when === "now", sendAt,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          source,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.checkoutUrl !== "string") {
        setError(data.error || "Could not start checkout. Please try again.");
        setBusy(false);
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Could not start checkout. Please check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <>
      <div className="text-center">
        <Image src={giftTigerSrc(occasion)} alt="Tigertest tiger holding a gift" width={160} height={160} className="mx-auto" priority />
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Give Tigertest Premium{headlineFor ? ` ${headlineFor}` : ""}
        </h1>
        <p className="mt-3 text-gray-700 dark:text-gray-200 leading-relaxed">
          {GIFT_PITCH}
        </p>
      </div>

      <details className="group mt-6 rounded-xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/60 dark:bg-orange-950/20 px-5 py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-1 [&::-webkit-details-marker]:hidden">
          <h2 className="text-sm font-bold uppercase tracking-wide text-orange-700 dark:text-orange-300">What Premium unlocks</h2>
          <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-orange-600 transition-transform group-open:rotate-180 dark:text-orange-300" />
        </summary>
        <ul className="mt-3 mb-1 space-y-2">
          {GIFT_UNLOCKS.map((u) => (
            <li key={u} className="flex gap-2.5 text-gray-800 dark:text-gray-100">
              <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
              <span>{u}</span>
            </li>
          ))}
        </ul>
      </details>

      <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
        <div>
          <label htmlFor="gift-to" className={label}>Their email</label>
          <input id="gift-to" type="email" autoComplete="off" inputMode="email" className={field} value={recipientEmail}
            onChange={(e) => setRecipientEmail(e.target.value)} placeholder="name@example.com" required />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="gift-name" className={label}>Their name <span className="font-normal text-gray-500">(optional)</span></label>
            <input id="gift-name" className={field} maxLength={GIFT_NAME_MAX} value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="gift-from" className={label}>From</label>
            <input id="gift-from" autoComplete="name" className={field} maxLength={GIFT_NAME_MAX} value={fromName}
              onChange={(e) => setFromName(e.target.value)} placeholder="Your name" required />
          </div>
        </div>
        <div>
          <label htmlFor="gift-occasion" className={label}>Occasion <span className="font-normal text-gray-500">(optional)</span></label>
          <div className="relative">
            <select id="gift-occasion" className={`${field} appearance-none pr-10`} value={occasion} onChange={(e) => pickOccasion(e.target.value)}>
              <option value="">No particular occasion</option>
              {occasions.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
          </div>
        </div>
        <div>
          <label htmlFor="gift-note" className={label}>A note <span className="font-normal text-gray-500">(optional)</span></label>
          <textarea id="gift-note" rows={3} className={field} maxLength={GIFT_MESSAGE_MAX} value={message}
            onChange={(e) => setMessage(e.target.value)} placeholder="Good luck on your test!" />
          <p className="mt-1 text-right text-xs text-gray-500">{message.length}/{GIFT_MESSAGE_MAX}</p>
        </div>

        <fieldset>
          <legend className={label}>When should we email it?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 ${when === "date" ? "border-orange-400 bg-orange-50 dark:bg-orange-950/40" : "border-gray-300 dark:border-gray-700"}`}>
              <input type="radio" name="when" checked={when === "date"} onChange={() => setWhen("date")} className="accent-orange-500" />
              <span className="text-gray-900 dark:text-gray-50">On a date</span>
            </label>
            <label className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 ${when === "now" ? "border-orange-400 bg-orange-50 dark:bg-orange-950/40" : "border-gray-300 dark:border-gray-700"}`}>
              <input type="radio" name="when" checked={when === "now"} onChange={() => setWhen("now")} className="accent-orange-500" />
              <span className="text-gray-900 dark:text-gray-50">Right after I pay</span>
            </label>
          </div>
          {when === "date" && (
            <div className="mt-3">
              <input type="date" aria-label="Delivery date" className={`${field} block min-w-0 max-w-full appearance-none min-h-[2.875rem] text-left [&::-webkit-date-and-time-value]:text-left`} min={minDay} max={maxDay} value={day} onChange={(e) => setDay(e.target.value)} />
              <p className="mt-1 text-xs text-gray-500">It arrives at about 8am your time on that day.</p>
            </div>
          )}
        </fieldset>

        {error && <p role="alert" className="rounded-lg bg-red-50 dark:bg-red-950/40 px-3 py-2 text-sm text-red-700 dark:text-red-300">{error}</p>}

        <button type="submit" disabled={busy}
          className="w-full rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 px-6 py-3.5 text-lg font-bold text-white shadow-sm transition-colors">
          {busy ? "Opening checkout…" : `Buy the gift · ${price}`}
        </button>
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          Secure checkout with Stripe. You don&apos;t need an account. We email you a receipt with the gift code.
          If they already have Premium, they can turn it down and we refund you.
        </p>
      </form>
    </>
  );
}

const GIFT_SOURCE_KEY = "tigertest-gift-source";

/** One /gift visit per tab and source (app/api/analytics/gift-visit). */
async function recordGiftVisit(source: GiftSource) {
  try {
    await auth.authStateReady();
  } catch {
    // Carry on with whatever auth knows.
  }
  if (isInternalBrowser(auth.currentUser?.email)) return;
  const key = `tigertest-gift-visit-${source}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked: count it anyway.
  }
  try {
    await fetch("/api/analytics/gift-visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source }),
      keepalive: true,
    });
  } catch {
    // Analytics must never surface errors to the user.
  }
}
