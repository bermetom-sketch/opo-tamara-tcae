import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Layers,
  PlayCircle,
  Save,
  Scale,
  Search,
  Sparkles,
  Star,
  Video,
} from 'lucide-react';
import { BLOCK_META, OFFICIAL_BIBLIOGRAPHY } from '../data/convocatoria';
import driveCatalogRaw from '../data/driveCatalog.json';
import { FLASHCARDS } from '../data/flashcards';
import questionsRaw from '../data/questions.json';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import videoInsightsRaw from '../data/videoInsights.json';
import type {
  BlockId,
  DrivePdf,
  DriveVideo,
  MistakeCard,
  Question,
  TopicProgress,
  TopicStatus,
  TopicVideoSummary,
} from '../types';

const DRIVE_CATALOG = driveCatalogRaw as Record<
  string,
  { videos: DriveVideo[]; pdfs: DrivePdf[]; officialPdfs: DrivePdf[] }
>;
const QUESTIONS = questionsRaw as Question[];
const VIDEO_INSIGHTS = videoInsightsRaw as Record<string, TopicVideoSummary>;

interface SyllabusViewProps {
  selectedTopicId: number | null;
  onSelectTopic: (topicId: number | null) => void;
  topicProgress: Record<number, TopicProgress>;
  mistakes: Record<string, MistakeCard>;
  onUpdateTopic: (
    topicId: number,
    patch: Partial<Omit<TopicProgress, 'ownerId' | 'topicId' | 'updatedAt'>>
  ) => Promise<void>;
  onStartTopicTest: (topicId: number) => void;
  onStartTopicFlashcards: (topicId: number) => void;
}

const STATUS_CONFIG: Record<
  TopicStatus,
  { label: string; badgeClass: string }
