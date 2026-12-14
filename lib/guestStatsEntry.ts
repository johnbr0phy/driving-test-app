import { auth } from "@/lib/firebase";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";

// GA counts unique users for the selected time range. Keep exposures separate
// from loaded Stats views and from the Common Mistakes tab. No account ID,
// answer, score, destination URL or persistent identifier is sent here.
export function observeGuestStats(link: HTMLAnchorElement | null) {
  if (!link || typeof IntersectionObserver === "undefined") return;
  const source = link.dataset.guestStats;
  if (!source || !["header_icon", "header_chip", "bar_chip", "dashboard"].includes(source)) return;
  let mounted = true;
  let ready = false;
  let visible = false;
  let seen = false;
  const report = (clicked = false) => {
    if (!mounted || !ready || (!visible && !clicked) || auth.currentUser || document.visibilityState !== "visible" ||
        !window.gtag || !checkoutMeasurementAllowed(window.location.pathname) ||
        !checkoutMeasurementAllowed(link.pathname)) return;
    try {
      if (!seen) {
        window.gtag("event", "guest_stats_shown", { entry_point: source });
        seen = true;
      }
      if (clicked) window.gtag("event", "guest_stats_click", { entry_point: source });
    } catch { /* A blocked tracker must not affect the link. */ }
  };
  const refresh = () => report();
  const click = () => report(true);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer.observe(link);
  void auth.authStateReady().then(() => {
    if (!mounted) return;
    ready = true;
    refresh();
  }, () => {});
  link.addEventListener("click", click);
  window.addEventListener("tigertest-analytics-permission", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    mounted = false;
    observer.disconnect();
    link.removeEventListener("click", click);
    window.removeEventListener("tigertest-analytics-permission", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}
