import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Flame,
  Layers,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BLOCK_META, CONVOCATORIA, getDailyQuote } from '../data/convocatoria';
import { FLASHCARDS } from '../data/flashcards';
import questionsRaw from '../data/questions.json';
import { TOPICS } from '../data/topics';
import type {
  BlockId,
  FlashcardProgress,
  MistakeCard,
  StudyProfile,
  TestAttempt,
  TopicProgress,
  TopicStatus,
} from '../types';

const TOTAL_QUESTIONS = (questionsRaw as unknown[]).length;

const STATUS_WEIGHT: Record<TopicStatus, number> = {
  pending: 0,
  studying: 0.35,
  reviewing: 0.7,
  mastered: 1,
};

const STATUS_META: Record<
  TopicStatus,
  { label: string; badgeClass: string; chipBg: string; chipColor: string; chipBorder: string }
> = {
  pending: {
    label: 'Pendiente',
    badgeClass: 'badge-neutral',
    chipBg: 'var(--bg-subtle)',
    chipColor: 'var(--text-muted)',
    chipBorder: 'var(--border)',
  },
  studying: {
    label: 'Estudiando',
    badgeClass: 'badge-amber',
    chipBg: 'var(--amber-soft)',
    chipColor: 'var(--amber)',
    chipBorder: 'hsla(38, 86%, 40%, 0.35)',
  },
  reviewing: {
    label: 'Repasando',
    badgeClass: 'badge-teal',
    chipBg: 'var(--teal-soft)',
    chipColor: 'var(--teal)',
    chipBorder: 'hsla(174, 68%, 25%, 0.35)',
  },
  mastered: {
    label: 'Dominado',
    badgeClass: 'badge-success',
    chipBg: 'var(--success-soft)',
    chipColor: 'var(--success)',
    chipBorder: 'hsla(152, 62%, 31%, 0.42)',
  },
};

