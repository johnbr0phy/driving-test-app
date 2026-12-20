import type { Language } from "@/i18n";
import { emailLanguageForUser } from "@/lib/emailLanguage";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";

/** Only for the server rendering an outgoing message. Never report account
 * existence to the inviter or create an account just to choose the copy. */
export async function recipientEmailLanguage(email: string, fallback: Language): Promise<Language> {
  try {
    const { uid } = await getAdminAuth().getUserByEmail(email);
    const user = await getAdminDb().collection("users").doc(uid).get();
    return emailLanguageForUser(user.data(), fallback);
  } catch {
    // Guests and a temporarily unavailable preference both use the sender's language.
    return fallback;
  }
}
