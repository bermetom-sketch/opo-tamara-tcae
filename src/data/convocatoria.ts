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
  estadoActual:
    'Listado definitivo (09/09/2026) · Bibliografía oficial (12/11/2026) · Comisión de Selección (24/11/2026) · Pendiente fecha de examen',
  portalUrl: 'https://chguv.san.gva.es/empleopublico',
  bibliographyPdfUrl: 'https://chguv.san.gva.es/documents/d/chguv/co-30-24_tcae',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1HhMx8WYqR_VzVVebHIT-FjGZ6tUkekaW',
} as const;

export interface OfficialBookRef {
  title: string;
  editorial: string;
  year: string;
  isbn: string;
  authors: string;
  scope: string;
}

export interface OfficialGuidelineRef {
  title: string;
  organismo: string;
  date: string;
  summary: string;
  url: string;
}

export const OFFICIAL_BIBLIOGRAPHY = {
  publishedDate: '12/11/2026',
  pdfUrl: 'https://chguv.san.gva.es/documents/d/chguv/co-30-24_tcae',
  specificBooks: [
    {
      title: 'Técnicas Básicas de Enfermería',
      editorial: 'McGraw-Hill',
      year: '2017',
      isbn: '978-84-486-0961-0',
      authors: 'A. M. Fernández Espinosa & E. Pérez de la Plaza',
      scope: 'Temario Específico (E6–E15 · piel, movilización, UPP, constantes, respiración, eliminación, nutrición, fármacos, termoterapia)',
    },
    {
      title: 'Técnicas Básicas de Enfermería',
      editorial: 'Editex',
      year: '2021',
      isbn: '978-84-1321-572-3',
      authors: 'Gómez Arribas & Blasco Colmenarejo',
      scope: 'Temario Específico (técnicas asistenciales, cuidados básicos y protocolos clínicos)',
    },
    {
      title: 'Higiene del Medio Hospitalario y Limpieza del Material',
      editorial: 'McGraw-Hill',
      year: '2017',
      isbn: '978-84-486-1216-0',
      authors: 'A. M. Fernández Espinosa & E. Pérez de la Plaza',
      scope: 'Temario Específico (E3 residuos, E17–E19 infecciones, aislamiento, esterilización y muestras biológicas)',
    },
    {
      title: 'Higiene del Medio Hospitalario y Limpieza del Material',
      editorial: 'Editex',
      year: '2021',
      isbn: '978-84-1321-574-7',
      authors: 'Editex Sanidad',
      scope: 'Temario Específico (limpieza, desinfección, asepsia, esterilización y residuos)',
    },
    {
      title: 'Operaciones Administrativas y Documentación Sanitaria',
      editorial: 'McGraw-Hill',
      year: '2017',
      isbn: '978-84-486-1202-3',
      authors: 'McGraw-Hill Sanidad',
      scope: 'Temario Específico (E2 niveles asistenciales, E4 documentación/historia clínica y E5 almacén sanitario)',
    },
    {
      title: 'Operaciones Administrativas y Documentación Sanitaria',
      editorial: 'Editex',
      year: '2021',
      isbn: '978-84-1321-578-5',
      authors: 'Editex Sanidad',
      scope: 'Temario Específico (estructura SNS, gestión documental y existencias)',
    },
    {
      title: 'Primeros Auxilios',
      editorial: 'McGraw-Hill',
      year: '2017',
      isbn: '978-84-486-1186-6',
      authors: 'A. M. Fernández Espinosa, E. Pérez de la Plaza et al.',
      scope: 'Temario Específico (E16 · PAS, SVB, traumatismos, hemorragias y quemaduras)',
    },
    {
      title: 'Promoción de la Salud y Apoyo Psicológico al Paciente',
      editorial: 'McGraw-Hill',
      year: '2017',
      isbn: '978-84-486-1204-7',
      authors: 'Benito Lahuerta et al.',
      scope: 'Temario Específico (E1 salud-enfermedad y E20 ancianidad, apoyo psicológico y duelo)',
    },
  ] as OfficialBookRef[],
  generalBook: {
    title: 'Introducción a la informática. Guía visual (Caps. 1–6) + Documentación oficial Microsoft 365 / Windows 11',
    editorial: 'Anaya Multimedia',
    year: '2022',
    isbn: '978-84-415-4557-1',
    authors: 'J. D. Pérez Villa',
    scope: 'Temas 5 y 6 (hardware, Windows 11, Word, Excel, PowerPoint, Outlook, OneDrive, Teams y Edge)',
  } as OfficialBookRef,
  exactLegalScope: [
    'T1–T2: CE 1978 · LO 5/1982 Estatut d’Autonomia CV · Ley 5/1983 del Consell.',
    'T3: LO 1/2004 Violencia de Género (T. Preliminar y T. I) · Guía Evaluación de Políticas Públicas (Cap. II, Min. Hacienda) · Ley 1/2022 Transparencia CV (T. Preliminar, T. I y T. III) · Ley 39/2006 Dependencia (T. Preliminar y T. I Caps. I–III) · II Plan de Igualdad CHGUV (BOP 29/09/2023).',
    'T4: LO 3/2018 LOPDGDD (Títulos II y III) · Decreto 54/2025 Simplificación Administrativa CV.',
    'T7: Historia CHGUV · Estatutos Refundidos CHGUV (DOGV 09/07/2024) · ROEF CHGUV (DOGV 31/01/2024) · V Convenio Colectivo CHGUV (BOP 16/07/2020).',
    'T8–T13: RD 1030/2006 (arts. 1–3) · Ley 10/2014 Salud CV (Títulos I, II, III y V) · Decreto 74/2007 (Cap. I) · RDL 5/2015 TREBEP (Títulos I y II) · Decreto 22/2025 ROF Sanidad · Decretos 81/2020 y 82/2020 · Ley 31/1995 PRL (Caps. I, II y III).',
  ],
  official2026Guidelines: [
    {
      title: 'Calendario de Vacunación Sistemática CV 2026',
      organismo: 'DOGV · Conselleria de Sanidad',
      date: '13/03/2026 y 06/10/2026',
      summary: 'MenACWY (4 y 12 m), recuerdo MenB (12 a), SRPV (2–4 a), gripe infantil hasta 71 m (intranasal ≥24 m), VPH rescate (varones 2001–2010 / mujeres ≤25 a), VRS adultos y SIV (D.99/2024).',
      url: 'https://www.sp.san.gva.es/sscc/opciones4.jsp?CodPunto=3193&Opcion=SANMS119&MenuSup=SANMS11&Nivel=2',
    },
    {
      title: 'Guías ERC 2025 (Soporte Vital Básico y Primeros Auxilios)',
      organismo: 'European Resuscitation Council (traducción oficial español)',
      date: '2025–2026',
      summary: 'Llamar al 112 antes de confirmar respiración, 3 pasos, no bajar de la cama al suelo, retirada mod. COVID, SpO₂ 94–98 % (EPOC 88–92 %, <88 % alto flujo) y adrenalina 0,5 mg IM.',
      url: 'https://aesp-rcp.es/Documentos_web_AESP/Guias_ERC_2025/ERC_Guidelines_BLS_2025%20ESP.pdf',
    },
    {
      title: 'Guía Rápida de Prevención de Lesiones por Presión (LPP)',
      organismo: 'GNEAUPP / SNS',
      date: '2024',
      summary: 'Braden <8–24 h (reevaluar 24 h / 72 h / 7 d), dispositivos cada 12 h, cambios 2 h (4 h SEMP), máx. 30°, espuma poliuretano talón 13×/72 h y óxido zinc ≥10 % con retirada oleosa.',
      url: 'https://gneaupp.info/wp-content/uploads/2024/05/guia-rapida-prevencion-de-lesiones-por-presion-digital-pagina-gaigu.pdf',
    },
    {
      title: 'Portal Empleo Público CHGUV · Convocatoria CO/30/24',
      organismo: 'Consorcio Hospital General Universitario de València',
      date: 'Actualizado Nov 2026',
      summary: 'Bases, bibliografía oficial, comisión de selección y exámenes oficiales anteriores (CO/76/22 de 2025 y CO/32/22 de 2024 ya integrados en la app).',
      url: 'https://chguv.san.gva.es/empleopublico',
    },
  ] as OfficialGuidelineRef[],
};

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
