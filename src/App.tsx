import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Home,
  Layers,
  LogIn,
  Moon,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { FlashcardsView } from './components/FlashcardsView';
import { ProgressView } from './components/ProgressView';
import { SyllabusView } from './components/SyllabusView';
import { TestsView, type LaunchTestRequest } from './components/TestsView';
import { TodayView } from './components/TodayView';
import { FLASHCARDS } from './data/flashcards';
import {
  auth,
  createCustomFlashcard,
  isInEmbeddedFrame,
  normalizeLocalhostUrl,
  onAuthStateChanged,
  removeCustomFlashcard,
  saveFlashcardProgress,
  saveMistakeCard,
  saveStudyProfile,
  saveTestAttempt,
  saveTopicProgress,
  signInWithGoogle,
  signOutUser,
  subscribeUserStudyData,
} from './lib/firebase';
import type {
  CustomFlashcard,
  Flashcard,
  FlashcardProgress,
  MistakeCard,
  Question,
  StudyProfile,
  TestAttempt,
  TopicProgress,
} from './types';

type TabId = 'today' | 'syllabus' | 'tests' | 'flashcards' | 'progress';

const DEFAULT_PROFILE: StudyProfile = {
  ownerId: '',
  displayName: 'Tamara',
  streakDays: 0,
  bestStreak: 0,
  lastStudyDate: '',
  dailyGoalQuestions: 20,
  targetScore: 115,
  examTurn: 'libre',
  totalXP: 0,
  baremoMonthsSNS: 0,
  baremoMonthsOther: 0,
  baremoCoursesPts: 0,
  baremoValenciano: 'none',
  baremoIdiomas: 'none',
  updatedAt: 0,
};

