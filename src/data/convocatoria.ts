import { BlockId, ExamTurn, LangLevel } from '../types';

export const CONVOCATORIA = {
  code: 'CO/30/24',
  category: 'TCAE (Grupo C · Subgrupo C2 · Personal laboral fijo)',
  organismo: 'Consorcio Hospital General Universitario de València (CHGUV)',
  totalPlazas: 72,
  plazasLibre: 69,
  plazasDiversidad: 5,
  plazasInterna: 3,
  oposicionMaxPts: 150,
  concursoMaxPts: 100,
  corteMinimoPts: 67.5,
  libreQuestions: 50,
  libreMinutes: 63,
  internaQuestions: 43,
  internaMinutes: 54,
  penaltyRatio: 3, // 3 errores restan 1 acierto
  salaryBaseAnual: '22.613,56 €',
  salaryEspecialesAnual: '23.099,22 €',
  estadoActual: 'Comisión de Selección nombrada (DOGV 24/11/2026) · Pendiente fecha de examen',
  portalUrl: 'https://chguv.san.gva.es/empleopublico',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1HhMx8WYqR_VzVVebHIT-FjGZ6tUkekaW',
} as const;

export const BLOCK_META: Record<
  BlockId,
  {
    name: string;
    shortName: string;
    examQuestions: number;
    examPercent: number;
    topicRange: string;
    description: string;
  }
> = {
  especifico: {
    name: 'Temario Específico',
    shortName: 'Específico',
    examQuestions: 43,
    examPercent: 86,
    topicRange: 'Temas 14–33 (E1–E20)',
    description: 'El corazón de tu plaza: 43 de las 50 preguntas del examen salen de aquí.',
  },
  normativa: {
    name: 'Normativa Sanitaria Común',
    shortName: 'Normativa',
    examQuestions: 4,
    examPercent: 8,
    topicRange: 'Temas 8–13',
    description: 'Cartera SNS, Ley de Salud CV, EBEP, Decreto 22/2025, Carrera y PRL.',
  },
  general: {
    name: 'Temario General',
    shortName: 'General',
    examQuestions: 3,
    examPercent: 6,
    topicRange: 'Temas 1–7',
    description: 'CE 1978, Consell, Igualdad/Transparencia, Informática y Tema 7 propio del CHGUV.',
  },
};

export function calculateExamScore150(
  correct: number,
  wrong: number,
  totalQuestions: number
): { netCorrect: number; score150: number; passed: boolean } {
  const netCorrect = Math.max(0, correct - wrong / CONVOCATORIA.penaltyRatio);
  const score150 = totalQuestions > 0 ? Math.round((netCorrect / totalQuestions) * 150 * 100) / 100 : 0;
  return {
    netCorrect: Math.round(netCorrect * 100) / 100,
    score150,
    passed: score150 >= CONVOCATORIA.corteMinimoPts,
  };
}

const VALENCIANO_PTS: Record<LangLevel, number> = {
  none: 0,
  A1: 0.5,
  A2: 1.5,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

const IDIOMAS_PTS: Record<LangLevel, number> = {
  none: 0,
  A1: 0.15,
  A2: 0.25,
  B1: 0.5,
  B2: 0.75,
  C1: 1.0,
  C2: 1.5,
};

export function calculateBaremo100(params: {
  monthsSNS: number;
  monthsOther: number;
  coursesPts: number;
  valenciano: LangLevel;
  idiomas: LangLevel;
}): { expPts: number; formPts: number; valPts: number; idPts: number; total: number } {
  const expPts = Math.min(50, Math.round((params.monthsSNS * 0.23 + params.monthsOther * 0.12) * 100) / 100);
  const formPts = Math.min(35, Math.round(params.coursesPts * 100) / 100);
  const valPts = VALENCIANO_PTS[params.valenciano] ?? 0;
  const idPts = IDIOMAS_PTS[params.idiomas] ?? 0;
  const total = Math.min(100, Math.round((expPts + formPts + valPts + idPts) * 100) / 100);
  return { expPts, formPts, valPts, idPts, total };
}

export function getExamConfig(turn: ExamTurn) {
  return turn === 'interna'
    ? { total: 43, minutes: 54, general: 0, normativa: 0, especifico: 43 }
    : { total: 50, minutes: 63, general: 3, normativa: 4, especifico: 43 };
}

export const MOTIVATION_QUOTES = [
  'Cada test de 10 minutos hoy es un paso real hacia tu plaza fija en el Hospital General de València.',
  'No hace falta hacerlo perfecto hoy; hace falta no soltar el ritmo. 72 plazas y una lleva tu nombre, Tamara.',
  'Cada fallo que refuerzas hoy es una pregunta trampa que el tribunal ya no te podrá colar el día del examen.',
  'Recuerda el secreto estratégico: el 86 % del examen está en los 20 temas específicos. ¡Domina esos y vuelas!',
  'Constancia gana a intensidad: 15 preguntas y 10 fichas cada día transforman tus resultados en semanas.',
  'En el examen 3 fallos restan 1 acierto: entrenar hoy cuándo responder y cuándo dejar en blanco vale oro.',
  'Tu vocación cuidando pacientes ya la tienes. Ahora solo estamos asegurando el puesto fijo que te mereces.',
  'Cuando te dé pereza empezar, haz solo un test rápido de 5 minutos. El impulso viene justo después.',
];

export function getDailyQuote(): string {
  const now = new Date();
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  return MOTIVATION_QUOTES[dayOfYear % MOTIVATION_QUOTES.length];
}
