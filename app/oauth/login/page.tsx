'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  getAdditionalUserInfo,
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseApp from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { defaultEmailConsent } from '@/lib/privacyRegion';
import { interfaceLanguageChoice } from '@/lib/language';
import { useStore } from '@/store/useStore';

// The welcome email for an account made on this page. keepalive lets it
// finish while the page redirects back to the assistant; anything still
// missed is sent by /api/cron/welcome-backstop.
async function sendWelcome(userId: string) {
  fetch('/api/send-welcome-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await getAuth(firebaseApp).currentUser?.getIdToken()}` },
    keepalive: true,
    body: JSON.stringify({
      userId, signupUrl: window.location.href, emailConsent: defaultEmailConsent(),
      ...interfaceLanguageChoice(useStore.getState()),
    }),
  }).catch(() => {});
}

export default function OAuthLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
          <div className="animate-pulse text-gray-500 dark:text-gray-400">Loading...</div>
        </div>
      }
    >
      <OAuthLoginContent />
    </Suspense>
  );
}

interface PendingInfo {
  clientName: string;
  scope: string;
  redirectTo?: string;
}

function OAuthLoginContent() {
  const searchParams = useSearchParams();
  const pendingId = searchParams.get('pending') ?? '';

  const [pendingInfo, setPendingInfo] = useState<PendingInfo | null>(null);
  const [pendingError, setPendingError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [alreadyAuthorized, setAlreadyAuthorized] = useState(false);
  // Someone who arrives already signed in is asked before anything is granted:
  // a link alone must never hand an assistant access to the account.
  const [signedInUser, setSignedInUser] = useState<User | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  // Connecting from a chat app is many people's first contact with Tigertest,
  // so the consent screen can create the account too (same as /signup:
  // welcome email, email consent on).
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  // Fetch display info for consent screen (does not consume the pending record).
  useEffect(() => {
    if (!pendingId) {
      setPendingError('Missing authorization request. Please return to the MCP client and try again.');
      setAuthLoading(false);
      return;
    }

    fetch(`/api/mcp/oauth/complete?pendingId=${encodeURIComponent(pendingId)}`)
      .then((res) => {
        if (!res.ok) return res.json().then((d) => Promise.reject(d.error ?? 'Request not found'));
        return res.json() as Promise<PendingInfo>;
      })
      .then((info) => {
        setPendingInfo(info);
      })
      .catch((err: unknown) => {
        setPendingError(
          typeof err === 'string' ? err : 'Invalid or expired authorization request.',
        );
      })
      .finally(() => setAuthLoading(false));
  }, [pendingId]);

  // Notice an existing sign-in; the Allow button below completes it.
  useEffect(() => {
    const auth = getAuth(firebaseApp);
    return onAuthStateChanged(auth, (user) => setSignedInUser(user));
  }, []);

  async function completeAuthorization(idTokenPromise: Promise<string>) {
    setSubmitting(true);
    setFormError('');

    try {
      const idToken = await idTokenPromise;
      const res = await fetch('/api/mcp/oauth/complete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ pendingId }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? 'Authorization failed');
      }

      const { redirect_url } = (await res.json()) as { redirect_url: string };
      window.location.replace(redirect_url);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Authorization failed. Please try again.');
      setSubmitting(false);
      setAlreadyAuthorized(false);
    }
  }

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    try {
      const auth = getAuth(firebaseApp);
      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        sendWelcome(credential.user.uid);
        await completeAuthorization(credential.user.getIdToken());
        return;
      }
      const credential = await signInWithEmailAndPassword(auth, email, password);
      await completeAuthorization(credential.user.getIdToken());
    } catch (err: unknown) {
      const code =
        err instanceof Error && 'code' in err ? (err as { code?: string }).code : undefined;
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
        setFormError('Incorrect email or password.');
      } else if (code === 'auth/user-not-found') {
        setFormError('No account found with that email. Choose "Create an account" below.');
      } else if (code === 'auth/email-already-in-use') {
        setFormError('There is already an account with that email. Sign in instead.');
      } else if (code === 'auth/weak-password') {
        setFormError('Use a password of at least 6 characters.');
      } else if (code === 'auth/too-many-requests') {
        setFormError('Too many attempts. Please wait a moment and try again.');
      } else {
        setFormError(err instanceof Error ? err.message : 'Sign in failed.');
      }
      setSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setFormError('');
    setSubmitting(true);

    try {
      const auth = getAuth(firebaseApp);
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(auth, provider);
      // Connecting from a chat is many people's first contact: a new Google
      // account made here gets the welcome too.
      if (getAdditionalUserInfo(credential)?.isNewUser) sendWelcome(credential.user.uid);
      await completeAuthorization(credential.user.getIdToken());
    } catch (err: unknown) {
      const code =
        err instanceof Error && 'code' in err ? (err as { code?: string }).code : undefined;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setFormError('');
      } else {
        setFormError(err instanceof Error ? err.message : 'Google sign in failed.');
      }
      setSubmitting(false);
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="animate-pulse text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (pendingError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-red-600 dark:text-red-400">Invalid Link</CardTitle>
            <CardDescription className="text-center">{pendingError}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const clientName = pendingInfo?.clientName ?? 'an MCP client';

  if (alreadyAuthorized || submitting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Authorizing...</CardTitle>
            <CardDescription className="text-center">
              Completing authorization for {clientName}.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (signedInUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Connect Tigertest</CardTitle>
            <CardDescription className="text-center">
              Allow <span className="font-semibold">{clientName}</span> to read and update your Tigertest
              practice progress and quizzes?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {formError && (
                <div role="alert" className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded text-sm">
                  {formError}
                </div>
              )}
              <dl className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                {signedInUser.email && (
                  <div className="flex justify-between gap-4">
                    <dt>Your account</dt>
                    <dd className="font-medium text-gray-900 dark:text-gray-50 truncate">{signedInUser.email}</dd>
                  </div>
                )}
                {pendingInfo?.redirectTo && (
                  <div className="flex justify-between gap-4">
                    <dt>You will be sent to</dt>
                    <dd className="font-medium text-gray-900 dark:text-gray-50 truncate">{pendingInfo.redirectTo}</dd>
                  </div>
                )}
              </dl>
              <Button
                type="button"
                className="w-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200"
                onClick={() => {
                  setAlreadyAuthorized(true);
                  completeAuthorization(signedInUser.getIdToken());
                }}
              >
                Allow
              </Button>
              <p className="text-center text-sm text-gray-600 dark:text-gray-300">
                Only allow this if you just asked to connect Tigertest.{' '}
                <button
                  type="button"
                  className="underline font-medium text-gray-900 dark:text-gray-50"
                  onClick={() => signOut(getAuth(firebaseApp))}
                >
                  Use a different account
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 relative flex flex-1 items-center justify-center py-12 px-4 min-h-screen">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
      <Card className="relative w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Connect Tigertest</CardTitle>
          <CardDescription className="text-center">
            {mode === 'signup' ? 'Create a free account' : 'Sign in'} to let <span className="font-semibold">{clientName}</span> quiz you and keep your
            Tigertest progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formError && (
              <div id="auth-error" role="alert" className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded text-sm">
                {formError}
              </div>
            )}

            {/* Google Sign-In */}
            <Button
              type="button"
              className="w-full bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 border-2 border-gray-300 dark:border-gray-700"
              onClick={handleGoogleSignIn}
              disabled={submitting}
            >
              <svg aria-hidden="true" className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white dark:bg-gray-900 px-2 text-muted-foreground">or continue with email</span>
              </div>
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  aria-describedby={formError ? "auth-error" : undefined}
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  aria-describedby={formError ? "auth-error" : undefined}
                  type="password"
                  placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••'}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200"
                disabled={submitting}
              >
                {submitting ? (mode === 'signup' ? 'Creating account...' : 'Signing in...') : mode === 'signup' ? 'Create account and connect' : 'Sign in and connect'}
              </Button>
            </form>

            <p className="text-center text-sm text-gray-600 dark:text-gray-300">
              {mode === 'signup' ? 'Already have an account?' : 'New to Tigertest?'}{' '}
              <button
                type="button"
                className="underline font-medium text-gray-900 dark:text-gray-50"
                onClick={() => {
                  setMode(mode === 'signup' ? 'signin' : 'signup');
                  setFormError('');
                }}
                disabled={submitting}
              >
                {mode === 'signup' ? 'Sign in' : 'Create an account'}
              </button>
            </p>

            <p className="text-center text-xs text-gray-500 dark:text-gray-400">
              By signing in, you allow {clientName} to read and update your Tigertest practice test
              progress.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
