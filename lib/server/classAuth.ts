import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { isAdminEmail } from "@/lib/admin";

export type CallerResult =
  | { ok: true; uid: string; email: string | undefined; name: string | undefined; admin: boolean }
  | { ok: false; response: NextResponse };

/** The signed-in caller, from the Bearer ID token. */
export async function requireCaller(req: Request): Promise<CallerResult> {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) {
    return { ok: false, response: NextResponse.json({ error: "Sign in first" }, { status: 401 }) };
  }
  try {
    const decoded = await getAdminAuth().verifyIdToken(header.slice("Bearer ".length));
    return {
      ok: true,
      uid: decoded.uid,
      email: decoded.email,
      name: typeof decoded.name === "string" ? decoded.name : undefined,
      admin: isAdminEmail(decoded.email),
    };
  } catch {
    return { ok: false, response: NextResponse.json({ error: "Sign in again" }, { status: 401 }) };
  }
}

/** The caller's standing in a class doc: its owner, a co-teacher, or neither. */
export function classRole(data: FirebaseFirestore.DocumentData | undefined, uid: string): "owner" | "coteacher" | null {
  if (!data) return null;
  if (data.teacherUid === uid) return "owner";
  if (Array.isArray(data.coTeacherUids) && data.coTeacherUids.includes(uid)) return "coteacher";
  return null;
}

/**
 * Someone who teaches the class: its owner or a co-teacher (or a site admin).
 * With `ownerOnly`, co-teachers are refused too (invites, removing teachers,
 * deleting the class). A class that doesn't exist answers 403 like one that
 * isn't yours, so codes can't be probed here.
 */
export async function requireClassTeacher(req: Request, code: string, opts: { ownerOnly?: boolean } = {}) {
  const caller = await requireCaller(req);
  if (!caller.ok) return caller;
  const snap = await getAdminDb().collection("classes").doc(code).get();
  const role = snap.exists ? classRole(snap.data(), caller.uid) : null;
  const allowed = role === "owner" || (role === "coteacher" && !opts.ownerOnly) || (snap.exists && caller.admin);
  if (!allowed) {
    return { ok: false as const, response: NextResponse.json({ error: role === "coteacher" ? "Only the class owner can do that" : "Not your class" }, { status: 403 }) };
  }
  return { ...caller, classData: snap.data()!, role: (role ?? "admin") as "owner" | "coteacher" | "admin" };
}

/** The class's owner (or a site admin). */
export async function requireClassOwner(req: Request, code: string) {
  return requireClassTeacher(req, code, { ownerOnly: true });
}
