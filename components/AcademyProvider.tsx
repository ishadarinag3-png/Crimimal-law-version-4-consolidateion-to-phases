'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  signOutUser,
  isSoleOwnerUser,
  handleFirestoreError,
  OperationType,
} from '@/lib/firebase';
import type { LanguageMode, ThemeMode } from '@/lib/legal-data';

export type ReadingWidthMode = 'narrow' | 'standard' | 'wide';
export type ReadingFontSizeMode = 'normal' | 'large' | 'xlarge';

export interface LastVisitedRecord {
  title: string;
  href: string;
  directoryTitle: string;
  directoryHref: string;
  visitedAt: string;
}

export interface LessonProgressMap {
  [lessonId: string]: {
    completed: boolean;
    mcqScore: number;
    mcqTotal: number;
    courseSlug: string;
  };
}

interface AcademyContextValue {
  user: User | null;
  authReady: boolean;
  isOwner: boolean;
  language: LanguageMode;
  theme: ThemeMode;
  readingWidth: ReadingWidthMode;
  readingFontSize: ReadingFontSizeMode;
  scalesMotionEnabled: boolean;
  prefersReducedMotion: boolean;
  sidebarCollapsed: boolean;
  searchOpen: boolean;
  exploreSheetOpen: boolean;
  lastVisited: LastVisitedRecord | null;
  setLanguage: (lang: LanguageMode) => void;
  setTheme: (theme: ThemeMode) => void;
  setReadingWidth: (width: ReadingWidthMode) => void;
  setReadingFontSize: (size: ReadingFontSizeMode) => void;
  toggleScalesMotion: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setExploreSheetOpen: (open: boolean) => void;
  recordVisit: (visit: Omit<LastVisitedRecord, 'visitedAt'>) => void;
  signIn: () => Promise<void>;
  logOut: () => Promise<void>;
  authError: string | null;
  progressMap: LessonProgressMap;
  saveLessonProgress: (
    lessonId: string,
    courseSlug: string,
    completed: boolean,
    mcqScore: number,
    mcqTotal: number
  ) => Promise<void>;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

class AcademyErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          <div className="max-w-lg w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8">
            <p className="text-xs font-medium text-[var(--link-color)] mb-2">
              Criminal Law Practice Academy · Developed by Shergill
            </p>
            <h2 className="font-display text-2xl font-semibold mb-3">
              Application Notice
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mb-5 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                if (typeof window !== 'undefined') window.location.reload();
              }}
              className="px-4 py-2 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors"
            >
              Reload Academy
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [language, setLanguageState] = useState<LanguageMode>('en');
  const [theme, setThemeState] = useState<ThemeMode>('classical');
  const [readingWidth, setReadingWidthState] = useState<ReadingWidthMode>('standard');
  const [readingFontSize, setReadingFontSizeState] = useState<ReadingFontSizeMode>('normal');
  const [scalesMotionEnabled, setScalesMotionEnabled] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsedState] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [exploreSheetOpen, setExploreSheetOpen] = useState<boolean>(false);
  const [lastVisited, setLastVisited] = useState<LastVisitedRecord | null>(null);
  const [prefsHydrated, setPrefsHydrated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<LessonProgressMap>({});

  // Apply theme, reading width, and font size classes/attributes to <html> only after persisted preferences hydrate
  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.classList.remove('dark', 'reading-mode');
    if (theme === 'imperial') {
      root.classList.add('dark');
    } else if (theme === 'reading') {
      root.classList.add('reading-mode');
    }
    root.dataset.theme = theme;
  }, [theme, prefsHydrated]);

  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.dataset.readingWidth = readingWidth;
    root.dataset.readingSize = readingFontSize;
  }, [readingWidth, readingFontSize, prefsHydrated]);

  // Update html lang attribute for proper screen-reader & script shaping (E02.07)
  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.lang = language === 'pa' ? 'pa' : language === 'hi' ? 'hi' : 'en';
  }, [language, prefsHydrated]);

  // Hydrate persisted client preferences & reduced-motion media listener
  useEffect(() => {
    let cancelled = false;
    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const handleMotionChange = () => {
      if (cancelled || !mediaQuery) return;
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setScalesMotionEnabled(false);
      }
    };

    void Promise.resolve().then(() => {
      if (cancelled) return;
      const reduced = Boolean(mediaQuery?.matches);
      setPrefersReducedMotion(reduced);

      try {
        const savedTheme = localStorage.getItem('clpa_theme') as ThemeMode | null;
        if (savedTheme === 'classical' || savedTheme === 'imperial' || savedTheme === 'reading') {
          setThemeState(savedTheme);
        }
        const savedLang = localStorage.getItem('clpa_lang') as LanguageMode | null;
        if (savedLang === 'en' || savedLang === 'pa' || savedLang === 'hi' || savedLang === 'bilingual') {
          setLanguageState(savedLang);
        }
        const savedWidth = localStorage.getItem('clpa_reading_width') as ReadingWidthMode | null;
        if (savedWidth === 'narrow' || savedWidth === 'standard' || savedWidth === 'wide') {
          setReadingWidthState(savedWidth);
        }
        const savedSize = localStorage.getItem('clpa_reading_size') as ReadingFontSizeMode | null;
        if (savedSize === 'normal' || savedSize === 'large' || savedSize === 'xlarge') {
          setReadingFontSizeState(savedSize);
        }
        const savedMotion = localStorage.getItem('clpa_scales_motion');
        if (reduced) {
          setScalesMotionEnabled(false);
        } else if (savedMotion === 'paused') {
          setScalesMotionEnabled(false);
        } else if (savedMotion === 'running') {
          setScalesMotionEnabled(true);
        }
        const savedSidebar = localStorage.getItem('clpa_sidebar_collapsed');
        if (savedSidebar === 'true') {
          setSidebarCollapsedState(true);
        }
        const rawLastVisited = localStorage.getItem('clpa_last_visited');
        if (rawLastVisited) {
          const parsed = JSON.parse(rawLastVisited) as LastVisitedRecord;
          if (parsed && typeof parsed.href === 'string' && typeof parsed.title === 'string') {
            setLastVisited(parsed);
          }
        }
      } catch {
        // Ignore malformed localStorage
      } finally {
        setPrefsHydrated(true);
      }
    });

    if (mediaQuery && mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      cancelled = true;
      if (mediaQuery && mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  // Global keyboard shortcut Ctrl/Cmd + K for Search Foundation (E02.06)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Subscribe to Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsOwner(isSoleOwnerUser(currentUser));
      setAuthReady(true);

      if (!currentUser) {
        setProgressMap({});
        return;
      }

      const userPath = `users/${currentUser.uid}`;
      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          if (currentUser.emailVerified && currentUser.email) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              displayName: (currentUser.displayName || 'Advocate Learner').slice(0, 120),
              email: currentUser.email.slice(0, 200),
              preferredLanguage: 'en',
              themeMode: 'classical',
              role: isSoleOwnerUser(currentUser) ? 'admin' : 'student',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } else {
          const data = snap.data();
          if (
            data.preferredLanguage === 'en' ||
            data.preferredLanguage === 'pa' ||
            data.preferredLanguage === 'hi' ||
            data.preferredLanguage === 'bilingual'
          ) {
            setLanguageState(data.preferredLanguage);
          }
          if (
            data.themeMode === 'classical' ||
            data.themeMode === 'imperial' ||
            data.themeMode === 'reading'
          ) {
            setThemeState(data.themeMode);
          }
          if (data.role === 'admin' && currentUser.emailVerified) {
            setIsOwner(true);
          }
        }
      } catch (err) {
        console.error('Profile sync notice:', err);
      }

      try {
        const progQuery = query(
          collection(db, userPath, 'progress'),
          where('ownerId', '==', currentUser.uid),
          limit(50)
        );
        const progSnap = await getDocs(progQuery);
        const nextMap: LessonProgressMap = {};
        progSnap.forEach((docSnap) => {
          const d = docSnap.data();
          nextMap[docSnap.id] = {
            completed: Boolean(d.completed),
            mcqScore: Number(d.mcqScore || 0),
            mcqTotal: Number(d.mcqTotal || 0),
            courseSlug: String(d.courseSlug || ''),
          };
        });
        setProgressMap(nextMap);
      } catch (err) {
        console.error('Progress load notice:', err);
      }
    });

    return () => unsubscribe();
  }, []);

  const setLanguage = useCallback(
    (nextLang: LanguageMode) => {
      setLanguageState(nextLang);
      try {
        localStorage.setItem('clpa_lang', nextLang);
      } catch {
        // Ignore
      }
      if (user && user.emailVerified) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, {
          preferredLanguage: nextLang,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user]
  );

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setThemeState(nextTheme);
      try {
        localStorage.setItem('clpa_theme', nextTheme);
      } catch {
        // Ignore storage restrictions
      }
      if (user && user.emailVerified) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, {
          themeMode: nextTheme,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user]
  );

  const setReadingWidth = useCallback((width: ReadingWidthMode) => {
    setReadingWidthState(width);
    try {
      localStorage.setItem('clpa_reading_width', width);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setReadingFontSize = useCallback((size: ReadingFontSizeMode) => {
    setReadingFontSizeState(size);
    try {
      localStorage.setItem('clpa_reading_size', size);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleScalesMotion = useCallback(() => {
    setScalesMotionEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('clpa_scales_motion', next ? 'running' : 'paused');
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setSidebarCollapsed = useCallback((collapsed: boolean) => {
    setSidebarCollapsedState(collapsed);
    try {
      localStorage.setItem('clpa_sidebar_collapsed', String(collapsed));
    } catch {
      // Ignore
    }
  }, []);

  const recordVisit = useCallback((visit: Omit<LastVisitedRecord, 'visitedAt'>) => {
    const entry: LastVisitedRecord = {
      ...visit,
      visitedAt: new Date().toISOString(),
    };
    setLastVisited(entry);
    try {
      localStorage.setItem('clpa_last_visited', JSON.stringify(entry));
    } catch {
      // Ignore
    }
  }, []);

  const signIn = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Sign-in could not be completed.';
      setAuthError(msg);
    }
  }, []);

  const logOut = useCallback(async () => {
    setAuthError(null);
    await signOutUser();
  }, []);

  const saveLessonProgress = useCallback(
    async (
      lessonId: string,
      courseSlug: string,
      completed: boolean,
      mcqScore: number,
      mcqTotal: number
    ) => {
      setProgressMap((prev) => ({
        ...prev,
        [lessonId]: { completed, mcqScore, mcqTotal, courseSlug },
      }));

      if (!user || !user.emailVerified) return;

      const safeLessonId = lessonId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      const path = `users/${user.uid}/progress/${safeLessonId}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'progress', safeLessonId), {
          ownerId: user.uid,
          lessonId: safeLessonId,
          courseSlug: courseSlug.slice(0, 120),
          completed,
          mcqScore: Math.max(0, Math.min(mcqScore, mcqTotal)),
          mcqTotal: Math.max(0, Math.min(mcqTotal, 100)),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user]
  );

  return (
    <AcademyErrorBoundary>
      <AcademyContext.Provider
        value={{
          user,
          authReady,
          isOwner,
          language,
          theme,
          readingWidth,
          readingFontSize,
          scalesMotionEnabled,
          prefersReducedMotion,
          sidebarCollapsed,
          searchOpen,
          exploreSheetOpen,
          lastVisited,
          setLanguage,
          setTheme,
          setReadingWidth,
          setReadingFontSize,
          toggleScalesMotion,
          setSidebarCollapsed,
          setSearchOpen,
          setExploreSheetOpen,
          recordVisit,
          signIn,
          logOut,
          authError,
          progressMap,
          saveLessonProgress,
        }}
      >
        {children}
      </AcademyContext.Provider>
    </AcademyErrorBoundary>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}
