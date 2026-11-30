// A tab left open across a deploy (three a day, see release.yml) still runs
// the old build. When it next needs a code chunk that the old build named,
// the fetch can fail and React shows "Application error: a client-side
// exception has occurred" until the person refreshes. This catches those
// chunk failures and does the refresh for them, at most once a minute so a
// real outage can never loop.

const RELOAD_KEY = "tt-stale-reload-at";
const MIN_GAP_MS = 60_000;

const CHUNK_ERROR_RE =
  /ChunkLoadError|Loading (CSS )?chunk [\w-]+ failed|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i;

export function isChunkLoadError(err: unknown): boolean {
  if (!err) return false;
  const e = err as { name?: string; message?: string };
  return CHUNK_ERROR_RE.test(`${e.name ?? ""} ${e.message ?? String(err)}`);
}

/** Reloads the page unless it already did so in the last minute. */
export function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < MIN_GAP_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // No storage (private mode, blocked): still reload, the browser's own
    // reload of a fresh page will not hit the same stale chunk.
  }
  window.location.reload();
  return true;
}

/**
 * Inline <head> script: listens before any chunk loads, so it also covers a
 * failure during hydration when React never mounts an error boundary.
 */
export const STALE_DEPLOY_RELOAD_SCRIPT = `(function(){var re=${CHUNK_ERROR_RE.toString()};function go(){try{var k="${RELOAD_KEY}",l=+(sessionStorage.getItem(k)||0);if(Date.now()-l<${MIN_GAP_MS})return;sessionStorage.setItem(k,String(Date.now()));}catch(e){}location.reload();}function chk(x){if(!x)return;var s=(x.name||"")+" "+(x.message||String(x));if(re.test(s))go();}window.addEventListener("error",function(ev){var t=ev.target;if(t&&t!==window&&(t.tagName==="SCRIPT"||t.tagName==="LINK")){var u=t.src||t.href||"";if(u.indexOf("/_next/static/")!==-1)go();return;}chk(ev.error);},true);window.addEventListener("unhandledrejection",function(ev){chk(ev.reason);});})();`;
