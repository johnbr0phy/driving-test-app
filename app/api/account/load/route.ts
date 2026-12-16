import { getAdminAuth } from "@/lib/firebase-admin";

// Some connections reach the site but stall on requests to Firestore. Relay
// one read for the signed-in person. Never accept a path or uid from the
// caller, and pass their ID token to Firestore so the same rules still apply.
export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return new Response(null, { status: 401 });
  const token = await getAdminAuth().verifyIdToken(authorization.slice(7)).catch(() => null);
  if (!token || !token.uid || token.uid.includes("/") || /^\.{1,2}$/.test(token.uid)) {
    return new Response(null, { status: 401 });
  }

  // Firebase verifies the audience against the project's ID.
  const users = `projects/${token.aud}/databases/(default)/documents/users`;
  try {
    const response = await fetch(`https://firestore.googleapis.com/v1/${users}/${encodeURIComponent(token.uid)}`, {
      headers: { authorization },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) {
      const { name, fields } = await response.json();
      if (name === `${users}/${token.uid}` && fields && typeof fields === "object" && !Array.isArray(fields)) {
        return Response.json({ uid: token.uid, fields }, { headers: { "Cache-Control": "private, no-store" } });
      }
    }
  } catch {
    // Do not expose credentials, response bodies or the account path.
  }
  // Only the original SDK read can confirm an account is empty. A failed
  // fallback (even a 404) must never let guest progress replace an account.
  return new Response(null, { status: 503 });
}
