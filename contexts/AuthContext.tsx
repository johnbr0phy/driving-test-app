"use client";

import { takeGuestPurchaseSignIn } from "@/lib/guestPurchaseSignIn";
import { clearGuestPaid } from "@/lib/guestPaidHint";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { trackFunnelSignup } from "@/lib/funnel";
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithCustomToken,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  getAdditionalUserInfo,
  sendPasswordResetEmail,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { firebaseEmailLanguage, interfaceLanguageChoice } from "@/lib/language";
import { flushPendingSaves, useStore } from "@/store/useStore";
import { EMPTY_V2, useV2Store } from "@/store/useV2Store";
import { flushV2Progress } from "@/lib/v2/sync";
import { clearLegacyFirstQuestions } from "@/lib/firstQuestionCredit";
import { AccountConflictDialog } from "@/components/AccountConflictDialog";
import { isInternalEmail, markInternalBrowser } from "@/lib/internal";
import { flushRank, mergeRankOnSignIn, resetRankOnSignOut } from '@/lib/dailyRankClient';
import { claimEnrollments } from "@/lib/enrollment";

interface AccountConflict {
  user: User;
  wasGuest: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signup: async () => {},
  login: async () => {},
  loginWithGoogle: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

// Mobile browsers (Chrome on iOS especially) don't reliably preserve the
// popup tab's sessionStorage across the Google round trip, which breaks
// signInWithPopup with auth/missing-initial-state. The auth helper is
// served same-origin (see lib/firebase.ts + next.config.ts rewrites), so
// the full-page redirect flow is reliable there — use it on mobile.
function shouldUseRedirectSignIn(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

async function sendWelcomeEmail(userId: string) {
  try {
    // The page URL says which exam the welcome email should be about: the
    // ?redirect= target on /signup, or the exam page itself for one-tap
    // Google on GuestSaveCard. No current-test or DMV default. A signup
    // from /teach is a teacher: they get the teacher welcome instead.
    const href = typeof window !== "undefined" ? window.location.href : null;
    await fetch("/api/send-welcome-email", {
      method: "POST",
      // Finish the request even if the page navigates away right after signup.
      keepalive: true,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await auth.currentUser?.getIdToken()}` },
      // The email choice made at signup. The browser saves it to the account
      // a moment later; sending it here lets the welcome go out at once
      // instead of waiting for that save (the route only uses it while the
      // account has no stored choice).
      body: JSON.stringify({
        userId, signupUrl: href, emailConsent: useStore.getState().emailConsent === true,
        ...interfaceLanguageChoice(useStore.getState()),
      }),
    });
  } catch (err) {
    console.error("Failed to send welcome email:", err);
  }
}

// Once per account per page load: the route itself refuses a second claim.
const guestClaimsTried = new Set<string>();

async function claimGuestAccount(user: User) {
  if (guestClaimsTried.has(user.uid)) return;
  guestClaimsTried.add(user.uid);
  try {
    const res = await fetch('/api/account/guest-claim', {
      method: 'POST',
      headers: { Authorization: `Bearer ${await user.getIdToken(true)}` },
    });
    const data = await res.json();
    // Every other session was just signed out, this one included: carry on
    // with a fresh token for the same account.
    if (data?.claimed && data.customToken) await signInWithCustomToken(auth, data.customToken);
  } catch (err) {
    console.error('Guest account claim failed:', err);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [accountConflict, setAccountConflict] = useState<AccountConflict | null>(null);
  const loadUserData = useStore((state) => state.loadUserData);
  const setUserId = useStore((state) => state.setUserId);
  const setPhotoURL = useStore((state) => state.setPhotoURL);
  const convertGuestToUser = useStore((state) => state.convertGuestToUser);
  const checkUserHasData = useStore((state) => state.checkUserHasData);
  const clearAllDataOnLogout = useStore((state) => state.clearAllDataOnLogout);

  const handleUseExistingAccount = useCallback(async () => {
    if (!accountConflict) return;

    const { user } = accountConflict;

    // Clear guest data and load existing account data
    clearAllDataOnLogout();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('driving-test-storage');
    }

    // Load existing user data from Firestore
    await loadUserData(user.uid);

    // If user has a Google photo and no custom photo is set, use Google photo
    const currentPhotoURL = useStore.getState().photoURL;
    if (user.photoURL && !currentPhotoURL) {
      setPhotoURL(user.photoURL);
    }

    setAccountConflict(null);
    setLoading(false);
  }, [accountConflict, clearAllDataOnLogout, loadUserData, setPhotoURL]);

  const handleCancelConflict = useCallback(async () => {
    // Sign out and let user try with different account
    setAccountConflict(null);
    await signOut(auth);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      // An internal login (lib/internal) marks this browser so its counters stay out of /admin.
      if (isInternalEmail(user?.email)) markInternalBrowser();
      // Move this browser's guest "enrolled" marks onto the account (lib/enrollment).
      if (user) claimEnrollments();
      // Today's guest answers on this browser carry over to the account (lib/dailyRankClient).
      if (user) void mergeRankOnSignIn();
      // Signed in now: a guest purchase hint has done its job (lib/guestPaidHint).
      if (user) clearGuestPaid();
      // An account a guest checkout made, now signed in to with the email
      // verified: its owner takes it over (app/api/account/guest-claim).
      if (user && user.uid.startsWith('gc_') && user.emailVerified && user.providerData.length > 0) {
        void claimGuestAccount(user);
      }
      try {
        if (user) {
          // firestoreLoaded is persisted to localStorage, so on a fresh
          // sign-in for a different uid than what's cached (or the very
          // first sign-in on this browser) it's stale — left over from
          // a previous user or a previous cleared-out session. Gated UI
          // (login/onboarding redirects) trusts firestoreLoaded to mean
          // "loaded for the CURRENT user," so reset it before the fetch
          // below, or that UI reads the outgoing user's stale data before
          // this one's has arrived. Skip the reset when uid already
          // matches — that's just a normal session restore with correct
          // cached data, and resetting would cause a needless reload flicker.
          if (useStore.getState().userId !== user.uid) {
            useStore.setState({ firestoreLoaded: false });
          }

          // Check if this was a guest session being converted
          const wasGuest = useStore.getState().isGuest;

          if (wasGuest) {
            // Check if this account already has saved data. An account a
            // guest checkout just made holds only Premium: always take the
            // guest's progress onto it (lib/guestPurchaseSignIn.ts).
            const fromGuestPurchase = takeGuestPurchaseSignIn(user.uid);
            const hasExistingData = !fromGuestPurchase && await checkUserHasData(user.uid);

            if (hasExistingData === null) {
              // The account could not be read: load it the normal way. The
              // account wins and is never overwritten; if this read fails
              // too, the account load notice offers a retry.
              useStore.setState({ isGuest: false });
              await loadUserData(user.uid);
              if (user.photoURL && !useStore.getState().photoURL) {
                setPhotoURL(user.photoURL);
              }
            } else if (hasExistingData) {
              // Show conflict dialog - don't proceed until user chooses
              setAccountConflict({ user, wasGuest });
              return; // Don't set loading to false yet
            } else {
              // No existing data - safe to convert guest to user
              await convertGuestToUser(user.uid);

              // If user has a Google photo and no custom photo is set, use Google photo.
              // Read from the store, not a render-time copy: the copy was still empty
              // right after the account loaded (so a custom photo was replaced), and
              // having it in the deps re-ran this listener and the account load.
              if (user.photoURL && !useStore.getState().photoURL) {
                setPhotoURL(user.photoURL);
              }
            }
          } else {
            // Load user data from Firestore (normal login)
            await loadUserData(user.uid);

            // If user has a Google photo and no custom photo is set, use Google photo
            if (user.photoURL && !useStore.getState().photoURL) {
              setPhotoURL(user.photoURL);
            }
          }
        } else {
          // Signed out without logout() (session expired, signed out in another
          // tab): the cached data belongs to that account, so drop it rather
          // than hand it to the next guest on this browser.
          if (useStore.getState().userId) {
            useStore.getState().clearAllDataOnLogout();
            useV2Store.getState().replaceData(EMPTY_V2, null);
            clearLegacyFirstQuestions();
            localStorage.removeItem('driving-test-storage');
            resetRankOnSignOut();
          }
          setUserId(null);
        }
      } catch (err) {
        // A failed Firestore load must not leave every auth-gated screen
        // spinning forever; fall through with what's cached locally.
        console.error("Loading account data failed:", err);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [loadUserData, setUserId, setPhotoURL, convertGuestToUser, checkUserHasData]);

  useEffect(() => {
    // Completes the mobile signInWithRedirect flow. Resolves null on
    // ordinary loads; only returns a result right after the auth handler
    // redirects back. Signed-in state itself arrives via onAuthStateChanged.
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          const additionalInfo = getAdditionalUserInfo(result);
          if (additionalInfo?.isNewUser) {
            trackFunnelSignup();
            sendWelcomeEmail(result.user.uid);
          }
        }
      })
      .catch((err) => {
        console.error("Google redirect sign-in failed:", err);
      });
  }, []);

  const signup = async (email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    if (userCredential.user) {
      trackFunnelSignup();
      // Firebase supplies the verification and reset templates.
      auth.languageCode = firebaseEmailLanguage(useStore.getState());
      sendEmailVerification(userCredential.user).catch(err => console.error('Failed to send verification email:', err));
      // Send welcome email via Resend
      sendWelcomeEmail(userCredential.user.uid);
    }
  };

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    if (shouldUseRedirectSignIn()) {
      // Full-page redirect: this promise never resolves — the browser
      // navigates away, and the result is picked up by the
      // getRedirectResult effect when the app loads again.
      await signInWithRedirect(auth, provider);
      return;
    }
    const result = await signInWithPopup(auth, provider);
    // Send welcome email for new Google signups only
    const additionalInfo = getAdditionalUserInfo(result);
    if (result.user && additionalInfo?.isNewUser) {
      trackFunnelSignup();
      sendWelcomeEmail(result.user.uid);
    }
  };

  const logout = async () => {
    // Let saves still on their way reach the account before it is signed out.
    await flushPendingSaves();
    await flushV2Progress();
    // Today's Tiger Time answers reach the account, then the chip resets.
    await flushRank();
    resetRankOnSignOut();
    // Clear all store data (in-memory state)
    useStore.getState().clearAllDataOnLogout();
    useV2Store.getState().replaceData(EMPTY_V2, null);
    clearLegacyFirstQuestions();
    // Clear localStorage to remove persisted data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('driving-test-storage');
    }
    await signOut(auth);
  };

  const resetPassword = async (email: string) => {
    auth.languageCode = firebaseEmailLanguage(useStore.getState());
    await sendPasswordResetEmail(auth, email);
  };

  const value = {
    user,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AccountConflictDialog
        open={accountConflict !== null}
        onUseExisting={handleUseExistingAccount}
        onCancel={handleCancelConflict}
        userEmail={accountConflict?.user.email || undefined}
      />
    </AuthContext.Provider>
  );
}
