"use client";

import { useEffect, useRef } from 'react';
import { noteTigerTimeCheck } from '@/lib/dailyRankClient';
import { TIGER_CHECK_GAP_MS } from '@/lib/tigerTimeEngagement';

export const TIGER_CHECK_EVENT = 'tigertest-rank-check';

/**
 * When this page last had a check accepted (or skipped as not eligible). The
 * server ignores checks inside TIGER_CHECK_GAP_MS anyway, so tab switches and
 * remounts inside the gap send nothing. Module-level: shared by every panel.
 */
let lastCheckAt = 0;
let checking = false;

/** Pure: a fresh check goes out only when none is in flight and the gap has passed. */
export function tigerCheckDue(last: number, now: number, inFlight = false): boolean {
  return !inFlight && now - last >= TIGER_CHECK_GAP_MS;
}

/** Results cards and invisible/background panels never count as rank checks. */
export function useTigerTimeCheck(enabled: boolean, pathname: string | null) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || typeof IntersectionObserver === 'undefined') return;
    let visible = false;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const check = (tries = 0) => {
      if (!visible || stopped || document.visibilityState !== 'visible') return;
      // Retries of a failed check are not throttled: it was not recorded.
      if (tries === 0 && !tigerCheckDue(lastCheckAt, Date.now(), checking)) return;
      checking = true;
      void noteTigerTimeCheck().then(ok => {
        checking = false;
        if (ok) lastCheckAt = Date.now();
        else if (!stopped && tries < 3) timer = setTimeout(() => check(tries + 1), 1500);
      }, () => { checking = false; });
    };
    const requestCheck = () => check();
    const observer = new IntersectionObserver(entries => {
      const wasVisible = visible;
      visible = entries.some(e => e.isIntersecting && e.intersectionRatio >= 0.5);
      if (visible && !wasVisible) check();
    }, { threshold: 0.5 });
    observer.observe(element);
    document.addEventListener('visibilitychange', requestCheck);
    window.addEventListener(TIGER_CHECK_EVENT, requestCheck);
    return () => {
      stopped = true;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', requestCheck);
      window.removeEventListener(TIGER_CHECK_EVENT, requestCheck);
    };
  }, [enabled, pathname]);
  return ref;
}
