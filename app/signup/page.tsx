"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { accountCopy, accountError, isTeachOrQuizDestination, type AccountError } from "@/i18n/account";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { states } from "@/data/states";
import { defaultEmailConsent } from "@/lib/privacyRegion";
import { useStore } from "@/store/useStore";
import { trackFunnelStep } from "@/lib/funnel";
import { WebViewGoogleWarning } from "@/components/WebViewGoogleWarning";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { examNameForPath } from "@/hooks/useThemePath";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { safeAuthDestination } from "@/lib/authDestination";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";
import { auth, db } from "@/lib/firebase";
import { getAccountDoc } from "@/lib/accountLoad";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

// Marks a Google signup that continues via the mobile full-page redirect
// flow: the page reloads when Google sends the user back, so the chosen
// state has to survive in sessionStorage rather than component state.
const PENDING_GOOGLE_SIGNUP_KEY = "tigertest-pending-google-signup";

// Enroll the newly-signed-up user into a school's students subcollection.
// Fires-and-forgets: if the school slug doesn't exist we just skip.
async function enrollInSchool(slug: string, uid: string, email: string): Promise<void> {
  try {
    const schoolRef = doc(db, "school_accounts", slug);
    const schoolSnap = await getDoc(schoolRef);
    if (!schoolSnap.exists()) return; // unknown slug — silently skip

    const studentRef = doc(db, "school_accounts", slug, "students", uid);
    await setDoc(studentRef, {
      uid,
      email,
      createdAt: serverTimestamp(),
      active: true,
      tier: "free",
    });
  } catch {
    // best-effort — don't block signup if this fails
  }
}

function SignupPageContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // Unticked in the EEA, UK, Switzerland and Canada (lib/privacyRegion.ts).
  const [emailConsent, setEmailConsent] = useState(false);
  useEffect(() => setEmailConsent(defaultEmailConsent()), []);
  const [error, setError] = useState<AccountError | "signup.passwordsDontMatch" | "signup.passwordTooShort" | "">("");
  const [loading, setLoading] = useState(false);

  const { signup, loginWithGoogle, user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { ready: accountReady, loadFailed } = useAccountNavigation();
  const [pendingDestination, setPendingDestination] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const { t, language } = useTranslation();
  const c = accountCopy[language];
  const isNative = useIsNativeApp();
  const setStoreState = useStore((state) => state.setSelectedState);
  const storeSelectedState = useStore((state) => state.selectedState);
  const isGuest = useStore((state) => state.isGuest);
  const setStoreEmailConsent = useStore((state) => state.setEmailConsent);

  // Check for state query param (e.g. /signup?state=OH)
  const stateParam = searchParams.get("state");
  const preselectedState = stateParam && states.find((s) => s.code === stateParam) ? stateParam : null;

  // Check for school slug param (e.g. /signup?school=smith-driving)
  const schoolSlug = searchParams.get("school") ?? null;

  // Check for redirect param (e.g. /signup?redirect=/schools/create)
  const redirectTo = safeAuthDestination(searchParams.get("redirect"), "") || null;
  const redirectExamName = examNameForPath(redirectTo);

  // The state is chosen on the DMV dashboard, not here; an old ?state= link
  // still sets it for a new account.
  const selectedState = preselectedState;
  const guestHasState = isGuest && storeSelectedState;

  /** After any successful auth, optionally enroll in a school then redirect. */
  const handlePostSignup = async (uid: string, userEmail: string) => {
    if (schoolSlug) {
      await enrollInSchool(schoolSlug, uid, userEmail);
      setPendingDestination(`/dmv/dashboard?school_joined=${encodeURIComponent(schoolSlug)}`);
    } else if (redirectTo) {
      setPendingDestination(redirectTo);
    } else {
      setPendingDestination("/dmv/dashboard");
    }
  };

  // Signup handlers may finish before AuthContext has resolved the current
  // account or its guest-progress conflict. Keep the destination until ready.
  useEffect(() => {
    if (pendingDestination && accountReady && user) router.replace(pendingDestination);
  }, [pendingDestination, accountReady, user, router]);

  /**
   * "Continue with Google" also signs in people who already have an account.
   * Their progress is in Firestore and this browser's store is empty (or a
   * guest's), so saving it now would overwrite the account. Returns true when
   * the account existed and was handled as a login.
   */
  const handleExistingGoogleAccount = async (uid: string, userEmail: string) => {
    if (!(await getAccountDoc(uid)).exists()) return false;
    // A guest gets AuthContext's keep-which-progress dialog; never save over it here.
    if (!useStore.getState().isGuest) await useStore.getState().loadUserData(uid);
    await handlePostSignup(uid, userEmail);
    return true;
  };

  // Visitor funnel: opened signup (counted once per signed-out browser)
  useEffect(() => {
    if (!authLoading && !user) trackFunnelStep("signup_view");
  }, [authLoading, user]);

  // Finishes a Google signup that went through the mobile full-page
  // redirect flow: the page reloads on return from Google, so the
  // post-signup work in handleGoogleSignIn never ran. Runs at most once,
  // and only when a redirect signup is pending in sessionStorage.
  const pendingSignupHandled = useRef(false);
  useEffect(() => {
    if (authLoading || !user || pendingSignupHandled.current) return;
    const raw = sessionStorage.getItem(PENDING_GOOGLE_SIGNUP_KEY);
    if (!raw) return;
    pendingSignupHandled.current = true;
    sessionStorage.removeItem(PENDING_GOOGLE_SIGNUP_KEY);

    let stateToUse: string | null = null;
    try {
      stateToUse = (JSON.parse(raw) as { stateToUse: string | null }).stateToUse;
    } catch {
      // corrupt stash — fall through and just route the signed-in user
    }

    (async () => {
      setLoading(true);
      if (await handleExistingGoogleAccount(user.uid, user.email ?? "")) return;
      // A brand-new account: this browser's progress is the account's to save.
      useStore.getState().setUserId(user.uid);
      useStore.getState().markAccountLoaded(user.uid);
      if (stateToUse) {
        setStoreState(stateToUse);
      }
      // Wait for the Firestore write to settle so a fresh tab opened from
      // the welcome email reads back the correct selectedState.
      await useStore.getState().saveToFirestore();
      await handlePostSignup(user.uid, user.email ?? "");
    })();
  });

  const handleGoogleSignIn = async () => {
    // For guests, use existing state; for preselected from URL or manual selection
    const stateToUse = guestHasState ? storeSelectedState : selectedState;
    setError("");
    setLoading(true);

    try {
      // Google has no checkbox: opted in where the law allows it
      // (lib/privacyRegion.ts), and every email has one-click unsubscribe.
      setStoreEmailConsent(defaultEmailConsent());

      // On mobile, loginWithGoogle never returns — it navigates to the
      // Google redirect flow. Stash the chosen state so the effect below
      // can finish the signup when the page reloads on the way back.
      sessionStorage.setItem(
        PENDING_GOOGLE_SIGNUP_KEY,
        JSON.stringify({ stateToUse: guestHasState ? null : stateToUse })
      );

      await loginWithGoogle();

      // Popup flow (desktop) continues here — the redirect stash is unused.
      sessionStorage.removeItem(PENDING_GOOGLE_SIGNUP_KEY);

      // Seed userId in the store so setSelectedState's saveToFirestore
      // doesn't bail before AuthContext's listener has populated it.
      const uid = auth.currentUser?.uid ?? "";
      const userEmail = auth.currentUser?.email ?? "";
      if (uid && (await handleExistingGoogleAccount(uid, userEmail))) return;
      if (uid) {
        useStore.getState().setUserId(uid);
        useStore.getState().markAccountLoaded(uid);
      }

      // Only set state if not a guest (guests already have state set)
      if (!guestHasState && stateToUse) {
        setStoreState(stateToUse);
      }

      // Wait for the Firestore write to settle so a fresh tab opened from
      // the welcome email reads back the correct selectedState.
      await useStore.getState().saveToFirestore();

      await handlePostSignup(uid, userEmail);
    } catch (err) {
      setError(accountError(err, "googleError"));
    } finally {
      setLoading(false);
    }
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      return setError("signup.passwordsDontMatch");
    }

    if (password.length < 6) {
      return setError("signup.passwordTooShort");
    }

    setLoading(true);

    try {
      // Set email consent preference before creating account
      setStoreEmailConsent(emailConsent);

      // Create user account
      await signup(email, password);

      // Seed userId in the store before saving state. Without this,
      // saveToFirestore (called by setSelectedState) bails because the
      // AuthContext's onAuthStateChanged listener hasn't populated userId
      // yet, leaving Firestore without a selectedState. The welcome email
      // link would then bounce the user back to onboarding.
      const uid = auth.currentUser?.uid ?? "";
      if (uid) {
        useStore.getState().setUserId(uid);
        // signup() just created this account, so there is nothing to overwrite.
        useStore.getState().markAccountLoaded(uid);
      }

      // Only set state if not a guest (guests already have state set)
      if (!guestHasState && selectedState) {
        setStoreState(selectedState);
      }

      // Wait for the Firestore write to settle so a fresh tab opened from
      // the welcome email reads back the correct selectedState.
      await useStore.getState().saveToFirestore();

      await handlePostSignup(uid, email);
    } catch (err) {
      setError(accountError(err, "signupError"));
      setLoading(false);
    }
  };

  // School-context banner shown on the credentials step
  const schoolBanner = schoolSlug ? (
    <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 px-4 py-3 rounded-lg mb-4 text-sm">
      🏫 {c.school}
    </div>
  ) : null;

  if (loadFailed && user) return <AccountLoadRetry uid={user.uid} />;

  return (
    <div className="bg-white dark:bg-gray-900 relative flex items-center justify-center py-12 px-4 min-h-[calc(100vh-200px)]">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
      <Card className="relative w-full max-w-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            {guestHasState ? t("signup.saveYourProgress") : t("common.createAccount")}
          </CardTitle>
          <CardDescription className="text-center">
            {guestHasState
              ? t("signup.createFreeAccountCloud")
              : redirectExamName
                ? c.examSignup(redirectExamName)
                : isTeachOrQuizDestination(redirectTo) ? c.signup : t("signup.signUpToStart")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {schoolBanner}

          {error && (
            <div id="auth-error" role="alert" className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-4">
              {error === "signup.passwordsDontMatch" || error === "signup.passwordTooShort" ? t(error) : c[error]}
            </div>
          )}

          <div className="space-y-4">
            {/* Google Sign-In — hidden in the native app: Google blocks
                OAuth inside embedded WebViews, and offering it on iOS
                would require adding Sign in with Apple (guideline 4.8) */}
            {!isNative && (
              <>
                <WebViewGoogleWarning
                  onGoogleSignIn={handleGoogleSignIn}
                  disabled={loading}
                />

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white dark:bg-gray-900 px-2 text-muted-foreground">{t("common.orSignUpWithEmail")}</span>
                  </div>
                </div>
              </>
            )}

              {/* Email/Password Form */}
              <form onSubmit={handleStep2Submit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t("common.email")}</Label>
                  <Input
                    id="email"
                aria-describedby={error ? "auth-error" : undefined}
                autoComplete="email"
                    type="email"
                    placeholder={t("common.email")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{t("common.password")}</Label>
                  <Input
                    id="password"
                aria-describedby={error ? "auth-error" : undefined}
                autoComplete="new-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t("common.confirmPassword")}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <label className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emailConsent}
                    onChange={(e) => setEmailConsent(e.target.checked)}
                    className="mt-1 cursor-pointer"
                    disabled={loading}
                  />
                  <span>
                    {c.consent}{" "}
                    <Link href="/privacy" className="text-brand-dark underline" target="_blank">
                      {t("footer.privacyPolicy")}
                    </Link>
                  </span>
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    onClick={() => guestHasState ? router.push("/dmv/dashboard") : router.back()}
                    disabled={loading}
                    className="h-auto min-h-10 w-full whitespace-normal bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 border-2 border-gray-300 dark:border-gray-700"
                  >
                    {guestHasState ? t("signup.continueAsGuest") : t("common.back")}
                  </Button>
                  <Button type="submit" className="h-auto min-h-10 w-full whitespace-normal bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200" disabled={loading}>
                    {loading ? t("signup.creatingAccount") : guestHasState ? t("signup.saveProgress") : t("common.createAccount")}
                  </Button>
                </div>
              </form>

            <div className="text-center text-sm text-gray-600 dark:text-gray-300">
              {t("common.alreadyHaveAccount")}{" "}
              <Link href={redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : "/login"} className="text-brand-dark underline underline-offset-2 hover:decoration-2 font-semibold">
                {t("common.logIn")}
              </Link>
            </div>

            <p className="text-center text-xs text-gray-500 dark:text-gray-400">
              {c.agreement(
                <Link key="terms" href="/terms" className="underline">{c.terms}</Link>,
                <Link key="privacy" href="/privacy" className="underline">{t("footer.privacyPolicy")}</Link>,
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignupPage() {
  const { t } = useTranslation();
  return (
    <Suspense fallback={
      <div className="bg-white dark:bg-gray-900 relative min-h-[80vh] flex items-center justify-center">
        <div className="animate-pulse text-gray-500 dark:text-gray-400">{t("common.loading")}</div>
      </div>
    }>
      <SignupPageContent />
    </Suspense>
  );
}