function computeUpdatedStreak(current: StudyProfile): {
  streakDays: number;
  bestStreak: number;
  lastStudyDate: string;
} {
  const today = new Date().toISOString().slice(0, 10);
  if (current.lastStudyDate === today) {
    return {
      streakDays: Math.max(1, current.streakDays),
      bestStreak: Math.max(current.bestStreak, Math.max(1, current.streakDays)),
      lastStudyDate: today,
    };
  }
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const nextStreak =
    current.lastStudyDate === yesterday ? current.streakDays + 1 : 1;
  return {
    streakDays: nextStreak,
    bestStreak: Math.max(current.bestStreak, nextStreak),
    lastStudyDate: today,
  };
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  );

  const [user, setUser] = useState<User | null>(null);
  const [authBanner, setAuthBanner] = useState<{
    message: string;
    showExternalLink: boolean;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [profile, setProfile] = useState<StudyProfile>(DEFAULT_PROFILE);
  const [topicProgress, setTopicProgress] = useState<Record<number, TopicProgress>>({});
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [mistakes, setMistakes] = useState<Record<string, MistakeCard>>({});
  const [flashcardProgress, setFlashcardProgress] = useState<
    Record<string, FlashcardProgress>
  >({});
  const [customFlashcards, setCustomFlashcards] = useState<CustomFlashcard[]>([]);

  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [pendingTestLaunch, setPendingTestLaunch] =
    useState<LaunchTestRequest | null>(null);
  const [flashcardTopicFilter, setFlashcardTopicFilter] = useState<number | null>(
    null
  );

  const standaloneUrl = useMemo(() => normalizeLocalhostUrl(), []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Attach Firestore listeners strictly inside onAuthStateChanged
  useEffect(() => {
    let unsubData: (() => void) | null = null;
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubData?.();
      unsubData = null;
      setUser(currentUser);

      if (!currentUser) {
        setProfile(DEFAULT_PROFILE);
        setTopicProgress({});
        setAttempts([]);
        setMistakes({});
        setFlashcardProgress({});
        setCustomFlashcards([]);
        return;
      }

      setAuthBanner(null);
      unsubData = subscribeUserStudyData(currentUser, {
        onProfile: (p) => {
          if (p) {
            setProfile(p);
          } else {
            const firstName =
              currentUser.displayName?.split(' ')[0] || 'Tamara';
            setProfile({
              ...DEFAULT_PROFILE,
              ownerId: currentUser.uid,
              displayName: firstName,
            });
          }
        },
        onTopicProgress: setTopicProgress,
        onAttempts: setAttempts,
        onMistakes: setMistakes,
        onFlashcardProgress: setFlashcardProgress,
        onCustomFlashcards: setCustomFlashcards,
        onError: (msg) => showToast(msg),
      });
    });

    return () => {
      unsubData?.();
      unsubAuth();
    };
  }, [showToast]);

  const handleSignIn = useCallback(async (): Promise<User | null> => {
    const res = await signInWithGoogle();
    if (res.user) {
      setAuthBanner(null);
      showToast('¡Conectada con tu cuenta de Google! Tu progreso ya se guarda.');
      return res.user;
    }
    if (res.needsExternalBrowser || isInEmbeddedFrame()) {
      setAuthBanner({
        message:
          res.errorMessage ||
          'Abre la aplicación directamente en tu navegador para iniciar sesión con Google.',
        showExternalLink: true,
      });
    } else if (res.errorMessage) {
      showToast(res.errorMessage);
    }
    return null;
  }, [showToast]);

  const requireAuthForSave = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    showToast('Inicia sesión con Google para guardar tu seguimiento en la nube.');
    return await handleSignIn();
  }, [handleSignIn, showToast]);

  // ===== Persist Topic Progress =====
  const handleUpdateTopic = async (
    topicId: number,
    patch: Partial<Omit<TopicProgress, 'ownerId' | 'topicId' | 'updatedAt'>>
  ) => {
    const u = await requireAuthForSave();
    if (!u) return;

    const prev = topicProgress[topicId];
    const next: TopicProgress = {
      ownerId: u.uid,
      topicId,
      status: patch.status ?? prev?.status ?? 'pending',
      confidence: patch.confidence ?? prev?.confidence ?? 0,
      rounds: patch.rounds ?? prev?.rounds ?? 0,
      minutesStudied: patch.minutesStudied ?? prev?.minutesStudied ?? 0,
      notes: (patch.notes ?? prev?.notes ?? '').slice(0, 2000),
      updatedAt: Date.now(),
    };

    await saveTopicProgress(next);

    // Update streak & XP gently
    const streak = computeUpdatedStreak(profile);
    const updatedProfile: StudyProfile = {
      ...profile,
      ownerId: u.uid,
      displayName: profile.displayName || u.displayName?.split(' ')[0] || 'Tamara',
      ...streak,
      totalXP: profile.totalXP + 10,
      updatedAt: Date.now(),
    };
    await saveStudyProfile(updatedProfile);
    showToast('Seguimiento del tema guardado');
  };

  // ===== Persist Completed Test Attempt + Automatic Mistake Reinforcement Queue =====
  const handleCompleteAttempt = async (
    attempt: Omit<TestAttempt, 'id' | 'ownerId'>,
    answersMap: Record<string, number>,
    questions: Question[]
  ) => {
    const u = await requireAuthForSave();
    if (!u) return;

    await saveTestAttempt({ ...attempt, ownerId: u.uid });

    const now = Date.now();
    // Update reinforcement queue for every answered question
    const updates: Promise<void>[] = [];
    for (const q of questions) {
      const chosen = answersMap[q.id];
      if (chosen === undefined) continue;
      const existing = mistakes[q.id];

      if (chosen !== q.correctIndex) {
        // Failed -> add/reset to box 1 for immediate reinforcement!
        updates.push(
          saveMistakeCard({
            ownerId: u.uid,
            questionId: q.id,
            topicId: q.topicId,
            failCount: (existing?.failCount ?? 0) + 1,
            consecutiveCorrect: 0,
            box: 1,
            mastered: false,
            lastSelectedOption: chosen,
            nextReviewAt: now,
            updatedAt: now,
          })
        );
      } else if (existing && !existing.mastered) {
        // Answered correctly on a previously failed question -> level up box!
        const nextConsec = existing.consecutiveCorrect + 1;
        const mastered = nextConsec >= 2;
        const nextBox = Math.min(4, existing.box + 1);
        const daysDelay = mastered ? 14 : 1;
        updates.push(
          saveMistakeCard({
            ownerId: u.uid,
            questionId: q.id,
            topicId: q.topicId,
            failCount: existing.failCount,
            consecutiveCorrect: nextConsec,
            box: nextBox,
            mastered,
            lastSelectedOption: chosen,
            nextReviewAt: now + daysDelay * 86400000,
            updatedAt: now,
          })
        );
      }
    }
    await Promise.all(updates);

    const earnedXP = attempt.correctCount * 5 + (attempt.passed ? 30 : 10);
    const streak = computeUpdatedStreak(profile);
    await saveStudyProfile({
      ...profile,
      ownerId: u.uid,
      displayName: profile.displayName || u.displayName?.split(' ')[0] || 'Tamara',
      ...streak,
      totalXP: profile.totalXP + earnedXP,
      updatedAt: now,
    });

    showToast(
      attempt.wrongCount > 0
        ? `Test guardado (+${earnedXP} XP) · ${attempt.wrongCount} fallos enviados a Refuerzo`
        : `¡Pleno impecable! Test guardado (+${earnedXP} XP)`
    );
  };

  // ===== Persist Flashcard SM-2 Rating =====
  const handleRateFlashcard = async (
    card: Flashcard,
    quality: 'hard' | 'medium' | 'easy'
  ) => {
    const u = await requireAuthForSave();
    if (!u) return;

    const prev = flashcardProgress[card.id];
    const now = Date.now();
    let easeFactor = prev?.easeFactor ?? 2.5;
    let repetitions = prev?.repetitions ?? 0;
    let intervalDays = 1;
    let status: 'new' | 'learning' | 'mastered' = 'learning';

    if (quality === 'hard') {
      repetitions = 0;
      intervalDays = 1;
      easeFactor = Math.max(1.3, easeFactor - 0.2);
      status = 'learning';
    } else if (quality === 'medium') {
      repetitions = Math.max(1, repetitions);
      intervalDays = 3;
      status = 'learning';
    } else {
      repetitions += 1;
      easeFactor = Math.min(3.2, easeFactor + 0.1);
      intervalDays = repetitions === 1 ? 4 : Math.min(60, Math.round((prev?.intervalDays || 4) * easeFactor));
      status = 'mastered';
    }

    await saveFlashcardProgress({
      ownerId: u.uid,
      cardId: card.id,
      topicId: card.topicId,
      easeFactor: Math.round(easeFactor * 100) / 100,
      intervalDays,
      repetitions,
      status,
      nextReviewAt: now + intervalDays * 86400000,
      updatedAt: now,
    });

    const streak = computeUpdatedStreak(profile);
    await saveStudyProfile({
      ...profile,
      ownerId: u.uid,
      displayName: profile.displayName || u.displayName?.split(' ')[0] || 'Tamara',
      ...streak,
      totalXP: profile.totalXP + 4,
      updatedAt: now,
    });
  };

  const handleCreateCustomCard = async (input: {
    topicId: number;
    front: string;
    back: string;
    mnemonic: string;
  }) => {
    const u = await requireAuthForSave();
    if (!u) return;
    const now = Date.now();
    await createCustomFlashcard({
      ownerId: u.uid,
      topicId: input.topicId,
      front: input.front,
      back: input.back,
      mnemonic: input.mnemonic,
      createdAt: now,
      updatedAt: now,
    });
    showToast('Ficha personal guardada en tu mazo');
  };

  const handleDeleteCustomCard = async (cardId: string) => {
    const u = await requireAuthForSave();
    if (!u) return;
    await removeCustomFlashcard(cardId);
    showToast('Ficha eliminada');
  };

  const handleUpdateProfile = async (
    patch: Partial<Omit<StudyProfile, 'ownerId' | 'updatedAt'>>
  ) => {
    const u = await requireAuthForSave();
    if (!u) return;
    await saveStudyProfile({
      ...profile,
      ...patch,
      ownerId: u.uid,
      updatedAt: Date.now(),
    });
    showToast('Baremo y preferencias guardados');
  };

  // Counts for badges
  const activeMistakesCount = useMemo(
    () => Object.values(mistakes).filter((m) => !m.mastered).length,
    [mistakes]
  );

  const dueFlashcardsCount = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => {
      const p = flashcardProgress[c.id];
      return !p || p.nextReviewAt <= now || p.status !== 'mastered';
    }).length;
  }, [flashcardProgress]);

  // Cross-tab navigation helpers
  const goTopic = (topicId: number) => {
    setSelectedTopicId(topicId);
    setActiveTab('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchTest = (req: LaunchTestRequest) => {
    setPendingTestLaunch(req);
    setActiveTab('tests');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goTopicFlashcards = (topicId: number) => {
    setFlashcardTopicFilter(topicId);
    setActiveTab('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="brand-group">
          <img
            src="/opo-tamara-tcae/icon-192.png"
            alt="Icono Tamara TCAE"
            className="brand-icon"
          />
          <div className="brand-text">
            <p className="brand-title">Tamara TCAE</p>
            <p className="brand-subtitle">CO/30/24 · Hospital General València</p>
          </div>
        </div>

        <div className="top-actions">
          <button
            type="button"
            aria-label="Cambiar tema claro u oscuro"
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <button
              type="button"
              className="auth-chip connected"
              onClick={() => setActiveTab('progress')}
              title="Tu cuenta y progreso"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Perfil'}
                  className="auth-avatar"
                  referrerPolicy="no-referrer"
                />
              ) : null}
              <span>{profile.displayName || 'Tamara'}</span>
            </button>
          ) : (
            <button
              type="button"
              id="btn-header-signin"
              className="auth-chip"
              onClick={() => void handleSignIn()}
            >
              <LogIn size={15} />
              <span>Entrar</span>
            </button>
          )}
        </div>
      </header>

      {/* Embedded Webview / Popup Blocked Fallback Banner */}
      {authBanner && (
        <div style={{ padding: '12px 16px 0' }}>
          <div className="alert-banner alert-amber" role="alert">
            <div style={{ flex: 1 }}>
              <strong>Acceso con Google:</strong> {authBanner.message}
              {authBanner.showExternalLink && (
                <div style={{ marginTop: 8 }}>
                  <a
                    href={standaloneUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Abrir en navegador para iniciar sesión <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast}</span>
        </div>
      )}

      {/* Active Page */}
      <main className="page-content">
        {activeTab === 'today' && (
          <TodayView
            profile={profile}
            topicProgress={topicProgress}
            attempts={attempts}
            mistakes={mistakes}
            flashcardProgress={flashcardProgress}
            customFlashcardsCount={customFlashcards.length}
            dueFlashcardsCount={dueFlashcardsCount}
            isSignedIn={Boolean(user)}
            onStartSimulacro={() => launchTest({ mode: 'simulacro' })}
            onStartQuickTest={() => launchTest({ mode: 'rapido' })}
            onStartReinforcement={() => launchTest({ mode: 'refuerzo' })}
            onOpenTopic={goTopic}
            onGoSyllabus={() => {
              setSelectedTopicId(null);
              setActiveTab('syllabus');
            }}
            onGoTests={() => setActiveTab('tests')}
            onGoFlashcards={() => setActiveTab('flashcards')}
            onSignIn={() => void handleSignIn()}
          />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusView
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            topicProgress={topicProgress}
            mistakes={mistakes}
            onUpdateTopic={handleUpdateTopic}
            onStartTopicTest={(tid) =>
              launchTest({ mode: 'tema', topicId: tid, immediateFeedback: true })
            }
            onStartTopicFlashcards={goTopicFlashcards}
          />
        )}

        {activeTab === 'tests' && (
          <TestsView
            examTurn={profile.examTurn}
            mistakes={mistakes}
            pendingLaunch={pendingTestLaunch}
            onConsumeLaunch={() => setPendingTestLaunch(null)}
            onCompleteAttempt={handleCompleteAttempt}
            onOpenTopic={goTopic}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            initialTopicFilter={flashcardTopicFilter}
            onClearTopicFilter={() => setFlashcardTopicFilter(null)}
            flashcardProgress={flashcardProgress}
            customFlashcards={customFlashcards}
            mistakes={mistakes}
            onRateCard={handleRateFlashcard}
            onCreateCustomCard={handleCreateCustomCard}
            onDeleteCustomCard={handleDeleteCustomCard}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            profile={profile}
            userEmail={user?.email ?? null}
            topicProgress={topicProgress}
            attempts={attempts}
            mistakes={mistakes}
            theme={theme}
            onToggleTheme={() =>
              setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
            }
            onUpdateProfile={handleUpdateProfile}
            onStartReinforcement={() => launchTest({ mode: 'refuerzo' })}
            onOpenTopic={goTopic}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => {
              void signOutUser();
              showToast('Sesión cerrada');
            }}
          />
        )}
      </main>

      {/* Thumb-Zone Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="Navegación principal">
        <button
          type="button"
          id="nav-today"
          className={`nav-item ${activeTab === 'today' ? 'active' : ''}`}
          onClick={() => setActiveTab('today')}
        >
          <span className="nav-icon-wrap">
            <Home size={20} />
          </span>
          <span>Hoy</span>
        </button>

        <button
          type="button"
          id="nav-syllabus"
          className={`nav-item ${activeTab === 'syllabus' ? 'active' : ''}`}
          onClick={() => {
            setSelectedTopicId(null);
            setActiveTab('syllabus');
          }}
        >
          <span className="nav-icon-wrap">
            <BookOpen size={20} />
          </span>
          <span>Temario</span>
        </button>

        <button
          type="button"
          id="nav-tests"
          className={`nav-item ${activeTab === 'tests' ? 'active' : ''}`}
          onClick={() => setActiveTab('tests')}
        >
          <span className="nav-icon-wrap">
            <ClipboardCheck size={20} />
          </span>
          <span>Tests</span>
          {activeMistakesCount > 0 && (
            <span className="nav-badge-count">{activeMistakesCount}</span>
          )}
        </button>

        <button
          type="button"
          id="nav-flashcards"
          className={`nav-item ${activeTab === 'flashcards' ? 'active' : ''}`}
          onClick={() => setActiveTab('flashcards')}
        >
          <span className="nav-icon-wrap">
            <Layers size={20} />
          </span>
          <span>Fichas</span>
        </button>

        <button
          type="button"
          id="nav-progress"
          className={`nav-item ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          <span className="nav-icon-wrap">
            <TrendingUp size={20} />
          </span>
          <span>Refuerzo</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
