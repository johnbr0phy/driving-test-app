// Spam guard for the web mentions on /admin (lib/server/webMentions). Its own
// file, free of server imports, so the admin page can also hide links that were
// saved before a rule existed.
//
// Parasite SEO: spammers upload PDFs to hijacked university or government sites
// ("form-library/threads/_pdfs/Some_Practice_Test.pdf") that
// mention popular sites to rank, then redirect phones to scam pages. A real
// person talking about Tigertest is a thread, post or page, never a file dump.

const FILE_EXT = /\.(pdf|docx?|pptx?|xlsx?|rtf|odt)$/i;
const SPAM_PATH = /(^|\/)(_pdfs?|_docs?|wp-content\/uploads\/.*\.pdf|form-library\/threads)(\/|$)/i;

/** True when the link looks like parasite SEO or a file, not a real mention. */
export function isSpamMention(url: string): boolean {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return true;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return true;
  const path = decodeURIComponent(u.pathname);
  return FILE_EXT.test(path) || SPAM_PATH.test(path);
}

/** Drops tracking parameters (utm_*) that search providers add to citations. */
export function cleanMentionUrl(url: string): string {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) if (/^utm_/i.test(key)) u.searchParams.delete(key);
    return u.toString();
  } catch {
    return url;
  }
}

/** Drops markdown citations like "([site](https://...))" from a summary. */
export function cleanMentionSummary(summary: string): string {
  return summary
    .replace(/\(?\[[^\]]*\]\(https?:\/\/[^)]*\)\)?/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
