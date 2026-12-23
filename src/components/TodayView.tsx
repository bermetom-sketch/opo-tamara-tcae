import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  Flame,
  Layers,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { BLOCK_META, CONVOCATORIA, getDailyQuote } from '../data/convocatoria';
import { TOPICS } from '../data/topics';
import type {
  BlockId,
  MistakeCard,
  StudyProfile,
  TestAttempt,
  TopicProgress,
} from '../types';

interface TodayViewProps {
  profile: StudyProfile;
  topicProgress: Record<number, TopicProgress>;
  attempts: TestAttempt[];
  mistakes: Record<string, MistakeCard>;
  dueFlashcardsCount: number;
  isSignedIn: boolean;
  onStartSimulacro: () => void;
  onStartQuickTest: () => void;
  onStartReinforcement: () => void;
  onOpenTopic: (topicId: number) => void;
  onGoFlashcards: () => void;
  onSignIn: () => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  profile,
  topicProgress,
  attempts,
  mistakes,
  dueFlashcardsCount,
  isSignedIn,
  onStartSimulacro,
  onStartQuickTest,
  onStartReinforcement,
  onOpenTopic,
  onGoFlashcards,
  onSignIn,
}) => {
  const quote = getDailyQuote();
  const activeMistakes = Object.values(mistakes).filter((m) => !m.mastered);
  const masteredTopics = TOPICS.filter(
    (t) => topicProgress[t.id]?.status === 'mastered'
  ).length;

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

  const blockProgress = (['especifico', 'normativa', 'general'] as BlockId[]).map(
    (b) => {
      const list = TOPICS.filter((t) => t.block === b);
      const done = list.filter(
        (t) => topicProgress[t.id]?.status === 'mastered'
      ).length;
      const inProg = list.filter(
        (t) =>
          topicProgress[t.id]?.status === 'studying' ||
          topicProgress[t.id]?.status === 'reviewing'
      ).length;
      const pct = Math.round(((done + inProg * 0.45) / list.length) * 100);
      return { block: b, meta: BLOCK_META[b], total: list.length, done, pct };
    }
  );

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
        <span className="section-meta">858 preguntas reales</span>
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

      {/* Strategic Progress by Exam Weight */}
      <div className="section-header">
        <h2 className="section-title">Estrategia por peso en examen</h2>
        <span className="section-meta">50 preguntas</span>
      </div>

      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {blockProgress.map(({ block, meta, total, done, pct }) => (
          <div key={block}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                <strong style={{ fontSize: '0.88rem' }}>{meta.shortName}</strong>
                <span className={`badge ${block === 'especifico' ? 'badge-warm' : 'badge-neutral'}`}>
                  {meta.examQuestions} preg. ({meta.examPercent}%)
                </span>
              </div>
              <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                {done}/{total}
              </span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill ${block === 'especifico' ? 'warm' : ''}`}
                style={{ width: `${Math.max(4, pct)}%` }}
              />
            </div>
          </div>
        ))}
      </section>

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
    </div>
  );
};
