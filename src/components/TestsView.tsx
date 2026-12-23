import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BLOCK_META,
  CONVOCATORIA,
  calculateExamScore150,
  getExamConfig,
} from '../data/convocatoria';
import questionsRaw from '../data/questions.json';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import videoInsightsRaw from '../data/videoInsights.json';
import type {
  BlockId,
  ExamTurn,
  MistakeCard,
  Question,
  TestAttempt,
  TestMode,
  TopicVideoSummary,
} from '../types';

const ALL_QUESTIONS = questionsRaw as Question[];
const QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);
const VIDEO_INSIGHTS = videoInsightsRaw as Record<string, TopicVideoSummary>;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const GENERIC_STOPWORDS = new Set([
  'respuesta', 'respuestas', 'correcta', 'correctas', 'incorrecta', 'incorrectas',
  'siguiente', 'siguientes', 'todas', 'todos', 'ninguna', 'ninguno', 'segun', 'sobre',
  'entre', 'cuando', 'donde', 'cuales', 'quien', 'puede', 'pueden', 'deben', 'tienen',
  'tiene', 'siempre', 'nunca', 'paciente', 'pacientes', 'sanitario', 'sanitaria',
  'sanitarios', 'sanitarias', 'personal', 'general', 'salud', 'sistema', 'decreto',
  'articulo', 'norma', 'valenciana', 'comunitat', 'generalitat', 'conselleria',
  'hospital', 'enfermeria', 'auxiliar', 'cuidados', 'examen', 'pregunta', 'trampa',
  'consejo', 'clase', 'video', 'minuto', 'mediante', 'desde', 'hasta', 'durante',
  'antes', 'despues', 'tambien', 'siendo', 'estos', 'estas', 'aquellos', 'aquellas',
  'senale', 'indique', 'cierto', 'cierta', 'falso', 'falsa', 'verdadera', 'verdadero',
]);

function extractDomainTokens(text: string): Set<string> {
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  const tokens = normalized.match(/[a-z0-9]{5,}/g) || [];
  const out = new Set<string>();
  for (const tok of tokens) {
    if (!GENERIC_STOPWORDS.has(tok)) out.add(tok);
  }
  return out;
}

function findRelevantVideoTip(
  q: Question,
  videoInsight?: TopicVideoSummary
): TopicVideoSummary['tips'][number] | null {
  if (!videoInsight || !videoInsight.tips.length) return null;
  const qTokens = extractDomainTokens(`${q.question} ${q.options[q.correctIndex] || ''}`);
  if (qTokens.size === 0) return null;

  let bestTip: TopicVideoSummary['tips'][number] | null = null;
  let bestScore = 0;
  for (const tip of videoInsight.tips) {
    const tipTokens = extractDomainTokens(tip.highlight);
    let overlap = 0;
    for (const tok of qTokens) {
      if (tipTokens.has(tok)) overlap++;
    }
    if (overlap > bestScore) {
      bestScore = overlap;
      bestTip = tip;
    }
  }
  return bestScore >= 2 ? bestTip : null;
}

export interface LaunchTestRequest {
  mode: TestMode;
  topicId?: number;
  block?: BlockId;
  questionIds?: string[];
  immediateFeedback?: boolean;
  customLabel?: string;
  timeLimitMin?: number | null;
}

interface TestsViewProps {
  examTurn: ExamTurn;
  mistakes: Record<string, MistakeCard>;
  pendingLaunch: LaunchTestRequest | null;
  onConsumeLaunch: () => void;
  onCompleteAttempt: (
    attempt: Omit<TestAttempt, 'id' | 'ownerId'>,
    answersMap: Record<string, number>,
    questions: Question[]
  ) => Promise<void>;
  onOpenTopic: (topicId: number) => void;
}

interface ActiveSession {
  mode: TestMode;
  label: string;
  topicId: number;
  immediateFeedback: boolean;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, number>; // questionId -> chosen option index (0..3)
  flagged: Record<string, boolean>;
  startedAt: number;
  timeLimitSec: number | null;
  remainingSec: number | null;
  finished: boolean;
  saved: boolean;
}

