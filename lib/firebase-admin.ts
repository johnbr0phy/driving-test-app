import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getAuth, Auth } from 'firebase-admin/auth';

// Force REST transport instead of gRPC to avoid connectivity issues
process.env.FIRESTORE_PREFER_REST = 'true';

// Initialize Firebase Admin SDK
// Uses FIREBASE_SERVICE_ACCOUNT_KEY environment variable (JSON string)
// or GOOGLE_APPLICATION_CREDENTIALS file path

let firebaseAdminApp: App | null = null;
let firestoreDb: Firestore | null = null;
let adminAuth: Auth | null = null;

/**
 * The key is one line of JSON whose private_key holds escaped newlines. When
 * the env comes from a dotenv file (`vercel pull` before the GitHub Actions
 * production build, docs/claude/deploys.md), the loader turns those escapes
 * into real newlines inside the string, which JSON.parse rejects. Escape them
 * back and parse again.
 */
function parseServiceAccount(raw: string) {
  try {
    return JSON.parse(raw);
  } catch (error) {
    if (!/[\r\n]/.test(raw)) throw error;
    return JSON.parse(raw.replace(/\r?\n/g, "\\n"));
  }
}

function initializeFirebaseAdmin(): App {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  // Try to use service account from environment variable
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (serviceAccount) {
    try {
      const parsed = parseServiceAccount(serviceAccount);
      console.log('Firebase Admin: Using service account for project:', parsed.project_id);
      return initializeApp({
        credential: cert(parsed),
        projectId: parsed.project_id,
      });
    } catch (error) {
      console.error('Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY:', error);
      throw new Error(`Invalid FIREBASE_SERVICE_ACCOUNT_KEY: ${error instanceof Error ? error.message : 'Parse error'}`);
    }
  }

  // Fall back to default credentials (works in GCP environments)
  console.log('Firebase Admin: No service account key found, using default credentials');
  return initializeApp({
    projectId: 'driving-test-app-a5c67',
  });
}

function getAdminApp(): App {
  if (!firebaseAdminApp) {
    firebaseAdminApp = initializeFirebaseAdmin();
  }
  return firebaseAdminApp;
}

export function getAdminDb(): Firestore {
  if (!firestoreDb) {
    firestoreDb = getFirestore(getAdminApp());
  }
  return firestoreDb;
}

export function getAdminAuth(): Auth {
  if (!adminAuth) {
    adminAuth = getAuth(getAdminApp());
  }
  return adminAuth;
}
