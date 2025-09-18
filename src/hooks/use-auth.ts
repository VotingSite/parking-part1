import { useEffect, useState } from 'react';
import { auth, googleProvider, db } from '@/integrations/firebase/client';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const mapUser = (fbUser: FirebaseUser | null): User | null => {
  if (!fbUser) return null;
  const email = fbUser.email || '';
  return {
    id: fbUser.uid,
    email,
    name: fbUser.displayName || (email ? email.split('@')[0] : 'User'),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
  };
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    const ensureUserDoc = async (fbUser: FirebaseUser | null) => {
      if (!fbUser) return;
      try {
        await setDoc(doc(db, 'users', fbUser.uid), {
          uid: fbUser.uid,
          email: fbUser.email || '',
          name: fbUser.displayName || '',
          provider: fbUser.providerData?.[0]?.providerId || 'unknown',
          createdAt: serverTimestamp(),
        }, { merge: true });
      } catch {}
    };

    getRedirectResult(auth).then(async (res) => {
      if (res?.user) await ensureUserDoc(res.user);
    }).catch(() => {});

    const unsub = onAuthStateChanged(auth, (fbUser) => {
      const user = mapUser(fbUser);
      setAuthState({
        user,
        isLoading: false,
        isAuthenticated: !!user,
      });
      if (fbUser) ensureUserDoc(fbUser);
    });
    return () => unsub();
  }, []);

  const login = async (email: string, password: string, name?: string, phone?: string) => {
    try {
      if (name) {
        // Sign up flow
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name && cred.user) {
          await updateProfile(cred.user, { displayName: name });
        }
        if (cred.user) {
          try {
            await setDoc(doc(db, 'users', cred.user.uid), {
              uid: cred.user.uid,
              email: cred.user.email,
              name: name || '',
              phone: phone || '',
              createdAt: serverTimestamp(),
              provider: 'password',
            }, { merge: true });
          } catch {}
        }
      } else {
        // Sign in flow
        await signInWithEmailAndPassword(auth, email, password);
      }
      return { success: true };
    } catch (e: any) {
      let message = 'Authentication failed';
      const code = e?.code || '';
      if (code === 'auth/email-already-in-use') message = 'Email already in use';
      else if (code === 'auth/invalid-email') message = 'Invalid email address';
      else if (code === 'auth/weak-password') message = 'Password should be at least 6 characters';
      else if (code === 'auth/user-not-found' || code === 'auth/wrong-password') message = 'Incorrect email or password';
      return { success: false, error: message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const inIframe = typeof window !== 'undefined' && window.self !== window.top;
      if (inIframe) {
        await signInWithRedirect(auth, googleProvider);
        return { success: true };
      }
      const res = await signInWithPopup(auth, googleProvider);
      if (res.user) {
        await setDoc(doc(db, 'users', res.user.uid), {
          uid: res.user.uid,
          email: res.user.email || '',
          name: res.user.displayName || '',
          provider: 'google',
          createdAt: serverTimestamp(),
        }, { merge: true });
      }
      return { success: true };
    } catch (e: any) {
      const code = e?.code || '';
      let message = 'Google sign-in failed';
      if (code === 'auth/popup-blocked') message = 'Popup blocked by browser';
      else if (code === 'auth/popup-closed-by-user') message = 'Popup closed before completing sign in';
      else if (code === 'auth/cancelled-popup-request') message = 'Please try again';
      else if (code === 'auth/unauthorized-domain') message = 'Authorize this domain in Firebase Authentication settings';
      return { success: false, error: `${message}${code ? ` (${code})` : ''}` };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setAuthState({ user: null, isLoading: false, isAuthenticated: false });
  };

  return { ...authState, login, loginWithGoogle, logout };
};
