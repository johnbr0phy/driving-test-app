"use client";

import { useEffect } from "react";
import { isChunkLoadError, reloadOnce } from "@/lib/staleDeployReload";

// Last-resort boundary for errors the root layout itself throws. Without it
// Next shows a bare "Application error" line. A stale-deploy chunk failure
// reloads straight away; anything else gets a plain Reload button.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (isChunkLoadError(error)) reloadOnce();
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#fff", color: "#111" }}>
        <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 16, textAlign: "center" }}>
          <h1 style={{ fontSize: 20, margin: 0 }}>Something went wrong loading Tigertest</h1>
          <p style={{ margin: 0, color: "#555" }}>Your progress is saved. Reloading usually fixes this.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ padding: "10px 20px", fontSize: 16, borderRadius: 8, border: "none", background: "#f97316", color: "#fff", cursor: "pointer" }}
          >
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}