> = {
  pending: { label: 'Pendiente', badgeClass: 'badge-neutral' },
  studying: { label: 'Estudiando', badgeClass: 'badge-amber' },
  reviewing: { label: 'Repasando', badgeClass: 'badge-teal' },
  mastered: { label: 'Dominado', badgeClass: 'badge-success' },
};

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  selectedTopicId,
  onSelectTopic,
  topicProgress,
  mistakes,
  onUpdateTopic,
  onStartTopicTest,
  onStartTopicFlashcards,
}) => {
  const [blockFilter, setBlockFilter] = useState<'all' | BlockId | 'transcribed'>('all');
  const [search, setSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState('');
  const [notesTopicId, setNotesTopicId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [showBibliography, setShowBibliography] = useState(false);
  const [hideLawDates, setHideLawDates] = useState(false);
  const [revealedLawIdxs, setRevealedLawIdxs] = useState<Record<number, boolean>>({});

  const selectedTopic = selectedTopicId ? TOPICS_BY_ID[selectedTopicId] : null;

  // Sync local notes draft and reset active-recall law-date state when opening a topic
  if (selectedTopic && notesTopicId !== selectedTopic.id) {
    setNotesTopicId(selectedTopic.id);
    setNotesDraft(topicProgress[selectedTopic.id]?.notes ?? '');
    setHideLawDates(false);
    setRevealedLawIdxs({});
  }

  const questionCountByTopic = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const q of QUESTIONS) counts[q.topicId] = (counts[q.topicId] || 0) + 1;
    return counts;
  }, []);

  const flashcardCountByTopic = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const f of FLASHCARDS) counts[f.topicId] = (counts[f.topicId] || 0) + 1;
    return counts;
  }, []);

  const mistakeCountByTopic = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const m of Object.values(mistakes)) {
      if (!m.mastered) counts[m.topicId] = (counts[m.topicId] || 0) + 1;
    }
    return counts;
  }, [mistakes]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOPICS.filter((t) => {
      if (blockFilter === 'transcribed') {
        if (!VIDEO_INSIGHTS[String(t.id)]) return false;
      } else if (blockFilter !== 'all' && t.block !== blockFilter) {
        return false;
      }
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.officialCode.toLowerCase().includes(q) ||
        t.officialDescription.toLowerCase().includes(q) ||
        t.keyPoints.some((kp) => kp.toLowerCase().includes(q)) ||
        (t.laws?.some(
          (l) =>
            l.code.toLowerCase().includes(q) ||
            l.date.toLowerCase().includes(q) ||
            l.fullTitle.toLowerCase().includes(q)
        ) ??
          false)
      );
    });
  }, [blockFilter, search]);

  // ===== TOPIC DETAIL VIEW =====
  if (selectedTopic) {
    const prog = topicProgress[selectedTopic.id];
    const currentStatus: TopicStatus = prog?.status ?? 'pending';
    const confidence = prog?.confidence ?? 0;
    const rounds = prog?.rounds ?? 0;
    const minutesStudied = prog?.minutesStudied ?? 0;
    const resources = DRIVE_CATALOG[String(selectedTopic.id)] ?? {
      videos: [],
      pdfs: [],
      officialPdfs: [],
    };
    const videoInsight = VIDEO_INSIGHTS[String(selectedTopic.id)];
    const qCount = questionCountByTopic[selectedTopic.id] || 0;
    const fCount = flashcardCountByTopic[selectedTopic.id] || 0;
    const mCount = mistakeCountByTopic[selectedTopic.id] || 0;

    const handlePatch = async (
      patch: Partial<Omit<TopicProgress, 'ownerId' | 'topicId' | 'updatedAt'>>
    ) => {
      setSaving(true);
      try {
        await onUpdateTopic(selectedTopic.id, patch);
      } finally {
        setSaving(false);
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => onSelectTopic(null)}
        >
          <ArrowLeft size={16} />
          Volver a los 33 temas
        </button>

        {/* Topic Header Card */}
        <section className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            <span className="topic-code">{selectedTopic.officialCode}</span>
            <span
              className={`badge ${
                selectedTopic.block === 'especifico' ? 'badge-warm' : 'badge-teal'
              }`}
            >
              {BLOCK_META[selectedTopic.block].shortName} ·{' '}
              {BLOCK_META[selectedTopic.block].examPercent}% examen
            </span>
            {mCount > 0 && (
              <span className="badge badge-danger">{mCount} fallos activos</span>
            )}
          </div>
          <h1 style={{ margin: '0 0 8px', fontSize: '1.18rem', fontWeight: 800, lineHeight: 1.28 }}>
            {selectedTopic.title}
          </h1>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {selectedTopic.officialDescription}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
            <button
              type="button"
              id="btn-topic-test"
              className="btn btn-primary btn-sm"
              onClick={() => onStartTopicTest(selectedTopic.id)}
            >
              <PlayCircle size={16} />
              Test ({qCount})
            </button>
            <button
              type="button"
              id="btn-topic-flashcards"
              className="btn btn-soft btn-sm"
              onClick={() => onStartTopicFlashcards(selectedTopic.id)}
            >
              <Layers size={16} />
              Fichas ({fCount})
            </button>
          </div>
        </section>

        {/* Update Alert if official law changed vs CEISAL 2021 */}
        {selectedTopic.updateAlert && (
          <div className="alert-banner alert-amber">
            <AlertTriangle size={18} style={{ flexShrink: 0, color: 'var(--amber)', marginTop: 2 }} />
            <div>
              <strong>Aviso de actualización oficial:</strong> {selectedTopic.updateAlert}
            </div>
          </div>
        )}

        {/* Dedicated Laws & Decrees Dates Cheat-Sheet with Active Recall */}
        {selectedTopic.laws && selectedTopic.laws.length > 0 && (
          <section
            id="topic-laws-section"
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Scale size={18} color="var(--teal)" style={{ flexShrink: 0 }} />
                <strong style={{ fontSize: '0.95rem' }}>
                  Leyes y decretos ({selectedTopic.laws.length})
                </strong>
              </div>
              <button
                type="button"
                id="btn-toggle-law-dates"
                className={`btn btn-sm ${hideLawDates ? 'btn-warm' : 'btn-soft'}`}
                style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                onClick={() => {
                  setHideLawDates((prev) => !prev);
                  setRevealedLawIdxs({});
                }}
              >
                {hideLawDates ? <Eye size={14} /> : <EyeOff size={14} />}
                {hideLawDates ? 'Mostrar fechas' : 'Ocultar fechas'}
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {hideLawDates
                ? 'Modo repaso activo: intenta recordar el año y fecha de cada norma y toca en cada tarjeta para comprobar.'
                : 'Chuleta de nombres y fechas exactas (BOE / DOGV / BOP) para memorizar sin confusiones.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selectedTopic.laws.map((law, idx) => {
                const isHidden = hideLawDates && !revealedLawIdxs[idx];
                return (
                  <div
                    key={idx}
                    role={hideLawDates ? 'button' : undefined}
                    tabIndex={hideLawDates ? 0 : undefined}
                    onClick={
                      hideLawDates
                        ? () =>
                            setRevealedLawIdxs((prev) => ({
                              ...prev,
                              [idx]: !prev[idx],
                            }))
                        : undefined
                    }
                    onKeyDown={
                      hideLawDates
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setRevealedLawIdxs((prev) => ({
                                ...prev,
                                [idx]: !prev[idx],
                              }));
                            }
                          }
                        : undefined
                    }
                    style={{
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                      cursor: hideLawDates ? 'pointer' : 'default',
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
                      <span
                        className="topic-code"
                        style={{ fontSize: '0.78rem', fontWeight: 800 }}
                      >
                        {law.code}
                      </span>
                      {isHidden ? (
                        <span
                          className="badge badge-warm"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <Eye size={12} /> Toca para ver fecha
                        </span>
                      ) : (
                        <span
                          className="badge badge-teal mono"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <Calendar size={12} /> {law.date}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: '0.83rem',
                        fontWeight: 600,
                        color: 'var(--text)',
                        lineHeight: 1.38,
                      }}
                    >
                      {law.fullTitle}
                    </div>

                    {!isHidden && (law.published || law.scope) && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 1 }}>
                        {law.published && (
                          <span
                            className="mono"
                            style={{
                              fontSize: '0.72rem',
                              color: 'var(--text-secondary)',
                              fontWeight: 600,
                            }}
                          >
                            Publicado: {law.published}
                          </span>
                        )}
                        {law.scope && (
                          <span className="badge badge-amber" style={{ fontSize: '0.7rem' }}>
                            {law.scope}
                          </span>
                        )}
                      </div>
                    )}

                    {!isHidden && law.memoryHook && (
                      <div
                        style={{
                          marginTop: 2,
                          paddingTop: 5,
                          borderTop: '1px dashed var(--border-strong)',
                          fontSize: '0.76rem',
                          color: 'var(--teal)',
                          fontWeight: 600,
                          lineHeight: 1.38,
                        }}
                      >
                        Truco: {law.memoryHook}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Personal Tracking Panel */}
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '0.95rem' }}>Mi seguimiento</strong>
            {saving && (
              <span className="badge badge-teal">Guardando...</span>
            )}
          </div>

          {/* 4 Status Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {(['pending', 'studying', 'reviewing', 'mastered'] as TopicStatus[]).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  className={`btn btn-sm ${
                    currentStatus === st ? 'btn-primary' : 'btn-outline'
                  }`}
                  onClick={() => handlePatch({ status: st })}
                >
                  {currentStatus === st && <CheckCircle2 size={15} />}
                  {STATUS_CONFIG[st].label}
                </button>
              )
            )}
          </div>

          {/* Confidence Stars & Rounds */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 4,
            }}
          >
            <div>
              <span className="field-label" style={{ display: 'block', marginBottom: 6 }}>
                Nivel de confianza
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Confianza ${star} de 5`}
                    onClick={() => handlePatch({ confidence: star })}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background:
                        star <= confidence ? 'var(--warm-soft)' : 'var(--bg-subtle)',
                      color: star <= confidence ? 'var(--warm)' : 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Star
                      size={17}
                      fill={star <= confidence ? 'currentColor' : 'none'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label" style={{ display: 'block', marginBottom: 6 }}>
                Vueltas al tema
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ width: 38, padding: 0 }}
                  onClick={() => handlePatch({ rounds: Math.max(0, rounds - 1) })}
                >
                  −
                </button>
                <span className="mono" style={{ fontWeight: 800, fontSize: '1rem', minWidth: 26, textAlign: 'center' }}>
                  {rounds}
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ width: 38, padding: 0 }}
                  onClick={() => handlePatch({ rounds: Math.min(99, rounds + 1) })}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Study Time Logger */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span className="field-label">
                <Clock size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                Tiempo acumulado
              </span>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal)' }}>
                {Math.floor(minutesStudied / 60)}h {minutesStudied % 60}min
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[15, 30, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ flex: 1 }}
                  onClick={() =>
                    handlePatch({ minutesStudied: minutesStudied + mins })
                  }
                >
                  +{mins} min
                </button>
              ))}
            </div>
          </div>

          {/* Personal Notes */}
          <div className="field-group">
            <label htmlFor="topic-notes" className="field-label">
              Mis apuntes, dudas y trucos de este tema
            </label>
            <textarea
              id="topic-notes"
              className="text-area"
              maxLength={2000}
              placeholder="Anota aquí tus reglas mnemotécnicas, cifras que más te cuestan o dudas para repasar..."
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
            />
            <button
              type="button"
              id="btn-save-topic-notes"
              className="btn btn-soft btn-sm"
              style={{ alignSelf: 'flex-end' }}
              onClick={() => handlePatch({ notes: notesDraft })}
            >
              <Save size={15} />
              Guardar notas
            </button>
          </div>
        </section>

        {/* Extracted Video Insights (Option A Transcribed CEISAL Classes!) */}
        {videoInsight && videoInsight.tips.length > 0 && (
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={18} color="var(--warm)" />
                <strong style={{ fontSize: '0.95rem' }}>
                  Claves extraídas de la clase en vídeo
                </strong>
              </div>
              <span className="badge badge-warm">
                {videoInsight.professor} · {videoInsight.durationMin} min
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {videoInsight.summary}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {videoInsight.tips.map((tip, idx) => (
                <div key={idx} className="video-tip-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className={`badge ${tip.category === 'trampa' ? 'badge-danger' : tip.category === 'mnemotecnica' ? 'badge-warm' : 'badge-teal'}`}>
                      {tip.category === 'trampa' ? 'Ojo en examen' : tip.category === 'mnemotecnica' ? 'Truco del profe' : 'Punto clave'}
                    </span>
                    <a
                      href={`https://drive.google.com/file/d/${tip.driveId}/view`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono"
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: 'var(--teal)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      Min {tip.timestamp} <ExternalLink size={12} />
                    </a>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.45 }}>
                    {tip.highlight}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Didactic Key Points & Exam Traps */}
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={18} color="var(--teal)" />
            <strong style={{ fontSize: '0.95rem' }}>Resumen didáctico clave</strong>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selectedTopic.keyPoints.map((kp, i) => (
              <li key={i} style={{ fontSize: '0.86rem', lineHeight: 1.48, color: 'var(--text)' }}>
                {kp}
              </li>
            ))}
          </ul>

          {selectedTopic.examTraps.length > 0 && (
            <div className="mnemonic-box" style={{ marginTop: 4 }}>
              <strong style={{ display: 'block', marginBottom: 4 }}>
                Trampas frecuentes de examen:
              </strong>
              {selectedTopic.examTraps.map((tr, i) => (
                <div key={i} style={{ marginTop: i > 0 ? 4 : 0 }}>
                  • {tr}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Google Drive Class Videos & PDFs */}
        {(resources.videos.length > 0 ||
          resources.officialPdfs.length > 0 ||
          resources.pdfs.length > 0) && (
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Video size={18} color="var(--teal)" />
              <strong style={{ fontSize: '0.95rem' }}>
                Tus clases en vídeo y PDFs en Drive
              </strong>
            </div>

            {resources.videos.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <PlayCircle size={22} color="var(--warm)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {v.professor} · {v.part}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Vídeo clase CEISAL ({v.sizeMB} MB)
                    </div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </a>
            ))}

            {resources.officialPdfs.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <FileText size={20} color="var(--teal)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {pdf.title}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--teal)' }}>
                      Normativa oficial vigente CHGUV
                    </div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </a>
            ))}

            {resources.pdfs.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <FileText size={20} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {pdf.title}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                      {pdf.kind || 'Material CEISAL'}
                    </div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </a>
            ))}
          </section>
        )}
      </div>
    );
  }

  // ===== 33-TOPIC SYLLABUS LIST VIEW =====
  const transcribedCount = Object.keys(VIDEO_INSIGHTS).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="section-header">
        <h1 className="section-title" style={{ fontSize: '1.2rem' }}>
          Temario Oficial (33 temas)
        </h1>
        <span className="section-meta">CO/30/24 CHGUV</span>
      </div>

      {/* Collapsible Official Bibliography CO/30/24 (published 12/11/2026) */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '12px 14px' }}>
        <button
          type="button"
          id="btn-toggle-bibliography"
          onClick={() => setShowBibliography((v) => !v)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            background: 'none',
            border: 'none',
            padding: 0,
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            color: 'inherit',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <BookOpen size={19} color="var(--teal)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: '0.9rem', lineHeight: 1.25 }}>
                Bibliografía oficial CO/30/24 ({OFFICIAL_BIBLIOGRAPHY.publishedDate})
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                8 libros FP con ISBN · Alcance legal exacto · Guías 2025–2026
              </div>
            </div>
          </div>
          {showBibliography ? (
            <ChevronUp size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          ) : (
            <ChevronDown size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          )}
        </button>

        {showBibliography && (
          <div
            id="official-bibliography-panel"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              paddingTop: 8,
              borderTop: '1px solid var(--border)',
              fontSize: '0.8rem',
              lineHeight: 1.45,
            }}
          >
            <a
              href={OFFICIAL_BIBLIOGRAPHY.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft btn-sm"
              style={{ justifyContent: 'space-between' }}
            >
              <span>Abrir PDF oficial de bibliografía CHGUV</span>
              <ExternalLink size={15} />
            </a>

            <div>
              <strong style={{ display: 'block', marginBottom: 6, color: 'var(--teal)' }}>
                Manuales FP oficiales del Temario Específico (86 % del examen)
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {OFFICIAL_BIBLIOGRAPHY.specificBooks.map((b, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ fontWeight: 700 }}>
                      {b.title} ({b.editorial}, {b.year})
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {b.authors} · <span className="mono">ISBN {b.isbn}</span>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {b.scope}
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700 }}>
                    {OFFICIAL_BIBLIOGRAPHY.generalBook.title} ({OFFICIAL_BIBLIOGRAPHY.generalBook.editorial},{' '}
                    {OFFICIAL_BIBLIOGRAPHY.generalBook.year})
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    {OFFICIAL_BIBLIOGRAPHY.generalBook.authors} ·{' '}
                    <span className="mono">ISBN {OFFICIAL_BIBLIOGRAPHY.generalBook.isbn}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', marginBottom: 6, color: 'var(--teal)' }}>
                Alcance normativo exacto por tema (Bloques General y Normativa)
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {OFFICIAL_BIBLIOGRAPHY.exactLegalScope.map((item, idx) => (
                  <li key={idx} style={{ color: 'var(--text-secondary)' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <strong style={{ display: 'block', marginBottom: 6, color: 'var(--warm)' }}>
                Guías y resoluciones oficiales 2024–2026 integradas en la app
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {OFFICIAL_BIBLIOGRAPHY.official2026Guidelines.map((g, idx) => (
                  <a
                    key={idx}
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-item"
                    style={{ alignItems: 'flex-start' }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{g.title}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--teal)' }}>
                        {g.organismo} · {g.date}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {g.summary}
                      </div>
                    </div>
                    <ExternalLink size={15} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="search-box">
        <Search size={18} />
        <input
          type="search"
          className="search-input"
          placeholder="Buscar tema, ley, escala o concepto (ej. UPP, 22/2025, CHGUV)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="pill-row">
        <button
          type="button"
          className={`filter-pill ${blockFilter === 'all' ? 'active' : ''}`}
          onClick={() => setBlockFilter('all')}
        >
          Todos (33)
        </button>
        <button
          type="button"
          className={`filter-pill ${blockFilter === 'especifico' ? 'active' : ''}`}
          onClick={() => setBlockFilter('especifico')}
        >
          Específico · 86% (20)
        </button>
        <button
          type="button"
          className={`filter-pill ${blockFilter === 'normativa' ? 'active' : ''}`}
          onClick={() => setBlockFilter('normativa')}
        >
          Normativa · 8% (6)
        </button>
        <button
          type="button"
          className={`filter-pill ${blockFilter === 'general' ? 'active' : ''}`}
          onClick={() => setBlockFilter('general')}
        >
          General · 6% (7)
        </button>
        {transcribedCount > 0 && (
          <button
            type="button"
            className={`filter-pill ${blockFilter === 'transcribed' ? 'active' : ''}`}
            onClick={() => setBlockFilter('transcribed')}
          >
            <Sparkles size={13} />
            Vídeos analizados ({transcribedCount})
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filteredTopics.map((topic) => {
          const prog = topicProgress[topic.id];
          const status: TopicStatus = prog?.status ?? 'pending';
          const statusInfo = STATUS_CONFIG[status];
          const vidCount = DRIVE_CATALOG[String(topic.id)]?.videos.length ?? 0;
          const hasInsights = Boolean(VIDEO_INSIGHTS[String(topic.id)]);
          const mCount = mistakeCountByTopic[topic.id] || 0;

          return (
            <button
              key={topic.id}
              type="button"
              className="topic-row"
              onClick={() => onSelectTopic(topic.id)}
            >
              <div className="topic-row-top">
                <span className="topic-code">{topic.officialCode}</span>
                <span className={`badge ${statusInfo.badgeClass}`}>
                  {statusInfo.label}
                </span>
              </div>
              <p className="topic-title">{topic.title}</p>
              <div className="topic-meta-row">
                <span className="badge badge-neutral">
                  {questionCountByTopic[topic.id] || 0} preg.
                </span>
                {vidCount > 0 && (
                  <span className="badge badge-neutral">
                    <Video size={11} /> {vidCount} {vidCount === 1 ? 'vídeo' : 'vídeos'}
                  </span>
                )}
                {hasInsights && (
                  <span className="badge badge-warm">
                    <Sparkles size={11} /> Claves vídeo
                  </span>
                )}
                {topic.laws && topic.laws.length > 0 && (
                  <span className="badge badge-teal">
                    <Scale size={11} /> {topic.laws.length}{' '}
                    {topic.laws.length === 1 ? 'norma' : 'normas'}
                  </span>
                )}
                {topic.updateAlert && (
                  <span className="badge badge-amber">Actualizado</span>
                )}
                {mCount > 0 && (
                  <span className="badge badge-danger">
                    {mCount} {mCount === 1 ? 'fallo' : 'fallos'}
                  </span>
                )}
                {(prog?.rounds ?? 0) > 0 && (
                  <span className="badge badge-teal">Vuelta {prog?.rounds}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
