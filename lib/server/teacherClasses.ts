import { getAdminDb } from "@/lib/firebase-admin";

/** Every class a teacher owns or co-teaches, owned first when a doc is both. */
export async function listTeacherClassDocs(uid: string): Promise<{ data: FirebaseFirestore.DocumentData; role: "owner" | "coteacher" }[]> {
  const db = getAdminDb();
  const [owned, coTaught] = await Promise.all([
    db.collection("classes").where("teacherUid", "==", uid).get(),
    db.collection("classes").where("coTeacherUids", "array-contains", uid).get(),
  ]);
  const seen = new Set<string>();
  const out: { data: FirebaseFirestore.DocumentData; role: "owner" | "coteacher" }[] = [];
  for (const d of owned.docs) {
    seen.add(d.id);
    out.push({ data: d.data(), role: "owner" });
  }
  for (const d of coTaught.docs) if (!seen.has(d.id)) out.push({ data: d.data(), role: "coteacher" });
  return out;
}

/**
 * Everyone who owns or co-teaches a class. Read once per run by campaigns that
 * must leave teachers out (the gift season email: John, Dec 11 2026).
 */
export async function listTeacherUids(): Promise<Set<string>> {
  const snap = await getAdminDb().collection("classes").select("teacherUid", "coTeacherUids").get();
  const out = new Set<string>();
  for (const d of snap.docs) {
    const { teacherUid, coTeacherUids } = d.data();
    if (typeof teacherUid === "string") out.add(teacherUid);
    if (Array.isArray(coTeacherUids)) for (const u of coTeacherUids) if (typeof u === "string") out.add(u);
  }
  return out;
}
