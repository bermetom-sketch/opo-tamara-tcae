import type { TopicLawRef } from '../types';

/**
 * Fichero oficial de leyes, decretos y resoluciones clave por tema (CO/30/24 CHGUV).
 * Todas las fechas de expedición y publicación (BOE / DOGV / BOP) están verificadas
 * en boletines oficiales para facilitar la memorización y el repaso activo.
 */
export const TOPIC_LAWS: Record<number, TopicLawRef[]> = {
  1: [
    {
      code: 'Constitución Española (CE 1978)',
      date: '27 de diciembre de 1978 (sanción)',
      published: 'BOE 29/12/1978 (vigor el mismo día)',
      fullTitle: 'Constitución Española de 1978',
      memoryHook: '4 fechas clásicas: Cortes 31/10/1978 → Referéndum 06/12/1978 → Rey 27/12/1978 → BOE y vigor 29/12/1978.',
    },
    {
      code: 'LO 5/1982',
      date: '1 de julio de 1982',
      published: 'BOE 10/07/1982',
      fullTitle: 'Ley Orgánica 5/1982, de Estatuto de Autonomía de la Comunidad Valenciana',
      memoryHook: '1 de julio de 1982 (inicio de verano del 82, año del Mundial en España).',
    },
    {
      code: 'LO 1/2006',
      date: '10 de abril de 2006',
      published: 'BOE 11/04/2006',
      fullTitle: 'Ley Orgánica 1/2006, de reforma de la LO 5/1982 de Estatuto de Autonomía de la CV',
      memoryHook: 'Primera ley orgánica de 2006 (10 de abril): amplía competencias y denomina «Comunitat Valenciana».',
    },
  ],

  2: [
    {
      code: 'Ley 5/1983',
      date: '30 de diciembre de 1983',
      published: 'DOGV 30/12/1983',
      fullTitle: 'Ley 5/1983, del Consell (originariamente de Gobierno Valenciano)',
      memoryHook: '¡Justo la víspera de Nochevieja! 30 de diciembre de 1983 (publicada el mismo día en el DOGV).',
    },
    {
      code: 'Ley 12/2007',
      date: '20 de marzo de 2007',
      published: 'DOGV 23/03/2007',
      fullTitle: 'Ley 12/2007, de modificación de la Ley 5/1983 (pasa a denominarse «del Consell»)',
      memoryHook: 'Justo al día siguiente de Fallas (20 de marzo de 2007): cambia «Gobierno Valenciano» por «Consell».',
    },
  ],

  3: [
    {
      code: 'II Plan de Igualdad CHGUV',
      date: 'Resolución 13 de septiembre de 2023',
      published: 'BOP Valencia 29/09/2023 (vigencia 2023–2027)',
      fullTitle: 'II Plan de Igualdad del Consorcio Hospital General Universitario de València',
      scope: '10 áreas de actuación · Todo el personal CHGUV',
      memoryHook: 'Aprobado 05/05/2023, publicado BOP 29/09/2023 y vigente 4 años (2023–2027).',
    },
    {
      code: 'LO 1/2004',
      date: '28 de diciembre de 2004',
      published: 'BOE 29/12/2004',
      fullTitle: 'Ley Orgánica 1/2004, de Medidas de Protección Integral contra la Violencia de Género',
      scope: 'Alcance CO/30/24: Título Preliminar y Título I',
      memoryHook: 'Día de los Inocentes de 2004 (28 de diciembre) — primera ley orgánica de 2004.',
    },
    {
      code: 'LO 3/2007',
      date: '22 de marzo de 2007',
      published: 'BOE 23/03/2007',
      fullTitle: 'Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres',
      memoryHook: 'Primavera de 2007 (22 de marzo): base legal de los planes de igualdad (art. 46).',
    },
    {
      code: 'RD 901/2020',
      date: '13 de octubre de 2020',
      published: 'BOE 14/10/2020',
      fullTitle: 'Real Decreto 901/2020, por el que se regulan los planes de igualdad y su registro',
      memoryHook: 'Justo tras el Pilar (13 de octubre de 2020): norma usada en el diagnóstico del II Plan CHGUV.',
    },
    {
      code: 'Ley 1/2022',
      date: '13 de abril de 2022',
      published: 'DOGV 22/04/2022',
      fullTitle: 'Ley 1/2022, de Transparencia y Buen Gobierno de la Comunitat Valenciana',
      scope: 'Alcance CO/30/24: T. Preliminar, Título I y Título III',
      memoryHook: 'Primera ley valenciana de 2022 (13 de abril): sustituye a la derogada Ley 2/2015.',
    },
    {
      code: 'Ley 39/2006',
      date: '14 de diciembre de 2006',
      published: 'BOE 15/12/2006',
      fullTitle: 'Ley 39/2006, de Promoción de la Autonomía Personal y Atención a la Dependencia',
      scope: 'Alcance CO/30/24: T. Preliminar y T. I (Caps. I–III)',
      memoryHook: 'Diciembre de 2006 (14/12/2006): crea el SAAD y los 3 Grados de Dependencia.',
    },
  ],

  4: [
    {
      code: 'LO 3/2018 (LOPDGDD)',
      date: '5 de diciembre de 2018',
      published: 'BOE 06/12/2018',
      fullTitle: 'Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales',
      scope: 'Alcance CO/30/24: Título II y Título III',
      memoryHook: '¡Puente de la Constitución 2018! Aprobada el 5/12 y publicada el 6/12 (Día de la Constitución).',
    },
    {
      code: 'Reglamento (UE) 2016/679 (RGPD)',
      date: '27 de abril de 2016',
      published: 'DOUE 04/05/2016 (aplicable desde 25/05/2018)',
      fullTitle: 'Reglamento General de Protección de Datos de la Unión Europea',
      memoryHook: 'Aprobado abril 2016, pero obligatorio en toda la UE desde el 25 de mayo de 2018.',
    },
    {
      code: 'Decreto 54/2025',
      date: '15 de abril de 2025',
      published: 'DOGV 22/04/2025',
      fullTitle: 'Decreto 54/2025, del Consell, de simplificación administrativa y transformación digital',
      scope: 'Novedad oficial 2025 en CO/30/24',
      memoryHook: 'Abril de 2025 (15/04, publicado 22/04): sustituye normativa digital previa de la GVA.',
    },
    {
      code: 'RD 311/2022 (ENS)',
      date: '3 de mayo de 2022',
      published: 'BOE 04/05/2022',
      fullTitle: 'Real Decreto 311/2022, por el que se regula el Esquema Nacional de Seguridad',
      memoryHook: '3 de mayo de 2022 (3-5-22): 311 = ENS vigente (sustituyó al antiguo RD 3/2010).',
    },
    {
      code: 'Ley 6/2020',
      date: '11 de noviembre de 2020',
      published: 'BOE 12/11/2020',
      fullTitle: 'Ley 6/2020, reguladora de determinados aspectos de los servicios electrónicos de confianza',
      memoryHook: '11 del 11 de 2020: sustituye a la antigua Ley 59/2003 de firma electrónica.',
    },
    {
      code: 'Leyes 39/2015 y 40/2015',
      date: '1 de octubre de 2015',
      published: 'BOE 02/10/2015',
      fullTitle: 'Ley 39/2015 (LPACAP · Procedimiento) y Ley 40/2015 (LRJSP · Sector Público)',
      memoryHook: 'Nacieron gemelas el mismo día: 1 de octubre de 2015 (39 = relaciones externas · 40 = funcionamiento interno).',
    },
  ],

  7: [
    {
      code: 'Estatutos Refundidos CHGUV',
      date: 'Resolución 8 de julio de 2024',
      published: 'DOGV 09/07/2024 (Convenio 01–02/07/2024)',
      fullTitle: 'Convenio de colaboración Generalitat–Diputación y Estatutos Refundidos del CHGUV',
      memoryHook: 'Verano de 2024: DOGV 9 de julio de 2024 (7 vocales Generalitat + 7 Diputación).',
    },
    {
      code: 'ROEF del CHGUV',
      date: 'Resolución 13 de diciembre de 2023',
      published: 'DOGV 31/01/2024',
      fullTitle: 'Reglamento de Organización, Estructura y Funcionamiento del CHGUV',
      memoryHook: 'Aprobado diciembre 2023 y publicado el último día de enero de 2024 (31/01/2024).',
    },
    {
      code: 'V Convenio Colectivo CHGUV',
      date: 'Suscrito 26 de diciembre de 2019',
      published: 'BOP Valencia 16/07/2020',
      fullTitle: 'V Convenio Colectivo de trabajo del Consorcio Hospital General Universitario de València',
      memoryHook: 'Publicado BOP 16 de julio de 2020 (art. 16 permuta 1 año · art. 20 jornada 1.589 h).',
    },
    {
      code: 'Decreto 137/2003 (mod. D.38/2016)',
      date: '18 de julio de 2003 (mod. 8 de abril de 2016)',
      published: 'DOGV 29/07/2003 · mod. DOGV 14/04/2016',
      fullTitle: 'Regulación de jornada, horario, permisos, licencias y vacaciones de instituciones sanitarias CV',
      memoryHook: 'Referencia del V Convenio para la jornada ordinaria anual efectiva de 1.589 horas.',
    },
  ],

  8: [
    {
      code: 'RD 1030/2006',
      date: '15 de septiembre de 2006',
      published: 'BOE 16/09/2006',
      fullTitle: 'Real Decreto 1030/2006, por el que se establece la cartera de servicios comunes del SNS y su procedimiento de actualización',
      scope: 'Alcance CO/30/24: Artículos 1 al 3',
      memoryHook: '«10-30 en septiembre de 2006» (15/09/2006): recoge las 8 prestaciones de la cartera común del SNS.',
    },
  ],

  9: [
    {
      code: 'Ley 10/2014',
      date: '29 de diciembre de 2014',
      published: 'DOGV 31/12/2014 (BOE 10/02/2015)',
      fullTitle: 'Ley 10/2014, de la Generalitat, de Salud de la Comunitat Valenciana',
      scope: 'Alcance CO/30/24: Títulos I, II, III y V',
      memoryHook: '29 de diciembre de 2014 (publicada justo en Nochevieja: 31/12/2014). ¡10 de nota en Salud 2014!',
    },
    {
      code: 'Decreto 74/2007',
      date: '18 de mayo de 2007',
      published: 'DOGV 23/05/2007',
      fullTitle: 'Decreto 74/2007, del Consell, Reglamento sobre estructura, organización y funcionamiento de la atención sanitaria en la CV',
      scope: 'Alcance CO/30/24: Capítulo I',
      memoryHook: 'Mayo de 2007 (18/05/2007): estructura los Departamentos de Salud y comisiones clínicas (art. 9).',
    },
    {
      code: 'Ley 41/2002',
      date: '14 de noviembre de 2002',
      published: 'BOE 15/11/2002',
      fullTitle: 'Ley 41/2002, básica reguladora de la autonomía del paciente y documentación clínica',
      memoryHook: '14 de noviembre de 2002: norma estatal básica de consentimiento informado e historia clínica.',
    },
  ],

  10: [
    {
      code: 'RDL 5/2015 (TREBEP)',
      date: '30 de octubre de 2015',
      published: 'BOE 31/10/2015',
      fullTitle: 'Real Decreto Legislativo 5/2015, texto refundido de la Ley del Estatuto Básico del Empleado Público',
      scope: 'Alcance CO/30/24: Título I y Título II (arts. 1–13)',
      memoryHook: '¡Halloween 2015! Aprobado 30 de octubre y publicado el 31 de octubre de 2015 (sustituye Ley 7/2007).',
    },
    {
      code: 'Ley 20/2021',
      date: '28 de diciembre de 2021',
      published: 'BOE 29/12/2021',
      fullTitle: 'Ley 20/2021, de medidas urgentes para la reducción de la temporalidad en el empleo público',
      memoryHook: 'Día de los Inocentes 2021 (28/12/2021): reforma el art. 10 TREBEP (interinos 3 años / 9 en 18 m).',
    },
    {
      code: 'Ley 55/2003 (Estatuto Marco)',
      date: '16 de diciembre de 2003',
      published: 'BOE 17/12/2003 (mod. RDL 12/2022, 5 de julio)',
      fullTitle: 'Ley 55/2003, del Estatuto Marco del personal estatutario de los servicios de salud',
      memoryHook: '16 de diciembre de 2003 («55» como el Estatuto Marco de los sanitarios estatutarios).',
    },
  ],

  11: [
    {
      code: 'Decreto 22/2025',
      date: '11 de febrero de 2025',
      published: 'DOGV 13/02/2025',
      fullTitle: 'Decreto 22/2025, del Consell, por el que se aprueba el Reglamento orgánico y funcional de la Conselleria de Sanidad',
      scope: 'Texto íntegro vigente (deroga D.135/2023 y antiguo D.185/2020)',
      memoryHook: '«22/2025 en febrero del 25» (11/02, DOGV 13/02): recuerda la fórmula 2 SA + 1 Sub + 9 DGs (5+2+2).',
    },
  ],

  12: [
    {
      code: 'Decreto 81/2020',
      date: '24 de julio de 2020',
      published: 'DOGV 31/07/2020',
      fullTitle: 'Decreto 81/2020, del Consell, de regulación del sistema de Carrera Profesional (personal sanitario universitario A1/A2)',
      memoryHook: '81 y 82 nacen juntos el 24 de julio de 2020 (DOGV 31/07/2020): 81 = Carrera (A1/A2 universitarios).',
    },
    {
      code: 'Decreto 82/2020',
      date: '24 de julio de 2020',
      published: 'DOGV 31/07/2020',
      fullTitle: 'Decreto 82/2020, del Consell, de regulación del sistema de Desarrollo Profesional (FP sanitario C1/C2 —TCAE— y gestión y servicios)',
      scope: '¡El que aplica a tu plaza TCAE (Subgrupo C2)!',
      memoryHook: 'Misma fecha que el 81 (24/07/2020 · DOGV 31/07/2020): 82 = Desarrollo Profesional TCAE (5-5-6-6 años).',
    },
  ],

  13: [
    {
      code: 'Ley 31/1995 (LPRL)',
      date: '8 de noviembre de 1995',
      published: 'BOE 10/11/1995 (vigor 11/02/1996)',
      fullTitle: 'Ley 31/1995, de Prevención de Riesgos Laborales',
      scope: 'Alcance CO/30/24: Capítulos I, II y III',
      memoryHook: '8 de noviembre de 1995 (31/1995): entra en vigor 3 meses después (11/02/1996).',
    },
  ],

  14: [
    {
      code: 'Decreto 99/2024',
      date: '2 de agosto de 2024',
      published: 'DOGV 12/08/2024',
      fullTitle: 'Decreto 99/2024, del Consell, de regulación de los programas de vacunaciones e inmunizaciones de la CV y su SIV',
      memoryHook: 'Agosto de 2024 (2/08/2024): hace obligatorio el registro en tiempo real en el SIV.',
    },
    {
      code: 'Resolución Vacunación CV (Marzo 2026)',
      date: '13 de marzo de 2026',
      published: 'DOGV 24/03/2026',
      fullTitle: 'Resolución de 13 de marzo de 2026, actualización del Calendario de Vacunación Sistemática de la CV',
      memoryHook: 'Marzo 2026: MenACWY (4 y 12 m desde 01/04/2026), SRPV 2–4 a, gripe hasta 71 m y VRS adultos.',
    },
    {
      code: 'Resolución Vacunación CV (Octubre 2026)',
      date: '6 de octubre de 2026',
      published: 'DOGV 27/10/2026',
      fullTitle: 'Resolución de 6 de octubre de 2026, modificación del Calendario de Vacunación Sistemática de la CV',
      memoryHook: 'Octubre 2026: incorpora el recuerdo de MenB a los 12 años y amplía rescate VPH (varones 2001–2010 / mujeres ≤25 a).',
    },
  ],

  15: [
    {
      code: 'Ley 14/1986 (LGS)',
      date: '25 de abril de 1986',
      published: 'BOE 29/04/1986',
      fullTitle: 'Ley 14/1986, General de Sanidad',
      memoryHook: '25 de abril de 1986: crea el Sistema Nacional de Salud (SNS) y las Áreas de Salud.',
    },
    {
      code: 'RD 137/1984',
      date: '11 de enero de 1984',
      published: 'BOE 01/02/1984',
      fullTitle: 'Real Decreto 137/1984, sobre Estructuras Básicas de Salud',
      memoryHook: 'Enero de 1984 (11/01/1984): regula las Zonas Básicas de Salud y los Equipos de Atención Primaria.',
    },
    {
      code: 'RD 521/1987',
      date: '15 de abril de 1987',
      published: 'BOE 16/04/1987',
      fullTitle: 'Real Decreto 521/1987, Reglamento sobre Estructura, Organización y Funcionamiento de los Hospitales',
      memoryHook: 'Abril de 1987 (justo 1 año después de la LGS): organiza las 3 divisiones hospitalarias (Médica, Enfermería y Gestión).',
    },
    {
      code: 'RD 1277/2003',
      date: '10 de octubre de 2003',
      published: 'BOE 23/10/2003',
      fullTitle: 'Real Decreto 1277/2003, bases generales sobre autorización de centros, servicios y establecimientos sanitarios',
      memoryHook: '10 del 10 de 2003: clasifica y autoriza los tipos de centros y unidades asistenciales.',
    },
  ],

  16: [
    {
      code: 'Decreto 240/1994',
      date: '22 de noviembre de 1994',
      published: 'DOGV 05/12/1994',
      fullTitle: 'Decreto 240/1994, del Gobierno Valenciano, Reglamento Regulador de la Gestión de los Residuos Sanitarios',
      memoryHook: 'Noviembre de 1994 (22/11/1994): fija en la CV los 4 Grupos de residuos sanitarios (I, II, III y IV).',
    },
    {
      code: 'RD 664/1997',
      date: '12 de mayo de 1997',
      published: 'BOE 24/05/1997',
      fullTitle: 'Real Decreto 664/1997, protección de los trabajadores frente a la exposición a agentes biológicos',
      memoryHook: 'Mayo de 1997: clasifica los agentes biológicos en Grupos de riesgo 1, 2, 3 y 4.',
    },
    {
      code: 'RD 487/1997',
      date: '14 de abril de 1997',
      published: 'BOE 23/04/1997',
      fullTitle: 'Real Decreto 487/1997, disposiciones mínimas de seguridad relativas a la manipulación manual de cargas',
      memoryHook: 'Abril de 1997 (un mes antes que el de biológicos): clave en ergonomía y movilización sanitaria.',
    },
    {
      code: 'RD 1029/2022',
      date: '20 de diciembre de 2022',
      published: 'BOE 21/12/2022',
      fullTitle: 'Real Decreto 1029/2022, Reglamento sobre protección de la salud contra riesgos de radiaciones ionizantes',
      memoryHook: '20 de diciembre de 2022 (sustituye RD 783/2001): regula los tréboles y colores de zonas radiológicas.',
    },
  ],

  17: [
    {
      code: 'Ley 41/2002',
      date: '14 de noviembre de 2002',
      published: 'BOE 15/11/2002',
      fullTitle: 'Ley 41/2002, básica reguladora de la autonomía del paciente y documentación clínica',
      memoryHook: '14/11/2002: fija conservación mínima de la historia clínica de 5 años desde el alta.',
    },
    {
      code: 'RD 183/2004',
      date: '30 de enero de 2004',
      published: 'BOE 12/02/2004 (mod. RD 922/2024)',
      fullTitle: 'Real Decreto 183/2004, por el que se regula la Tarjeta Sanitaria Individual (TSI)',
      memoryHook: '30 de enero de 2004: crea el Código de Identificación Personal del SNS (CIP-SNS).',
    },
    {
      code: 'RD 1718/2010',
      date: '17 de diciembre de 2010',
      published: 'BOE 20/01/2011',
      fullTitle: 'Real Decreto 1718/2010, sobre receta médica y órdenes de dispensación',
      memoryHook: '17 de diciembre de 2010 (1718 → día 17): regula la validez de 10 días naturales de la receta.',
    },
    {
      code: 'Ley 10/2014',
      date: '29 de diciembre de 2014',
      published: 'DOGV 31/12/2014',
      fullTitle: 'Ley 10/2014, de Salud de la Comunitat Valenciana (documentación clínica y derechos CV)',
      memoryHook: '29/12/2014 (DOGV 31/12/2014): regula la historia clínica única y el sistema SIP en la CV.',
    },
  ],

  28: [
    {
      code: 'Ley 41/2002',
      date: '14 de noviembre de 2002',
      published: 'BOE 15/11/2002',
      fullTitle: 'Ley 41/2002, de autonomía del paciente (art. 8: Consentimiento Informado)',
      memoryHook: '14/11/2002: consentimiento por ESCRITO obligatorio antes de cirugía o procedimiento invasivo.',
    },
  ],

  33: [
    {
      code: 'Ley 39/2006',
      date: '14 de diciembre de 2006',
      published: 'BOE 15/12/2006',
      fullTitle: 'Ley 39/2006, de Promoción de la Autonomía Personal y Atención a la Dependencia',
      memoryHook: '14/12/2006: define los Grados I (moderada), II (severa) y III (gran dependencia) en mayores.',
    },
    {
      code: 'LO 3/2021 (LORE)',
      date: '24 de marzo de 2021',
      published: 'BOE 25/03/2021 (vigor 25/06/2021)',
      fullTitle: 'Ley Orgánica 3/2021, de regulación de la eutanasia',
      memoryHook: '24 de marzo de 2021 (vigor a los 3 meses: 25/06/2021): regula la prestación de ayuda para morir.',
    },
  ],
};