export const TestsView: React.FC<TestsViewProps> = ({
  examTurn,
  mistakes,
  pendingLaunch,
  onConsumeLaunch,
  onCompleteAttempt,
  onOpenTopic,
}) => {
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<number>(14);
  const [immediatePref, setImmediatePref] = useState<boolean>(true);
  const [showNavGrid, setShowNavGrid] = useState(false);

  const activeMistakeCards = useMemo(() => {
    return Object.values(mistakes)
      .filter((m) => !m.mastered)
      .sort((a, b) => a.nextReviewAt - b.nextReviewAt || b.failCount - a.failCount);
  }, [mistakes]);

  const chguv25Ids = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.id.startsWith('q_chguv25_')).map((q) => q.id),
    []
  );
  const chguv24Ids = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.id.startsWith('q_chguv24_')).map((q) => q.id),
    []
  );
  const updates2026Ids = useMemo(
    () =>
      ALL_QUESTIONS.filter(
        (q) =>
          q.updatedOfficial &&
          !q.id.startsWith('q_chguv25_') &&
          !q.id.startsWith('q_chguv24_')
      ).map((q) => q.id),
    []
  );

  const startSession = (req: LaunchTestRequest) => {
    let pool: Question[] = [];
    let label = '';
    let topicId = req.topicId ?? 0;
    let timeLimitSec: number | null = null;
    let immediateFeedback = req.immediateFeedback ?? immediatePref;

    if (req.questionIds && req.questionIds.length > 0) {
      pool = req.questionIds
        .map((id) => QUESTIONS_BY_ID[id])
        .filter((q): q is Question => Boolean(q));
      label = req.customLabel ?? 'Refuerzo de fallos de este test';
      immediateFeedback = req.immediateFeedback ?? true;
      timeLimitSec = req.timeLimitMin ? req.timeLimitMin * 60 : null;
    } else if (req.mode === 'simulacro') {
      const cfg = getExamConfig(examTurn);
      const genPool = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block === 'general')
      ).slice(0, cfg.general);
      const normPool = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block === 'normativa')
      ).slice(0, cfg.normativa);
      const espPool = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block === 'especifico')
      ).slice(0, cfg.especifico);
      pool = [...genPool, ...normPool, ...espPool];
      label =
        examTurn === 'interna'
          ? 'Simulacro Oficial CO/30/24 (Prom. Interna · 43 preg.)'
          : 'Simulacro Oficial CO/30/24 (Turno Libre · 50 preg.)';
      timeLimitSec = cfg.minutes * 60;
      immediateFeedback = false;
    } else if (req.mode === 'rapido') {
      // Weighted 80% specific + 20% general/normativa
      const esp = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block === 'especifico')
      ).slice(0, 8);
      const other = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block !== 'especifico')
      ).slice(0, 2);
      pool = shuffle([...esp, ...other]);
      label = 'Test Rápido Express (10 preg.)';
      timeLimitSec = 6 * 60;
      immediateFeedback = true;
    } else if (req.mode === 'refuerzo') {
      pool = activeMistakeCards
        .map((m) => QUESTIONS_BY_ID[m.questionId])
        .filter((q): q is Question => Boolean(q))
        .slice(0, 20);
      label = `Refuerzo Inteligente (${pool.length} fallos)`;
      immediateFeedback = true;
    } else if (req.mode === 'bloque' && req.block) {
      pool = shuffle(
        ALL_QUESTIONS.filter((q) => TOPICS_BY_ID[q.topicId]?.block === req.block)
      ).slice(0, 20);
      label = `Bloque ${BLOCK_META[req.block].shortName} (20 preg.)`;
    } else if (req.mode === 'tema') {
      const tid = req.topicId ?? selectedTopicId;
      topicId = tid;
      pool = shuffle(ALL_QUESTIONS.filter((q) => q.topicId === tid)).slice(0, 20);
      const t = TOPICS_BY_ID[tid];
      label = `${t?.officialCode ?? `T${tid}`}: ${t?.shortTitle ?? ''}`;
    }

    if (pool.length === 0) return;

    setSession({
      mode: req.mode,
      label,
      topicId,
      immediateFeedback,
      questions: pool,
      currentIndex: 0,
      answers: {},
      flagged: {},
      startedAt: Date.now(),
      timeLimitSec,
      remainingSec: timeLimitSec,
      finished: false,
      saved: false,
    });
    setShowNavGrid(false);
  };

  // Consume external launch trigger (from Today, Syllabus, or Progress views)
  useEffect(() => {
    if (pendingLaunch) {
      startSession(pendingLaunch);
      onConsumeLaunch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingLaunch]);

  // Countdown timer for timed exams
  useEffect(() => {
    if (!session || session.finished || session.remainingSec === null) return;
    const id = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.finished || prev.remainingSec === null) return prev;
        if (prev.remainingSec <= 1) {
          return { ...prev, remainingSec: 0 };
        }
        return { ...prev, remainingSec: prev.remainingSec - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [session?.finished, session?.remainingSec !== null]);

  const finishSession = async (current: ActiveSession) => {
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;
    const wrongQuestionIds: string[] = [];

    for (const q of current.questions) {
      const chosen = current.answers[q.id];
      if (chosen === undefined) {
        blankCount++;
      } else if (chosen === q.correctIndex) {
        correctCount++;
      } else {
        wrongCount++;
        wrongQuestionIds.push(q.id);
      }
    }

    const { score150, passed } = calculateExamScore150(
      correctCount,
      wrongCount,
      current.questions.length
    );
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - current.startedAt) / 1000)
    );

    const finishedState: ActiveSession = {
      ...current,
      finished: true,
      saved: false,
    };
    setSession(finishedState);

    try {
      await onCompleteAttempt(
        {
          mode: current.mode,
          label: current.label.slice(0, 120),
          topicId: current.topicId,
          totalQuestions: current.questions.length,
          correctCount,
          wrongCount,
          blankCount,
          netScore150: score150,
          passed,
          durationSeconds,
          wrongQuestionIds: wrongQuestionIds.slice(0, 60),
          createdAt: Date.now(),
        },
        current.answers,
        current.questions
      );
      setSession((prev) => (prev ? { ...prev, saved: true } : prev));
    } catch {
      // Error surfaced via toast in App
    }
  };

  // Auto-submit if countdown hits 0
  useEffect(() => {
    if (session && !session.finished && session.remainingSec === 0) {
      void finishSession(session);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.remainingSec]);

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ===== RESULTS & REINFORCEMENT SCREEN =====
  if (session && session.finished) {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const wrongList: { q: Question; chosen: number }[] = [];

    for (const q of session.questions) {
      const c = session.answers[q.id];
      if (c === undefined) blank++;
      else if (c === q.correctIndex) correct++;
      else {
        wrong++;
        wrongList.push({ q, chosen: c });
      }
    }

    const { netCorrect, score150, passed } = calculateExamScore150(
      correct,
      wrong,
      session.questions.length
    );

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <section
          className="card-hero"
          style={
            passed
              ? undefined
              : {
                  background:
                    'linear-gradient(155deg, hsl(14, 58%, 26%) 0%, hsl(204, 34%, 15%) 100%)',
                }
          }
        >
          <p className="hero-eyebrow">{session.label}</p>
          <h1 className="hero-title">
            {passed
              ? '¡Superas el corte oficial!'
              : '¡Buen entrenamiento, vamos a reforzar!'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, margin: '8px 0 14px' }}>
            <span className="mono" style={{ fontSize: '2.3rem', fontWeight: 800 }}>
              {score150.toFixed(2)}
            </span>
            <span style={{ opacity: 0.85, fontSize: '0.95rem', fontWeight: 600 }}>
              / 150 pts · Corte: {CONVOCATORIA.corteMinimoPts}
            </span>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat">
              <span className="hero-stat-value">{correct}</span>
              <span className="hero-stat-label">Aciertos</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">{wrong}</span>
              <span className="hero-stat-label">Fallos (−{(wrong / 3).toFixed(1)})</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">{blank}</span>
              <span className="hero-stat-label">En blanco</span>
            </div>
          </div>
          <p style={{ margin: '12px 0 0', fontSize: '0.78rem', opacity: 0.86 }}>
            Aciertos netos: <strong>{netCorrect}</strong> / {session.questions.length}{' '}
            {session.saved ? '· Guardado en tu historial' : ''}
          </p>
        </section>

        <div style={{ display: 'flex', gap: 8 }}>
          {wrongList.length > 0 && (
            <button
              type="button"
              id="btn-retry-wrong-now"
              className="btn btn-warm"
              style={{ flex: 1 }}
              onClick={() =>
                startSession({
                  mode: 'refuerzo',
                  questionIds: wrongList.map((w) => w.q.id),
                  immediateFeedback: true,
                })
              }
            >
              <RotateCcw size={17} />
              Reforzar estos {wrongList.length} fallos
            </button>
          )}
          <button
            type="button"
            className="btn btn-outline"
            style={{ flex: wrongList.length > 0 ? 0 : 1 }}
            onClick={() => setSession(null)}
          >
            Salir
          </button>
        </div>

        {wrongList.length > 0 && (
          <>
            <div className="section-header">
              <h2 className="section-title">Revisión didáctica de tus fallos</h2>
              <span className="section-meta">Añadidos a Refuerzo</span>
            </div>

            {wrongList.map(({ q, chosen }) => {
              const t = TOPICS_BY_ID[q.topicId];
              return (
                <section key={q.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <span className="topic-code">{t?.officialCode ?? `T${q.topicId}`}</span>
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      onClick={() => onOpenTopic(q.topicId)}
                    >
                      Repasar tema
                    </button>
                  </div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4 }}>
                    {q.question}
                  </p>
                  {q.imageUrl && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        padding: '8px 0',
                      }}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${q.imageUrl}`}
                        alt={q.imageAlt || 'Imagen de la pregunta'}
                        style={{
                          width: 148,
                          height: 'auto',
                          maxWidth: '100%',
                          borderRadius: 12,
                          background: '#ffffff',
                          boxShadow: 'var(--shadow-sm)',
                        }}
                      />
                    </div>
                  )}
                  <div
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      background: 'var(--danger-soft)',
                      fontSize: '0.84rem',
                    }}
                  >
                    <XCircle size={14} style={{ verticalAlign: '-2px', marginRight: 6, color: 'var(--danger)' }} />
                    Tu respuesta: {q.options[chosen]}
                  </div>
                  <div
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      background: 'var(--success-soft)',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: 6, color: 'var(--success)' }} />
                    Correcta: {q.options[q.correctIndex]}
                  </div>
                  {q.explanation && (
                    <div className="mnemonic-box">
                      <strong>Justificación:</strong> {q.explanation}
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}
      </div>
    );
  }

  // ===== ACTIVE QUIZ RUNNER =====
  if (session) {
    const q = session.questions[session.currentIndex];
    const chosen = session.answers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = isAnswered && chosen === q.correctIndex;
    const topic = TOPICS_BY_ID[q.topicId];
    const videoInsight = VIDEO_INSIGHTS[String(q.topicId)];
    const relevantVideoTip = findRelevantVideoTip(q, videoInsight);
    const pct = Math.round(((session.currentIndex + 1) / session.questions.length) * 100);
    const answeredCount = Object.keys(session.answers).length;
    const letters = ['A', 'B', 'C', 'D'];

    const selectOption = (optIdx: number) => {
      if (session.immediateFeedback && isAnswered) return;
      if (navigator.vibrate) navigator.vibrate(10);
      setSession((prev) =>
        prev ? { ...prev, answers: { ...prev.answers, [q.id]: optIdx } } : prev
      );
    };

    const clearAnswer = () => {
      if (session.immediateFeedback && isAnswered) return;
      setSession((prev) => {
        if (!prev) return prev;
        const nextAns = { ...prev.answers };
        delete nextAns[q.id];
        return { ...prev, answers: nextAns };
      });
    };

    const toggleFlag = () => {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              flagged: { ...prev.flagged, [q.id]: !prev.flagged[q.id] },
            }
          : prev
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Quiz Top Controls */}
        <div className="quiz-header">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setSession(null)}
          >
            <ArrowLeft size={16} />
            Salir
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm mono"
            onClick={() => setShowNavGrid((v) => !v)}
          >
            {session.currentIndex + 1} / {session.questions.length}
          </button>

          {session.remainingSec !== null ? (
            <span
              className={`timer-pill ${session.remainingSec < 300 ? 'urgent' : ''}`}
            >
              <Clock size={14} />
              {formatClock(session.remainingSec)}
            </span>
          ) : (
            <span className="badge badge-teal">{answeredCount} resp.</span>
          )}
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {/* Optional Question Jump Drawer */}
        {showNavGrid && (
          <section className="card">
            <p style={{ margin: '0 0 8px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Saltar a pregunta (verde = contestada · naranja = duda)
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
              {session.questions.map((item, idx) => {
                const ans = session.answers[item.id] !== undefined;
                const flg = session.flagged[item.id];
                const cur = idx === session.currentIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="mono"
                    onClick={() => {
                      setSession((p) => (p ? { ...p, currentIndex: idx } : p));
                      setShowNavGrid(false);
                    }}
                    style={{
                      height: 36,
                      borderRadius: 9,
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      border: cur ? '2px solid var(--teal)' : '1px solid var(--border)',
                      background: flg
                        ? 'var(--warm-soft)'
                        : ans
                        ? 'var(--teal-soft)'
                        : 'var(--bg)',
                      color: flg ? 'var(--warm)' : ans ? 'var(--teal)' : 'var(--text)',
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Question Card */}
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="topic-code">{topic?.officialCode ?? `T${q.topicId}`}</span>
              {q.updatedOfficial && (
                <span className="badge badge-amber">Normativa actualizada</span>
              )}
            </div>
            <button
              type="button"
              aria-label="Marcar como duda"
              onClick={toggleFlag}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.76rem',
                fontWeight: 700,
                color: session.flagged[q.id] ? 'var(--warm)' : 'var(--text-muted)',
              }}
            >
              <Flag size={15} fill={session.flagged[q.id] ? 'currentColor' : 'none'} />
              Duda
            </button>
          </div>

          <h2 className="question-stem">{q.question}</h2>

          {q.imageUrl && (
            <figure
              style={{
                margin: '4px 0 6px',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}${q.imageUrl}`}
                alt={q.imageAlt || 'Imagen de la pregunta'}
                style={{
                  width: 184,
                  height: 'auto',
                  maxWidth: '100%',
                  borderRadius: 14,
                  background: '#ffffff',
                  boxShadow: 'var(--shadow-sm)',
                }}
              />
            </figure>
          )}

          <div className="options-stack">
            {q.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (session.immediateFeedback && isAnswered) {
                if (idx === q.correctIndex) cls += ' correct';
                else if (idx === chosen) cls += ' wrong';
              } else if (chosen === idx) {
                cls += ' selected';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={session.immediateFeedback && isAnswered}
                  onClick={() => selectOption(idx)}
                >
                  <span className="option-letter">{letters[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Immediate Didactic Reinforcement Panel */}
          {session.immediateFeedback && isAnswered && (
            <div
              className={`alert-banner ${isCorrect ? 'alert-teal' : 'alert-danger'}`}
              style={{ flexDirection: 'column', gap: 8 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {isCorrect ? (
                  <CheckCircle2 size={18} color="var(--success)" />
                ) : (
                  <AlertCircle size={18} color="var(--danger)" />
                )}
                <strong>
                  {isCorrect
                    ? '¡Correcto! Muy bien resuelta.'
                    : '¡Anota este refuerzo! La guardamos para repetirla.'}
                </strong>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.45 }}>
                {q.explanation ? (
                  <>
                    <strong>Justificación:</strong> {q.explanation}
                  </>
                ) : (
                  <>
                    <strong>Respuesta correcta ({letters[q.correctIndex]}):</strong>{' '}
                    {q.options[q.correctIndex]}
                  </>
                )}
              </p>
              {!isCorrect && videoInsight && relevantVideoTip && (
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    paddingTop: 6,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4, color: 'var(--warm)' }} />
                  <strong>
                    Relacionado en clase ({videoInsight.professor} · min {relevantVideoTip.timestamp}):
                  </strong>{' '}
                  {relevantVideoTip.highlight}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Bottom Thumb Action Bar */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-outline"
            disabled={session.currentIndex === 0}
            onClick={() =>
              setSession((p) =>
                p ? { ...p, currentIndex: Math.max(0, p.currentIndex - 1) } : p
              )
            }
          >
            <ArrowLeft size={17} />
          </button>

          {!session.immediateFeedback && isAnswered && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={clearAnswer}
            >
              En blanco
            </button>
          )}

          {session.currentIndex < session.questions.length - 1 ? (
            <button
              type="button"
              id="btn-next-question"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() =>
                setSession((p) =>
                  p
                    ? {
                        ...p,
                        currentIndex: Math.min(
                          p.questions.length - 1,
                          p.currentIndex + 1
                        ),
                      }
                    : p
                )
              }
            >
              Siguiente
              <ArrowRight size={17} />
            </button>
          ) : (
            <button
              type="button"
              id="btn-finish-test"
              className="btn btn-warm"
              style={{ flex: 1 }}
              onClick={() => void finishSession(session)}
            >
              Corregir y ver nota
              <Award size={17} />
            </button>
          )}
        </div>

        {session.currentIndex < session.questions.length - 1 && (
          <button
            type="button"
            className="btn btn-outline btn-sm btn-block"
            onClick={() => void finishSession(session)}
          >
            Finalizar y corregir test ahora ({answeredCount}/{session.questions.length} contestadas)
          </button>
        )}
      </div>
    );
  }

  // ===== TEST LAUNCHER SCREEN =====
  const examCfg = getExamConfig(examTurn);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="section-header">
        <h1 className="section-title" style={{ fontSize: '1.2rem' }}>
          Tests y Simulacros
        </h1>
        <span className="section-meta">{ALL_QUESTIONS.length} preguntas</span>
      </div>

      {/* Official Mock Exam Card */}
      <section className="card-hero">
        <p className="hero-eyebrow">Formato Real {CONVOCATORIA.code} · CHGUV</p>
        <h2 className="hero-title" style={{ fontSize: '1.25rem' }}>
          Simulacro Oficial de Examen
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.86rem', opacity: 0.9, lineHeight: 1.45 }}>
          {examTurn === 'interna'
            ? '43 preguntas de Temario Específico · 54 minutos · 3 fallos restan 1 acierto · Corte: 67,5 / 150 pts.'
            : 'Proporción real: 3 General + 4 Normativa + 43 Específico (50 preg.) · 63 minutos · 3 fallos restan 1 acierto · Corte: 67,5 / 150 pts.'}
        </p>
        <button
          type="button"
          id="btn-launch-simulacro"
          className="btn btn-warm btn-block"
          onClick={() => startSession({ mode: 'simulacro' })}
        >
          <Award size={18} />
          Empezar Simulacro ({examCfg.total} preg · {examCfg.minutes} min)
        </button>
      </section>

      {/* Express & Reinforcement Row */}
      <div className="quick-grid">
        <button
          type="button"
          id="btn-launch-rapido"
          className="quick-tile"
          onClick={() => startSession({ mode: 'rapido' })}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}
          >
            <Zap size={20} />
          </span>
          <p className="quick-tile-title">Test Express</p>
          <p className="quick-tile-sub">10 preguntas · Corrección inmediata</p>
        </button>

        <button
          type="button"
          id="btn-launch-refuerzo"
          className="quick-tile"
          disabled={activeMistakeCards.length === 0}
          style={{ opacity: activeMistakeCards.length === 0 ? 0.55 : 1 }}
          onClick={() => startSession({ mode: 'refuerzo' })}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
          >
            <ShieldAlert size={20} />
          </span>
          <p className="quick-tile-title">Mis fallos ({activeMistakeCards.length})</p>
          <p className="quick-tile-sub">
            {activeMistakeCards.length > 0
              ? 'Repite hasta acertar 2 veces'
              : '¡Genial! Cero fallos pendientes'}
          </p>
        </button>
      </div>

      {/* Real Official CHGUV Past Exams + 2025-2026 Updates */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <strong style={{ fontSize: '0.96rem' }}>Exámenes oficiales CHGUV (reales)</strong>
          <span className="badge badge-teal">100 % oficial</span>
        </div>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
          Los cuestionarios reales del tribunal del CHGUV con sus plantillas definitivas y justificación en cada pregunta (en orden oficial).
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button
            type="button"
            id="btn-launch-chguv-2025"
            className="btn btn-soft btn-sm"
            style={{ justifyContent: 'space-between', textAlign: 'left', padding: '11px 13px' }}
            onClick={() =>
              startSession({
                mode: 'simulacro',
                questionIds: chguv25Ids,
                customLabel: 'Examen Oficial CHGUV CO/76/22 (Junio 2025)',
                timeLimitMin: 63,
                immediateFeedback: immediatePref,
              })
            }
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                CO/76/22 · Junio 2025 (CHGUV)
              </div>
              <div style={{ fontSize: '0.74rem', opacity: 0.85 }}>
                {chguv25Ids.length} preg. válidas · Plantilla definitiva (2 anuladas)
              </div>
            </div>
            <span className="badge badge-teal">63 min</span>
          </button>

          <button
            type="button"
            id="btn-launch-chguv-2024"
            className="btn btn-outline btn-sm"
            style={{ justifyContent: 'space-between', textAlign: 'left', padding: '11px 13px' }}
            onClick={() =>
              startSession({
                mode: 'simulacro',
                questionIds: chguv24Ids,
                customLabel: 'Examen Oficial CHGUV CO/32/22 (Febrero 2024)',
                timeLimitMin: 63,
                immediateFeedback: immediatePref,
              })
            }
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                CO/32/22 · Febrero 2024 (Estabilización)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                {chguv24Ids.length} preg. válidas · Con avisos de actualización 2026
              </div>
            </div>
            <span className="badge badge-neutral">63 min</span>
          </button>

          <button
            type="button"
            id="btn-launch-updates-2026"
            className="btn btn-outline btn-sm"
            style={{
              justifyContent: 'space-between',
              textAlign: 'left',
              padding: '11px 13px',
              borderColor: 'var(--warm)',
            }}
            onClick={() =>
              startSession({
                mode: 'bloque',
                questionIds: shuffle(updates2026Ids).slice(0, 20),
                customLabel: 'Novedades Oficiales 2025–2026 (20 preg.)',
                timeLimitMin: null,
                immediateFeedback: true,
              })
            }
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={15} color="var(--warm)" />
                Novedades oficiales 2025–2026
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Vacunas CV 2026, ERC 2025, GNEAUPP 2024, D.22/2025, D.81/82… ({updates2026Ids.length} preg.)
              </div>
            </div>
            <span className="badge badge-warm">20 preg.</span>
          </button>
        </div>
      </section>

      {/* Topic Selector Test */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong style={{ fontSize: '0.96rem' }}>Practicar un tema concreto</strong>

        <div className="field-group">
          <label htmlFor="select-topic-test" className="field-label">
            Elige cualquiera de los 33 temas oficiales
          </label>
          <select
            id="select-topic-test"
            className="select-input"
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(Number(e.target.value))}
          >
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.officialCode} · {t.shortTitle}
              </option>
            ))}
          </select>
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={immediatePref}
            onChange={(e) => setImmediatePref(e.target.checked)}
            style={{ width: 18, height: 18, accentColor: 'var(--teal)' }}
          />
          <span>
            <strong>Modo didáctico:</strong> corregir y explicar cada pregunta al instante
          </span>
        </label>

        <button
          type="button"
          id="btn-launch-topic-test"
          className="btn btn-primary btn-block"
          onClick={() =>
            startSession({
              mode: 'tema',
              topicId: selectedTopicId,
              immediateFeedback: immediatePref,
            })
          }
        >
          <Play size={17} />
          Iniciar test de este tema
        </button>
      </section>

      {/* Block Practice */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <strong style={{ fontSize: '0.95rem' }}>Test por Bloque (20 preguntas)</strong>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(['especifico', 'normativa', 'general'] as BlockId[]).map((b) => (
            <button
              key={b}
              type="button"
              className="btn btn-outline btn-sm"
              style={{ justifyContent: 'space-between' }}
              onClick={() =>
                startSession({ mode: 'bloque', block: b, immediateFeedback: immediatePref })
              }
            >
              <span>{BLOCK_META[b].name}</span>
              <span className="badge badge-teal">{BLOCK_META[b].examPercent}% examen</span>
            </button>
          ))}
        </div>
      </section>

      <div className="alert-banner alert-teal">
        <HelpCircle size={18} style={{ flexShrink: 0, color: 'var(--teal)', marginTop: 2 }} />
        <div>
          <strong>Truco de puntuación CO/30/24:</strong> cada 3 fallos restan 1 acierto (−0,33). Si dudas entre 2 opciones suele compensar arriesgar; si no tienes ni idea, déjala en blanco.
        </div>
      </div>
    </div>
  );
};