interface TodayViewProps {
  profile: StudyProfile;
  topicProgress: Record<number, TopicProgress>;
  attempts: TestAttempt[];
  mistakes: Record<string, MistakeCard>;
  flashcardProgress: Record<string, FlashcardProgress>;
  customFlashcardsCount: number;
  dueFlashcardsCount: number;
  isSignedIn: boolean;
  onStartSimulacro: () => void;
  onStartQuickTest: () => void;
  onStartReinforcement: () => void;
  onOpenTopic: (topicId: number) => void;
  onGoSyllabus: () => void;
  onGoTests: () => void;
  onGoFlashcards: () => void;
  onSignIn: () => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  profile,
  topicProgress,
  attempts,
  mistakes,
  flashcardProgress,
  customFlashcardsCount,
  dueFlashcardsCount,
  isSignedIn,
  onStartSimulacro,
  onStartQuickTest,
  onStartReinforcement,
  onOpenTopic,
  onGoSyllabus,
  onGoTests,
  onGoFlashcards,
  onSignIn,
}) => {
  const [expandedBlock, setExpandedBlock] = useState<BlockId | null>(null);

  const quote = getDailyQuote();
  const allMistakes = Object.values(mistakes);
  const activeMistakes = allMistakes.filter((m) => !m.mastered);
  const masteredMistakes = allMistakes.filter((m) => m.mastered);

  const statusCounts = useMemo(() => {
    const counts: Record<TopicStatus, number> = {
      pending: 0,
      studying: 0,
      reviewing: 0,
      mastered: 0,
    };
    for (const t of TOPICS) {
      const st: TopicStatus = topicProgress[t.id]?.status ?? 'pending';
      counts[st]++;
    }
    return counts;
  }, [topicProgress]);

  const masteredTopics = statusCounts.mastered;
  const inProgressTopics = statusCounts.studying + statusCounts.reviewing;

  // Smart recommendation: pick highest exam-weight unmastered topic
  const nextRecommendedTopic =
    TOPICS.find(
      (t) =>
        (t.block === 'especifico' || t.id === 7 || t.id === 11) &&
        topicProgress[t.id]?.status === 'studying'
    ) ||
    TOPICS.find(
      (t) =>
        t.block === 'especifico' &&
        (topicProgress[t.id]?.status ?? 'pending') !== 'mastered'
    ) ||
    TOPICS.find((t) => (topicProgress[t.id]?.status ?? 'pending') !== 'mastered') ||
    TOPICS[13];

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayQuestions = attempts
    .filter((a) => new Date(a.createdAt).toISOString().slice(0, 10) === todayStr)
    .reduce((sum, a) => sum + a.totalQuestions, 0);
  const goalPct = Math.min(
    100,
    Math.round((todayQuestions / Math.max(1, profile.dailyGoalQuestions)) * 100)
  );

  const lastSimulacro = attempts.find((a) => a.mode === 'simulacro') || attempts[0];

  const mistakesByTopic = useMemo(() => {
    const map: Record<number, number> = {};
    for (const m of activeMistakes) {
      map[m.topicId] = (map[m.topicId] || 0) + 1;
    }
    return map;
  }, [activeMistakes]);

  // Detailed progress per official exam block (apartados del temario)
  const blockProgress = useMemo(
    () =>
      (['especifico', 'normativa', 'general'] as BlockId[]).map((b) => {
        const list = TOPICS.filter((t) => t.block === b);
        let weightedSum = 0;
        let done = 0;
        let reviewing = 0;
        let studying = 0;
        let pending = 0;
        for (const t of list) {
          const st: TopicStatus = topicProgress[t.id]?.status ?? 'pending';
          weightedSum += STATUS_WEIGHT[st];
          if (st === 'mastered') done++;
          else if (st === 'reviewing') reviewing++;
          else if (st === 'studying') studying++;
          else pending++;
        }
        const pct = Math.round((weightedSum / Math.max(1, list.length)) * 100);
        return {
          block: b,
          meta: BLOCK_META[b],
          topics: list,
          total: list.length,
          done,
          reviewing,
          studying,
          pending,
          pct,
        };
      }),
    [topicProgress]
  );

  // Overall weighted readiness progress (respecting official exam weights 86% / 8% / 6%)
  const overallExamPct = useMemo(() => {
    let weighted = 0;
    for (const bp of blockProgress) {
      weighted += (bp.pct * bp.meta.examPercent) / 100;
    }
    return Math.round(weighted);
  }, [blockProgress]);

  // Section-by-section (Apartados) metrics
  const totalCards = FLASHCARDS.length + customFlashcardsCount;
  const cardStats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    for (const p of Object.values(flashcardProgress)) {
      if (p.status === 'mastered') mastered++;
      else if (p.status === 'learning') learning++;
    }
    const pct = Math.round(((mastered + learning * 0.4) / Math.max(1, totalCards)) * 100);
    return { mastered, learning, pct };
  }, [flashcardProgress, totalCards]);

  const totalAnswered = useMemo(
    () => attempts.reduce((sum, a) => sum + a.totalQuestions, 0),
    [attempts]
  );
  const avgScore150 = useMemo(() => {
    if (attempts.length === 0) return null;
    const sum = attempts.reduce((acc, a) => acc + a.netScore150, 0);
    return sum / attempts.length;
  }, [attempts]);
  const testsPct = Math.min(100, Math.round((totalAnswered / TOTAL_QUESTIONS) * 100));

  const totalStudyMinutes = useMemo(
    () =>
      Object.values(topicProgress).reduce((sum, p) => sum + (p.minutesStudied || 0), 0),
    [topicProgress]
  );
  const studyHours = Math.floor(totalStudyMinutes / 60);
  const studyRemMin = totalStudyMinutes % 60;

  const reinforcementPct =
    allMistakes.length === 0
      ? attempts.length > 0
        ? 100
        : 0
      : Math.round((masteredMistakes.length / allMistakes.length) * 100);

  // Motivational stage label & message based on real progress
  const progressMotivation = useMemo(() => {
    if (overallExamPct >= 80) {
      return {
        stage: '¡Nivel plaza fija!',
        message:
          'Tienes dominado el núcleo del temario. Mantén simulacros oficiales y pule tus últimos fallos.',
      };
    }
    if (overallExamPct >= 50) {
      return {
        stage: 'Más de medio camino',
        message:
          'Ya superas la mitad del temario ponderado por examen. ¡Tu constancia se nota muchísimo!',
      };
    }
    if (overallExamPct >= 20 || attempts.length >= 3 || inProgressTopics >= 2) {
      return {
        stage: 'Cogiendo muy buen ritmo',
        message:
          'El motor ya está en marcha: cada tema del bloque Específico (86 %) impulsa tu barra general.',
      };
    }
    return {
      stage: 'Empezando el camino',
      message:
        'Marca tu primer tema en estudio o haz un test rápido de 10 preguntas y verás despegar tu mapa.',
    };
  }, [overallExamPct, attempts.length, inProgressTopics]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Hero Motivational Banner */}
      <section className="card-hero">
        <p className="hero-eyebrow">
          Oposición {CONVOCATORIA.code} · TCAE Hospital General València
        </p>
        <h1 className="hero-title">
          ¡A por tu plaza, {profile.displayName || 'Tamara'}!
        </h1>
        <p className="hero-quote">“{quote}”</p>

        <div className="hero-stats-row">
          <div className="hero-stat">
            <span className="hero-stat-value">
              <Flame
                size={15}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: 3, color: '#ffb472' }}
              />
              {profile.streakDays}d
            </span>
            <span className="hero-stat-label">Racha actual</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">{masteredTopics}/33</span>
            <span className="hero-stat-label">Temas dominados</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">
              {lastSimulacro ? `${lastSimulacro.netScore150.toFixed(1)}` : '—'}
            </span>
            <span className="hero-stat-label">Última nota /150</span>
          </div>
        </div>
      </section>

      {/* Deferred Cloud Sync Hint (Never blocks usage) */}
      {!isSignedIn && (
        <div className="alert-banner alert-teal">
          <Sparkles size={18} style={{ flexShrink: 0, color: 'var(--teal)', marginTop: 2 }} />
          <div style={{ flex: 1 }}>
            <strong>Guarda tu evolución en la nube.</strong> Puedes explorar todo ahora y conectar tu cuenta de Google para sincronizar tu seguimiento, fallos y rachas.
            <div style={{ marginTop: 8 }}>
              <button
                type="button"
                id="btn-today-signin"
                className="btn btn-primary btn-sm"
                onClick={onSignIn}
              >
                Iniciar sesión con Google
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daily Goal Card */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={18} color="var(--teal)" />
            <strong style={{ fontSize: '0.94rem' }}>Meta diaria de entrenamiento</strong>
          </div>
          <span className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--teal)' }}>
            {todayQuestions} / {profile.dailyGoalQuestions} preg.
          </span>
        </div>
        <div className="progress-track">
          <div
            className={`progress-fill ${goalPct >= 100 ? 'success' : ''}`}
            style={{ width: `${goalPct}%` }}
          />
        </div>
        <p style={{ margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {goalPct >= 100
            ? '¡Objetivo de hoy superado! Tu constancia marca la diferencia.'
            : `Te faltan ${Math.max(0, profile.dailyGoalQuestions - todayQuestions)} preguntas hoy para sumar +1 día a tu racha.`}
        </p>
      </section>

      {/* Priority Reinforcement Banner if Tamara has failed questions */}
      {activeMistakes.length > 0 && (
        <section
          className="card"
          style={{
            background: 'var(--warm-soft)',
            borderColor: 'hsla(24, 82%, 49%, 0.28)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div
              className="quick-tile-icon"
              style={{ background: 'var(--warm)', color: '#fff', flexShrink: 0 }}
            >
              <ShieldAlert size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '0.96rem', display: 'block', marginBottom: 3 }}>
                Tienes {activeMistakes.length} {activeMistakes.length === 1 ? 'fallo' : 'fallos'} por reforzar
              </strong>
              <p style={{ margin: '0 0 12px', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                Cada pregunta fallada vuelve hasta que la aciertas 2 veces seguidas. ¡Convierte tus puntos débiles en puntos seguros!
              </p>
              <button
                type="button"
                id="btn-home-reinforce"
                className="btn btn-warm btn-sm btn-block"
                onClick={onStartReinforcement}
              >
                <Zap size={16} />
                Sesión de Refuerzo ahora
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Quick Study Actions */}
      <div className="section-header">
        <h2 className="section-title">Entrenar ahora</h2>
        <span className="section-meta">{TOTAL_QUESTIONS.toLocaleString('es-ES')} preguntas reales</span>
      </div>

      <div className="quick-grid">
        <button
          type="button"
          id="btn-quick-test"
          className="quick-tile"
          onClick={onStartQuickTest}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}
          >
            <Zap size={20} />
          </span>
          <p className="quick-tile-title">Test rápido</p>
          <p className="quick-tile-sub">10 preguntas · 5 min · Corrección al instante</p>
        </button>

        <button
          type="button"
          id="btn-quick-simulacro"
          className="quick-tile"
          onClick={onStartSimulacro}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--warm-soft)', color: 'var(--warm)' }}
          >
            <Award size={20} />
          </span>
          <p className="quick-tile-title">Simulacro oficial</p>
          <p className="quick-tile-sub">
            {profile.examTurn === 'interna' ? '43 preg · 54 min' : '50 preg · 63 min'} · Corte 67,5
          </p>
        </button>

        <button
          type="button"
          id="btn-quick-flashcards"
          className="quick-tile"
          onClick={onGoFlashcards}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
          >
            <Layers size={20} />
          </span>
          <p className="quick-tile-title">Fichas didácticas</p>
          <p className="quick-tile-sub">
            {dueFlashcardsCount} fichas listas con reglas mnemotécnicas
          </p>
        </button>

        <button
          type="button"
          id="btn-quick-next-topic"
          className="quick-tile"
          onClick={() => onOpenTopic(nextRecommendedTopic.id)}
        >
          <span
            className="quick-tile-icon"
            style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}
          >
            <BookOpen size={20} />
          </span>
          <p className="quick-tile-title">Siguiente tema</p>
          <p className="quick-tile-sub">
            {nextRecommendedTopic.officialCode}: {nextRecommendedTopic.shortTitle}
          </p>
        </button>
      </div>

      {/* Recommended Topic Spotlight */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="badge badge-teal">Prioridad hoy</span>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {nextRecommendedTopic.officialCode}
          </span>
        </div>
        <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 800 }}>
          {nextRecommendedTopic.title}
        </h3>
        <p style={{ margin: '0 0 12px', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
          {nextRecommendedTopic.keyPoints[0]}
        </p>
        <button
          type="button"
          className="btn btn-soft btn-sm btn-block"
          onClick={() => onOpenTopic(nextRecommendedTopic.id)}
        >
          <Play size={15} />
          Estudiar tema, vídeos y test
          <ArrowRight size={15} />
        </button>
      </section>

      {/* Convocatoria CO/30/24 Pulse */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={17} color="var(--amber)" />
          <strong style={{ fontSize: '0.9rem' }}>Tu convocatoria · {CONVOCATORIA.code} CHGUV</strong>
        </div>
        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
          <strong>{CONVOCATORIA.totalPlazas} plazas</strong> (69 libre · 3 promoción interna) · Personal laboral fijo C2 · Base 2026: <strong>{CONVOCATORIA.salaryBaseAnual}</strong> (Especiales: {CONVOCATORIA.salaryEspecialesAnual}).
        </p>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {CONVOCATORIA.estadoActual}
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
          <a
            href={CONVOCATORIA.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            style={{ flex: 1 }}
          >
            Portal CHGUV <ExternalLink size={14} />
          </a>
          <a
            href={CONVOCATORIA.driveFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            style={{ flex: 1 }}
          >
            Carpeta Drive <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* ===== COMPREHENSIVE PROGRESS MODULE AT BOTTOM OF HOME ===== */}
      <div className="section-header" style={{ marginTop: 2 }}>
        <h2 className="section-title">Tu mapa de progreso</h2>
        <span className="badge badge-teal">{progressMotivation.stage}</span>
      </div>

      <section
        id="home-progress-module"
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        {/* 1. Overall Weighted Progress */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 14,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <TrendingUp size={18} color="var(--teal)" />
              <strong style={{ fontSize: '0.94rem' }}>Avance general de la oposición</strong>
            </div>
            <span
              id="home-overall-pct"
              className="mono"
              style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--teal)' }}
            >
              {overallExamPct}%
            </span>
          </div>

          <div className="progress-track" style={{ height: 10 }}>
            <div
              className={`progress-fill ${overallExamPct >= 75 ? 'success' : ''}`}
              style={{ width: `${Math.max(overallExamPct > 0 ? 4 : 0, overallExamPct)}%` }}
            />
          </div>

          <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
            {progressMotivation.message}
          </p>

          {/* 4-state pill breakdown of all 33 topics */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
            <span className="badge badge-success">
              <CheckCircle2 size={11} /> {statusCounts.mastered} dominados
            </span>
            <span className="badge badge-teal">{statusCounts.reviewing} repasando</span>
            <span className="badge badge-amber">{statusCounts.studying} estudiando</span>
            <span className="badge badge-neutral">{statusCounts.pending} pendientes</span>
          </div>
        </div>

        {/* 2. Progress by App Sections (Apartados) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <strong style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Avance por apartados
          </strong>

          <div className="quick-grid" style={{ gap: 8 }}>
            <button
              type="button"
              onClick={onGoSyllabus}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700 }}>
                  <BookOpen size={14} color="var(--teal)" /> Temario
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--teal)' }}>
                  {masteredTopics}/33
                </span>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${overallExamPct}%` }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {inProgressTopics} en curso · peso real examen
              </span>
            </button>

            <button
              type="button"
              onClick={onGoTests}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700 }}>
                  <Award size={14} color="var(--warm)" /> Tests
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--warm)' }}>
                  {attempts.length} {attempts.length === 1 ? 'test' : 'tests'}
                </span>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill warm" style={{ width: `${testsPct}%` }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {avgScore150 !== null
                  ? `Media ${avgScore150.toFixed(1)}/150 · ${totalAnswered} preg.`
                  : `${TOTAL_QUESTIONS.toLocaleString('es-ES')} preg. disponibles`}
              </span>
            </button>

            <button
              type="button"
              onClick={onGoFlashcards}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700 }}>
                  <Layers size={14} color="var(--success)" /> Fichas
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--success)' }}>
                  {cardStats.mastered}/{totalCards}
                </span>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill success" style={{ width: `${cardStats.pct}%` }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {cardStats.learning > 0
                  ? `${cardStats.learning} en repaso activo`
                  : `${dueFlashcardsCount} listas para hoy`}
              </span>
            </button>

            <div
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700 }}>
                  <Clock size={14} color="var(--amber)" /> Estudio
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--amber)' }}>
                  {studyHours}h {studyRemMin}m
                </span>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill success" style={{ width: `${reinforcementPct}%` }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {allMistakes.length > 0
                  ? `${masteredMistakes.length}/${allMistakes.length} fallos superados`
                  : `${profile.totalXP} XP acumulados`}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Progress by Official Syllabus Blocks & Interactive 33-Topic Status Map */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <strong style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Avance por bloques y temas (toca un tema)
            </strong>
          </div>

          {blockProgress.map(({ block, meta, topics, total, done, studying, reviewing, pct }) => {
            const isExpanded = expandedBlock === block;
            return (
              <div
                key={block}
                style={{
                  padding: '11px 12px',
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.86rem' }}>{meta.name}</strong>
                    <span className={`badge ${block === 'especifico' ? 'badge-warm' : 'badge-neutral'}`}>
                      {meta.examPercent}% examen
                    </span>
                  </div>
                  <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--teal)' }}>
                    {pct}% · {done}/{total}
                  </span>
                </div>

                <div className="progress-track" style={{ height: 7 }}>
                  <div
                    className={`progress-fill ${block === 'especifico' ? 'warm' : ''}`}
                    style={{ width: `${Math.max(pct > 0 ? 4 : 0, pct)}%` }}
                  />
                </div>

                {/* Color-coded clickable topic chips for instant visual map */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {topics.map((t) => {
                    const st: TopicStatus = topicProgress[t.id]?.status ?? 'pending';
                    const sm = STATUS_META[st];
                    const shortCode =
                      t.block === 'especifico' ? `E${t.id - 13}` : `T${t.id}`;
                    const hasMistake = (mistakesByTopic[t.id] || 0) > 0;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        title={`${t.officialCode}: ${t.shortTitle} (${sm.label})`}
                        onClick={() => onOpenTopic(t.id)}
                        className="mono"
                        style={{
                          position: 'relative',
                          padding: '5px 8px',
                          minWidth: 38,
                          borderRadius: 8,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          background: sm.chipBg,
                          color: sm.chipColor,
                          border: `1px solid ${sm.chipBorder}`,
                          cursor: 'pointer',
                        }}
                      >
                        {shortCode}
                        {hasMistake && (
                          <span
                            aria-label="Tiene fallos activos"
                            style={{
                              position: 'absolute',
                              top: -3,
                              right: -3,
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              background: 'var(--danger)',
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    paddingTop: 2,
                  }}
                >
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {done} dom. · {reviewing} rep. · {studying} est.
                  </span>
                  <button
                    type="button"
                    id={`btn-expand-block-${block}`}
                    onClick={() => setExpandedBlock(isExpanded ? null : block)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      background: 'none',
                      border: 'none',
                      padding: '2px 4px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--teal)',
                      cursor: 'pointer',
                    }}
                  >
                    {isExpanded ? 'Ocultar lista' : 'Ver detalle temas'}
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {/* Detailed per-topic rows when block is expanded */}
                {isExpanded && (
                  <div
                    id={`block-detail-${block}`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      paddingTop: 6,
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    {topics.map((t) => {
                      const prog = topicProgress[t.id];
                      const st: TopicStatus = prog?.status ?? 'pending';
                      const sm = STATUS_META[st];
                      const mCount = mistakesByTopic[t.id] || 0;
                      const rounds = prog?.rounds ?? 0;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => onOpenTopic(t.id)}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 10px',
                            borderRadius: 10,
                            background: 'var(--surface)',
                            border: '1px solid var(--border)',
                            textAlign: 'left',
                            cursor: 'pointer',
                            width: '100%',
                          }}
                        >
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div
                              style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                color: 'var(--text)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              <span className="mono" style={{ color: 'var(--teal)', marginRight: 5 }}>
                                {t.officialCode}
                              </span>
                              {t.shortTitle}
                            </div>
                            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: 1 }}>
                              {rounds > 0 ? `Vuelta ${rounds}` : 'Sin empezar'}
                              {prog?.minutesStudied ? ` · ${prog.minutesStudied} min` : ''}
                              {mCount > 0 ? ` · ${mCount} ${mCount === 1 ? 'fallo' : 'fallos'}` : ''}
                            </div>
                          </div>
                          <span className={`badge ${sm.badgeClass}`} style={{ flexShrink: 0 }}>
                            {sm.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Compact Color Legend */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 10,
              fontSize: '0.71rem',
              color: 'var(--text-muted)',
              paddingTop: 2,
            }}
          >
            {(['pending', 'studying', 'reviewing', 'mastered'] as TopicStatus[]).map((st) => (
              <span key={st} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 3,
                    background: STATUS_META[st].chipBg,
                    border: `1px solid ${STATUS_META[st].chipBorder}`,
                    display: 'inline-block',
                  }}
                />
                {STATUS_META[st].label}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
