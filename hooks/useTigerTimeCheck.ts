"use client";

import { useEffect, useRef } from 'react';
import { noteTigerTimeCheck } from '@/lib/dailyRankClient';

export const TIGER_CHECK_EVENT = 'tigertest-rank-check';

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
      void noteTigerTimeCheck().then(ok => {
        if (!ok && !stopped && tries < 3) timer = setTimeout(() => check(tries + 1), 1500);
      });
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
