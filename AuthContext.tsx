import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile as updateFirebaseProfile,
  reload,
  User as FirebaseUser,
} from 'firebase/auth';
import { User } from '../types';
import { firebaseAuth, isFirebaseConfigured } from '../lib/firebase';

export interface GoogleAccount {
  email: string;
  name: string;
  avatar: string;
  subtext?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: Partial<User> & { password?: string }) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (account?: GoogleAccount) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updatedData: Partial<User>) => void;
  switchDemoUser: (userId: string) => void;
  availableDemoUsers: User[];
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalInitialTab: 'login' | 'register';
  setAuthModalInitialTab: (tab: 'login' | 'register') => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isGoogleChooserOpen: boolean;
  setIsGoogleChooserOpen: (open: boolean) => void;
  googleAccounts: GoogleAccount[];
  addGoogleAccount: (account: GoogleAccount) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

function mapFirebaseUser(firebaseUser: FirebaseUser): User {
  return {
    id: firebaseUser.uid,
    name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'TalentAI User',
    email: firebaseUser.email || '',
    avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'TalentAI User')}`,
    title: 'Software & IT Professional',
    experienceYears: 0,
    education: '',
    location: '',
    preferredWorkType: 'Any',
    skills: [],
    resumeText: '',
    createdAt: new Date(firebaseUser.metadata.creationTime || Date.now()).toISOString().slice(0, 10),
    authProvider: firebaseUser.providerData.some(p => p.providerId === 'google.com') ? 'google' : 'email',
  };
}

function friendlyAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code || '';
  const messages: Record<string, string> = {
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/user-not-found': 'Email or password is incorrect.',
    'auth/wrong-password': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'An account already exists for this email. Sign in instead.',
    'auth/weak-password': 'Use a stronger password with at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Wait a while and try again.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase Console.',
    'auth/unauthorized-domain': 'This domain is not authorized in Firebase Console.',
  };
  return messages[code] || 'Authentication failed. Check your details and Firebase configuration.';
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<'login' | 'register'>('register');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isGoogleChooserOpen, setIsGoogleChooserOpen] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthLoading(false);
      return;
    }
    return onAuthStateChanged(firebaseAuth, async firebaseUser => {
      if (!firebaseUser) {
        setUser(null);
        setAuthLoading(false);
        return;
      }
      try {
        await reload(firebaseUser);
        if (firebaseUser.email && !firebaseUser.emailVerified &&
            !firebaseUser.providerData.some(p => p.providerId === 'google.com')) {
          await signOut(firebaseAuth);
          setUser(null);
        } else {
          setUser(mapFirebaseUser(firebaseUser));
        }
      } catch {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    });
  }, []);

  const login = async (email: string, password?: string) => {
    if (!isFirebaseConfigured) return { success: false, error: 'Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.' };
    if (!password) return { success: false, error: 'Enter your password.' };
    try {
      const credential = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
      await reload(credential.user);
      if (!credential.user.emailVerified) {
        await signOut(firebaseAuth);
        return { success: false, error: 'Verify your email using the link we sent before signing in.' };
      }
      setUser(mapFirebaseUser(credential.user));
      setIsAuthModalOpen(false);
      return { success: true };
    } catch (error) {
      return { success: false, error: friendlyAuthError(error) };
    }
  };

  const register = async (userData: Partial<User> & { password?: string }) => {
    if (!isFirebaseConfigured) return { success: false, error: 'Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.' };
    if (!userData.email || !userData.name || !userData.password) {
      return { success: false, error: 'Full name, email, and password are required.' };
    }
    try {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, userData.email.trim(), userData.password);
      await updateFirebaseProfile(credential.user, { displayName: userData.name.trim() });
      await sendEmailVerification(credential.user);
      await signOut(firebaseAuth);
      setUser(null);
      return { success: true };
    } catch (error) {
      return { success: false, error: friendlyAuthError(error) };
    }
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured) {
      setIsAuthModalOpen(true);
      throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.');
    }
    try {
      const result = await signInWithPopup(firebaseAuth, googleProvider);
      setUser(mapFirebaseUser(result.user));
      setIsAuthModalOpen(false);
      setIsGoogleChooserOpen(false);
    } catch (error) {
      throw new Error(friendlyAuthError(error));
    }
  };

  const logout = async () => {
    await signOut(firebaseAuth);
    setUser(null);
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!user) return;
    const next = { ...user, ...updatedData };
    setUser(next);
    if (firebaseAuth.currentUser && updatedData.name) {
      void updateFirebaseProfile(firebaseAuth.currentUser, { displayName: updatedData.name });
    }
  };

  // Demo-account switching is intentionally disabled: it bypassed real authentication.
  const switchDemoUser = (_userId: string) => undefined;
  const addGoogleAccount = (_account: GoogleAccount) => undefined;

  return (
    <AuthContext.Provider value={{
      user, isAuthenticated: !!user, authLoading, login, register, loginWithGoogle, logout,
      updateProfile, switchDemoUser, availableDemoUsers: [], isAuthModalOpen, setIsAuthModalOpen,
      authModalInitialTab, setAuthModalInitialTab, isProfileModalOpen, setIsProfileModalOpen,
      isGoogleChooserOpen, setIsGoogleChooserOpen, googleAccounts: [], addGoogleAccount,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
