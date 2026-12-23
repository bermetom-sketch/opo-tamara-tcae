import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Layers,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import questionsRaw from '../data/questions.json';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import type {
  CustomFlashcard,
  Flashcard,
  FlashcardProgress,
  MistakeCard,
  Question,
} from '../types';

const QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  (questionsRaw as Question[]).map((q) => [q.id, q])
);

type DeckFilter = 'due' | 'video' | 'mistakes' | 'custom' | 'all';

interface FlashcardsViewProps {
  initialTopicFilter: number | null;
  onClearTopicFilter: () => void;
  flashcardProgress: Record<string, FlashcardProgress>;
  customFlashcards: CustomFlashcard[];
  mistakes: Record<string, MistakeCard>;
  onRateCard: (card: Flashcard, quality: 'hard' | 'medium' | 'easy') => Promise<void>;
  onCreateCustomCard: (card: {
    topicId: number;
    front: string;
    back: string;
    mnemonic: string;
  }) => Promise<void>;
  onDeleteCustomCard: (cardId: string) => Promise<void>;
}

const TAG_LABELS: Record<Flashcard['tag'], string> = {
  cifra: 'Cifra de examen',
  concepto: 'Concepto clave',
  normativa: 'Normativa',
  escala: 'Escala / Clasificación',
  tecnica: 'Técnica TCAE',
  video: 'Truco de vídeo',
};

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  initialTopicFilter,
  onClearTopicFilter,
  flashcardProgress,
  customFlashcards,
  mistakes,
  onRateCard,
  onCreateCustomCard,
  onDeleteCustomCard,
}) => {
  const [deck, setDeck] = useState<DeckFilter>(initialTopicFilter ? 'all' : 'due');
  const [topicFilter, setTopicFilter] = useState<number>(initialTopicFilter ?? 0);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [swipeDx, setSwipeDx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTopicId, setNewTopicId] = useState<number>(initialTopicFilter || 14);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newMnemonic, setNewMnemonic] = useState('');
  const [creating, setCreating] = useState(false);

  // Sync external topic filter when navigating from Syllabus
  React.useEffect(() => {
    if (initialTopicFilter) {
      setTopicFilter(initialTopicFilter);
      setDeck('all');
      setCardIndex(0);
      setFlipped(false);
      onClearTopicFilter();
    }
  }, [initialTopicFilter, onClearTopicFilter]);

  // Convert active failed test questions into instant reinforcement flashcards!
  const mistakeFlashcards: Flashcard[] = useMemo(() => {
    const out: Flashcard[] = [];
    for (const m of Object.values(mistakes)) {
      if (m.mastered) continue;
      const q = QUESTIONS_BY_ID[m.questionId];
      if (!q) continue;
      out.push({
        id: `mistake_${q.id}`,
        topicId: q.topicId,
        front: q.question,
        back: `Respuesta correcta: ${q.options[q.correctIndex]}`,
        mnemonic:
          q.explanation ||
          'Repásala hoy y vuelve a acertarla en tu test de refuerzo.',
        tag: 'concepto',
        imageUrl: q.imageUrl,
        imageAlt: q.imageAlt,
      });
    }
    return out;
  }, [mistakes]);

  const mappedCustomCards: Flashcard[] = useMemo(
    () =>
      customFlashcards.map((c) => ({
        id: c.id || `custom_${c.createdAt}`,
        topicId: c.topicId,
        front: c.front,
        back: c.back,
        mnemonic: c.mnemonic,
        tag: 'concepto',
        isCustom: true,
      })),
    [customFlashcards]
  );

  const allStudyCards = useMemo(
    () => [...mappedCustomCards, ...FLASHCARDS],
    [mappedCustomCards]
  );

  const videoCards = useMemo(
    () => FLASHCARDS.filter((c) => c.tag === 'video'),
    []
  );

  const activeDeckCards = useMemo(() => {
    const now = Date.now();
    let list: Flashcard[] = [];
    if (deck === 'video') {
      list = videoCards;
    } else if (deck === 'mistakes') {
      list = mistakeFlashcards;
    } else if (deck === 'custom') {
      list = mappedCustomCards;
    } else if (deck === 'due') {
      list = allStudyCards.filter((c) => {
        const p = flashcardProgress[c.id];
        return !p || p.nextReviewAt <= now || p.status !== 'mastered';
      });
    } else {
      list = allStudyCards;
    }

    if (topicFilter > 0) {
      list = list.filter((c) => c.topicId === topicFilter);
    }
    return list;
  }, [deck, topicFilter, videoCards, mistakeFlashcards, mappedCustomCards, allStudyCards, flashcardProgress]);

  const safeIndex =
    activeDeckCards.length > 0 ? cardIndex % activeDeckCards.length : 0;
  const currentCard = activeDeckCards[safeIndex] ?? null;
  const currentTopic = currentCard ? TOPICS_BY_ID[currentCard.topicId] : null;
  const currentProg = currentCard ? flashcardProgress[currentCard.id] : undefined;

  const handleRate = async (quality: 'hard' | 'medium' | 'easy') => {
    if (!currentCard) return;
    if (navigator.vibrate) navigator.vibrate(quality === 'easy' ? 14 : 8);
    setFlipped(false);
    setSwipeDx(0);
    setCardIndex((prev) => prev + 1);
    try {
      await onRateCard(currentCard, quality);
    } catch {
      // Handled by App toast
    }
  };

  // Touch swipe handlers for Galaxy S25 Ultra one-handed feel
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 12) setSwipeDx(Math.max(-120, Math.min(120, dx)));
  };
  const onTouchEnd = () => {
    if (touchStartX.current === null) return;
    touchStartX.current = null;
    if (swipeDx > 78 && flipped) {
      void handleRate('easy');
    } else if (swipeDx < -78 && flipped) {
      void handleRate('hard');
    } else {
      setSwipeDx(0);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    setCreating(true);
    try {
      await onCreateCustomCard({
        topicId: newTopicId,
        front: newFront.trim().slice(0, 400),
        back: newBack.trim().slice(0, 1000),
        mnemonic: newMnemonic.trim().slice(0, 300),
      });
      setNewFront('');
      setNewBack('');
      setNewMnemonic('');
      setShowCreateModal(false);
      setDeck('custom');
      setTopicFilter(0);
      setCardIndex(0);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="section-header">
        <h1 className="section-title" style={{ fontSize: '1.2rem' }}>
          Fichas Didácticas
        </h1>
        <button
          type="button"
          id="btn-open-new-flashcard"
          className="btn btn-soft btn-sm"
          onClick={() => setShowCreateModal((v) => !v)}
        >
          {showCreateModal ? <X size={15} /> : <Plus size={15} />}
          {showCreateModal ? 'Cerrar' : 'Crear ficha'}
        </button>
      </div>

      {/* Create Personal Flashcard Drawer */}
      {showCreateModal && (
        <form
          className="card"
          onSubmit={handleCreateSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <strong style={{ fontSize: '0.95rem' }}>Nueva ficha didáctica personal</strong>
          <div className="field-group">
            <label htmlFor="new-card-topic" className="field-label">
              Tema oficial
            </label>
            <select
              id="new-card-topic"
              className="select-input"
              value={newTopicId}
              onChange={(e) => setNewTopicId(Number(e.target.value))}
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.officialCode} · {t.shortTitle}
                </option>
              ))}
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="new-card-front" className="field-label">
              Pregunta o concepto (cara delantera)
            </label>
            <input
              id="new-card-front"
              type="text"
              required
              maxLength={400}
              className="text-input"
              placeholder="Ej. ¿Qué colores lleva la gráfica de constantes?"
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="new-card-back" className="field-label">
              Respuesta didáctica (cara trasera)
            </label>
            <textarea
              id="new-card-back"
              required
              maxLength={1000}
              className="text-area"
              placeholder="Tª Rojo, Pulso Azul, Respiración Negro, TA Verde."
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="new-card-mnemonic" className="field-label">
              Truco o regla mnemotécnica (opcional)
            </label>
            <input
              id="new-card-mnemonic"
              type="text"
              maxLength={300}
              className="text-input"
              placeholder="Ej. Rojo = calor · Azul = sangre venosa"
              value={newMnemonic}
              onChange={(e) => setNewMnemonic(e.target.value)}
            />
          </div>
          <button
            type="submit"
            id="btn-save-custom-card"
            className="btn btn-primary btn-block"
            disabled={creating}
          >
            {creating ? 'Guardando...' : 'Guardar ficha en mi mazo'}
          </button>
        </form>
      )}

      {/* Deck Filter Pills */}
      <div className="pill-row">
        <button
          type="button"
          className={`filter-pill ${deck === 'due' ? 'active' : ''}`}
          onClick={() => {
            setDeck('due');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          <Sparkles size={13} />
          Para repasar hoy
        </button>
        <button
          type="button"
          id="btn-deck-video"
          className={`filter-pill ${deck === 'video' ? 'active' : ''}`}
          onClick={() => {
            setDeck('video');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          Trucos vídeos ({videoCards.length})
        </button>
        <button
          type="button"
          className={`filter-pill ${deck === 'mistakes' ? 'active' : ''}`}
          onClick={() => {
            setDeck('mistakes');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          <ShieldAlert size={13} />
          De tus fallos ({mistakeFlashcards.length})
        </button>
        <button
          type="button"
          className={`filter-pill ${deck === 'all' ? 'active' : ''}`}
          onClick={() => {
            setDeck('all');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          <Layers size={13} />
          Todas ({allStudyCards.length})
        </button>
        <button
          type="button"
          className={`filter-pill ${deck === 'custom' ? 'active' : ''}`}
          onClick={() => {
            setDeck('custom');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          Mis fichas ({mappedCustomCards.length})
        </button>
      </div>

      {/* Topic Filter Dropdown */}
      <select
        aria-label="Filtrar fichas por tema"
        className="select-input"
        value={topicFilter}
        onChange={(e) => {
          setTopicFilter(Number(e.target.value));
          setCardIndex(0);
          setFlipped(false);
        }}
      >
        <option value={0}>Todos los temas (33 temas oficiales)</option>
        {TOPICS.map((t) => (
          <option key={t.id} value={t.id}>
            {t.officialCode} · {t.shortTitle}
          </option>
        ))}
      </select>

      {/* Active Flashcard Stage */}
      {currentCard ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Ficha {safeIndex + 1} de {activeDeckCards.length}
            </span>
            {currentProg && (
              <span
                className={`badge ${
                  currentProg.status === 'mastered' ? 'badge-success' : 'badge-amber'
                }`}
              >
                {currentProg.status === 'mastered'
                  ? `Dominada (repaso ${currentProg.intervalDays}d)`
                  : 'En repaso'}
              </span>
            )}
          </div>

          <div
            className="flashcard-stage"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            style={{
              transform: `translateX(${swipeDx}px) rotate(${swipeDx * 0.04}deg)`,
              transition: swipeDx === 0 ? 'transform 0.25s ease' : 'none',
            }}
          >
            <div
              className={`flashcard-inner ${flipped ? 'flipped' : ''}`}
              onClick={() => {
                if (navigator.vibrate) navigator.vibrate(8);
                setFlipped((f) => !f);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              {/* FRONT FACE */}
              <div className="flashcard-face">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="topic-code">
                    {currentTopic?.officialCode ?? `T${currentCard.topicId}`}
                  </span>
                  <span className="badge badge-teal">
                    {TAG_LABELS[currentCard.tag]}
                  </span>
                </div>

                <p className="flashcard-question">{currentCard.front}</p>

                {currentCard.imageUrl && (
                  <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
                    <img
                      src={`${import.meta.env.BASE_URL}${currentCard.imageUrl}`}
                      alt={currentCard.imageAlt || 'Imagen de la ficha'}
                      style={{
                        width: 140,
                        height: 'auto',
                        maxWidth: '100%',
                        borderRadius: 12,
                        background: '#ffffff',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Toca la tarjeta para girar y ver la respuesta
                  </span>
                  {currentCard.isCustom && (
                    <button
                      type="button"
                      aria-label="Eliminar ficha personal"
                      onClick={(e) => {
                        e.stopPropagation();
                        void onDeleteCustomCard(currentCard.id);
                      }}
                      style={{ color: 'var(--danger)', padding: 6 }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* BACK FACE */}
              <div className="flashcard-face flashcard-back">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="topic-code">
                    {currentTopic?.shortTitle ?? `Tema ${currentCard.topicId}`}
                  </span>
                  <span className="badge badge-success">Respuesta</span>
                </div>

                <p className="flashcard-answer">{currentCard.back}</p>

                {currentCard.mnemonic && (
                  <div className="mnemonic-box">
                    <strong>Truco de memoria:</strong> {currentCard.mnemonic}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Thumb-Zone Spaced Repetition Buttons */}
          {!flipped ? (
            <button
              type="button"
              id="btn-flip-flashcard"
              className="btn btn-primary btn-block"
              onClick={() => setFlipped(true)}
            >
              Ver respuesta y truco
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ margin: 0, textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                ¿Cómo la llevas? (o desliza ← cuesta / → dominada)
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                <button
                  type="button"
                  id="btn-rate-hard"
                  className="btn btn-danger-soft btn-sm"
                  style={{ flexDirection: 'column', height: 56, gap: 2 }}
                  onClick={() => void handleRate('hard')}
                >
                  <RotateCcw size={15} />
                  <span>Me cuesta</span>
                </button>
                <button
                  type="button"
                  id="btn-rate-medium"
                  className="btn btn-outline btn-sm"
                  style={{ flexDirection: 'column', height: 56, gap: 2 }}
                  onClick={() => void handleRate('medium')}
                >
                  <span>Dudosa</span>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>3 días</span>
                </button>
                <button
                  type="button"
                  id="btn-rate-easy"
                  className="btn btn-primary btn-sm"
                  style={{ flexDirection: 'column', height: 56, gap: 2 }}
                  onClick={() => void handleRate('easy')}
                >
                  <CheckCircle2 size={15} />
                  <span>¡Dominada!</span>
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <section className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
          <CheckCircle2 size={36} color="var(--success)" style={{ marginBottom: 8 }} />
          <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem' }}>
            {deck === 'mistakes'
              ? '¡Sin fallos pendientes de repasar!'
              : deck === 'custom'
              ? 'Aún no has creado fichas personales'
              : '¡Has completado todas las fichas de este filtro!'}
          </h3>
          <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {deck === 'custom'
              ? 'Pulsa «Crear ficha» arriba para guardar tus propios resúmenes o trucos.'
              : 'Puedes cambiar de mazo arriba o hacer un test rápido para ponerte a prueba.'}
          </p>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => {
              setDeck('all');
              setTopicFilter(0);
              setCardIndex(0);
            }}
          >
            Ver las {allStudyCards.length} fichas
          </button>
        </section>
      )}
    </div>
  );
};
