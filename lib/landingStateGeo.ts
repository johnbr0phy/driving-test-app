// Approximate state hint from the initial landing request. No client fetch.
export const LANDING_STATE_COOKIE = "tt-landing-state";

export function landingStateFromCookie(cookie: string): string | null {
  const value = cookie.split(";").map(part => part.trim()).find(part =>
    part.startsWith(LANDING_STATE_COOKIE + "="))?.split("=")[1];
  return value && /^[A-Z]{2}$/.test(value) ? value : null;
}
