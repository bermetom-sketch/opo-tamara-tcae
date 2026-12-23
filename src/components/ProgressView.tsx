import React, { useMemo, useState } from 'react';
import {
  Award,
  Calculator,
  LogOut,
  Moon,
  Save,
  ShieldAlert,
  Sun,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';
import {
  BLOCK_META,
  CONVOCATORIA,
  calculateBaremo100,
} from '../data/convocatoria';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import type {
  ExamTurn,
  LangLevel,
  MistakeCard,
  StudyProfile,
  TestAttempt,
  TopicProgress,
} from '../types';

interface ProgressViewProps {
  profile: StudyProfile;
  userEmail: string | null;
  topicProgress: Record<number, TopicProgress>;
  attempts: TestAttempt[];
  mistakes: Record<string, MistakeCard>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProfile: (
    patch: Partial<Omit<StudyProfile, 'ownerId' | 'updatedAt'>>
  ) => Promise<void>;
  onStartReinforcement: () => void;
  onOpenTopic: (topicId: number) => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  profile,
  userEmail,
  topicProgress,
  attempts,
  mistakes,
  theme,
  onToggleTheme,
  onUpdateProfile,
  onStartReinforcement,
  onOpenTopic,
  onSignIn,
  onSignOut,
}) => {
  const [monthsSNS, setMonthsSNS] = useState(profile.baremoMonthsSNS);
  const [monthsOther, setMonthsOther] = useState(profile.baremoMonthsOther);
  const [coursesPts, setCoursesPts] = useState(profile.baremoCoursesPts);
  const [valenciano, setValenciano] = useState<LangLevel>(profile.baremoValenciano);
  const [idiomas, setIdiomas] = useState<LangLevel>(profile.baremoIdiomas);
  const [dailyGoal, setDailyGoal] = useState(profile.dailyGoalQuestions);
  const [examTurn, setExamTurn] = useState<ExamTurn>(profile.examTurn);
  const [savingSettings, setSavingSettings] = useState(false);

  // Keep form synced when Firestore loads profile
  React.useEffect(() => {
    setMonthsSNS(profile.baremoMonthsSNS);
    setMonthsOther(profile.baremoMonthsOther);
    setCoursesPts(profile.baremoCoursesPts);
    setValenciano(profile.baremoValenciano);
    setIdiomas(profile.baremoIdiomas);
    setDailyGoal(profile.dailyGoalQuestions);
    setExamTurn(profile.examTurn);
  }, [profile]);

  const baremo = calculateBaremo100({
    monthsSNS,
    monthsOther,
    coursesPts,
    valenciano,
    idiomas,
  });

  // Weakness radar: rank topics by active mistake count & exam weight
  const weakTopics = useMemo(() => {
    const byTopic: Record<number, { count: number; totalFails: number }> = {};
    for (const m of Object.values(mistakes)) {
      if (!m.mastered) {
        if (!byTopic[m.topicId]) byTopic[m.topicId] = { count: 0, totalFails: 0 };
        byTopic[m.topicId].count++;
        byTopic[m.topicId].totalFails += m.failCount;
      }
    }
    return Object.entries(byTopic)
      .map(([tid, info]) => {
        const t = TOPICS_BY_ID[Number(tid)];
        const weight = t?.block === 'especifico' ? 3 : 1;
        return {
          topic: t,
          activeMistakes: info.count,
          totalFails: info.totalFails,
          impactScore: info.totalFails * weight,
        };
      })
      .filter((x) => Boolean(x.topic))
      .sort((a, b) => b.impactScore - a.impactScore)
      .slice(0, 6);
  }, [mistakes]);

  const recentScores = useMemo(() => [...attempts].slice(0, 8).reverse(), [attempts]);

  const totalMinutes = useMemo(
    () =>
      Object.values(topicProgress).reduce(
        (acc, p) => acc + (p.minutesStudied || 0),
        0
      ),
    [topicProgress]
  );

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    const sum = attempts.reduce((acc, a) => acc + a.netScore150, 0);
    return Math.round((sum / attempts.length) * 10) / 10;
  }, [attempts]);

  const masteredCount = TOPICS.filter(
    (t) => topicProgress[t.id]?.status === 'mastered'
  ).length;

  const handleSaveBaremoAndGoals = async () => {
    setSavingSettings(true);
    try {
      await onUpdateProfile({
        baremoMonthsSNS: Math.max(0, Math.min(480, Number(monthsSNS) || 0)),
        baremoMonthsOther: Math.max(0, Math.min(480, Number(monthsOther) || 0)),
        baremoCoursesPts: Math.max(0, Math.min(35, Number(coursesPts) || 0)),
        baremoValenciano: valenciano,
        baremoIdiomas: idiomas,
        dailyGoalQuestions: Math.max(5, Math.min(200, Number(dailyGoal) || 20)),
        examTurn,
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const totalCombinedEstimate = Math.round((avgScore + baremo.total) * 10) / 10;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header">
        <h1 className="section-title" style={{ fontSize: '1.2rem' }}>
          Refuerzo y Evolución
        </h1>
        <span className="badge badge-teal">{profile.totalXP} XP</span>
      </div>

      {/* Overview Stats */}
      <div className="hero-stats-row" style={{ gap: 10 }}>
        <div className="card" style={{ padding: 12, textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--teal)' }}>
            {attempts.length}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Tests hechos
          </div>
        </div>
        <div className="card" style={{ padding: 12, textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--warm)' }}>
            {avgScore > 0 ? avgScore.toFixed(1) : '—'}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Nota media /150
          </div>
        </div>
        <div className="card" style={{ padding: 12, textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--success)' }}>
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Estudio reg.
          </div>
        </div>
      </div>

      {/* Weakness Radar */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldAlert size={18} color="var(--warm)" />
            <strong style={{ fontSize: '0.96rem' }}>Radar de refuerzo prioritario</strong>
          </div>
          <span className="badge badge-neutral">{masteredCount}/33 dom.</span>
        </div>

        {weakTopics.length > 0 ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {weakTopics.map(({ topic, activeMistakes }) => (
                <button
                  key={topic.id}
                  type="button"
                  className="resource-item"
                  style={{ width: '100%', textAlign: 'left' }}
                  onClick={() => onOpenTopic(topic.id)}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span className="topic-code">{topic.officialCode}</span>
                      <span className="badge badge-danger">
                        {activeMistakes} {activeMistakes === 1 ? 'fallo' : 'fallos'}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {topic.shortTitle}
                    </div>
                  </div>
                  <span className="badge badge-neutral">
                    {BLOCK_META[topic.block].examPercent}%
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              id="btn-radar-rescue"
              className="btn btn-warm btn-block"
              onClick={onStartReinforcement}
            >
              <Zap size={17} />
              Lanzar Sesión de Rescate (mis fallos)
            </button>
          </>
        ) : (
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            A medida que hagas tests, aquí aparecerán automáticamente los temas que más te conviene reforzar según tus fallos y su peso real en el examen.
          </p>
        )}
      </section>

      {/* Score Evolution Chart */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={18} color="var(--teal)" />
            <strong style={{ fontSize: '0.96rem' }}>Evolución de notas (/150 pts)</strong>
          </div>
          <span className="badge badge-warm">Corte 67,5</span>
        </div>

        {recentScores.length > 0 ? (
          <div className="score-bars">
            <div className="corte-line">
              <span className="corte-label">Corte 67,5</span>
            </div>
            {recentScores.map((a, idx) => {
              const heightPct = Math.max(8, Math.round((a.netScore150 / 150) * 100));
              return (
                <div key={a.id || idx} className="score-bar-col">
                  <span className="mono" style={{ fontSize: '0.68rem', fontWeight: 700 }}>
                    {a.netScore150.toFixed(0)}
                  </span>
                  <div
                    className="score-bar-rect"
                    style={{
                      height: `${heightPct}%`,
                      background: a.passed ? 'var(--teal)' : 'var(--danger)',
                    }}
                  />
                  <span style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                    #{idx + 1}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Completa tu primer test para ver aquí tu curva de progreso hacia la plaza.
          </p>
        )}

        {attempts.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
            {attempts.slice(0, 5).map((a, i) => (
              <div
                key={a.id || i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.82rem',
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: 'var(--bg)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {a.label}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    {a.correctCount} bien · {a.wrongCount} mal · {a.blankCount} blanco
                  </div>
                </div>
                <span className={`badge ${a.passed ? 'badge-success' : 'badge-danger'} mono`}>
                  {a.netScore150.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Concurso Baremo Calculator (Anexo IV CO/30/24) */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calculator size={18} color="var(--teal)" />
            <strong style={{ fontSize: '0.96rem' }}>
              Baremo Fase Concurso (Anexo IV)
            </strong>
          </div>
          <span className="badge badge-teal mono">{baremo.total.toFixed(2)} / 100</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="field-group">
            <label htmlFor="baremo-sns" className="field-label">
              Meses TCAE SNS (0,23/mes)
            </label>
            <input
              id="baremo-sns"
              type="number"
              min={0}
              max={480}
              className="text-input mono"
              value={monthsSNS}
              onChange={(e) => setMonthsSNS(Number(e.target.value))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="baremo-other" className="field-label">
              Otros meses (0,12/mes)
            </label>
            <input
              id="baremo-other"
              type="number"
              min={0}
              max={480}
              className="text-input mono"
              value={monthsOther}
              onChange={(e) => setMonthsOther(Number(e.target.value))}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <div className="field-group">
            <label htmlFor="baremo-cursos" className="field-label">
              Formación (0–35)
            </label>
            <input
              id="baremo-cursos"
              type="number"
              step="0.25"
              min={0}
              max={35}
              className="text-input mono"
              value={coursesPts}
              onChange={(e) => setCoursesPts(Number(e.target.value))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="baremo-val" className="field-label">
              Valenciano
            </label>
            <select
              id="baremo-val"
              className="select-input"
              value={valenciano}
              onChange={(e) => setValenciano(e.target.value as LangLevel)}
            >
              <option value="none">Ninguno</option>
              <option value="A1">A1 (0,5)</option>
              <option value="A2">A2 (1,5)</option>
              <option value="B1">B1 (3)</option>
              <option value="B2">B2 (4)</option>
              <option value="C1">C1 (5)</option>
              <option value="C2">C2 (6)</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="baremo-id" className="field-label">
              Idiomas UE
            </label>
            <select
              id="baremo-id"
              className="select-input"
              value={idiomas}
              onChange={(e) => setIdiomas(e.target.value as LangLevel)}
            >
              <option value="none">Ninguno</option>
              <option value="A1">A1 (0,15)</option>
              <option value="A2">A2 (0,25)</option>
              <option value="B1">B1 (0,5)</option>
              <option value="B2">B2 (0,75)</option>
              <option value="C1">C1 (1)</option>
              <option value="C2">C2 (1,5)</option>
            </select>
          </div>
        </div>

        <div className="alert-banner alert-teal">
          <Award size={18} style={{ flexShrink: 0, color: 'var(--teal)', marginTop: 2 }} />
          <div>
            Concurso estimado: <strong>{baremo.total.toFixed(2)} pts</strong> (Exp {baremo.expPts} + Form {baremo.formPts} + Val {baremo.valPts} + Id {baremo.idPts}).
            {avgScore > 0 && (
              <>
                {' '}
                Con tu media actual de oposición ({avgScore}), sumarías{' '}
                <strong>{totalCombinedEstimate} / 250 pts</strong>.
              </>
            )}
          </div>
        </div>
      </section>

      {/* Study Preferences & Account */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong style={{ fontSize: '0.96rem' }}>Ajustes y sincronización</strong>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="field-group">
            <label htmlFor="goal-questions" className="field-label">
              Meta diaria (preg.)
            </label>
            <input
              id="goal-questions"
              type="number"
              min={5}
              max={200}
              className="text-input mono"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="exam-turn" className="field-label">
              Turno {CONVOCATORIA.code}
            </label>
            <select
              id="exam-turn"
              className="select-input"
              value={examTurn}
              onChange={(e) => setExamTurn(e.target.value as ExamTurn)}
            >
              <option value="libre">Turno Libre (50 preg · 63m)</option>
              <option value="interna">Prom. Interna (43 preg · 54m)</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          id="btn-save-profile-settings"
          className="btn btn-primary btn-block"
          disabled={savingSettings}
          onClick={() => void handleSaveBaremoAndGoals()}
        >
          <Save size={16} />
          {savingSettings ? 'Guardando...' : 'Guardar baremo y ajustes'}
        </button>

        <div className="divider" />

        <button
          type="button"
          className="btn btn-outline btn-block"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          {theme === 'dark'
            ? 'Cambiar a Modo Claro (Día)'
            : 'Activar Modo Oscuro AMOLED (Noche)'}
        </button>

        {userEmail ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 12,
              background: 'var(--bg)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <UserCheck size={18} color="var(--success)" style={{ flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                  Sincronizado en la nube
                </div>
                <div
                  style={{
                    fontSize: '0.73rem',
                    color: 'var(--text-muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {userEmail}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onSignOut}
            >
              <LogOut size={15} />
              Salir
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-soft btn-block"
            onClick={onSignIn}
          >
            Iniciar sesión con Google para guardar progreso
          </button>
        )}
      </section>
    </div>
  );
};
