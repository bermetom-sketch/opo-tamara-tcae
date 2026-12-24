import { TopicDefinition } from '../types';
import { TOPIC_LAWS } from './topicLaws';

const RAW_TOPICS: TopicDefinition[] = [
  // ================= BLOQUE I: TEMARIO GENERAL (Temas 1-7 -> 3 preguntas, 6%) =================
  {
    id: 1,
    officialCode: 'T1',
    block: 'general',
    title: 'Constitución Española 1978 y Estatuto de Autonomía CV',
    shortTitle: 'CE 1978 y Estatuto CV',
    officialDescription:
      'La Constitución Española de 1978: estructura y contenido. Derechos y deberes fundamentales, su garantía y suspensión. Tribunal Constitucional. Defensor del Pueblo. Reforma. Estatuto de Autonomía de la Comunitat Valenciana: La Generalitat, competencias, relaciones e instituciones.',
    priority: 'media',
    keyPoints: [
      'CE 1978: 169 artículos, 1 Título Preliminar + 10 Títulos, 4 DA, 9 DT, 1 DD y 1 DF. Aprobada 31/10/78, referéndum 06/12/78, sancionada 27/12/78, publicada y vigor 29/12/78.',
      'Valores superiores (art. 1.1): libertad, justicia, igualdad y pluralismo político.',
      'Garantías (art. 53): Sección 1ª Cap. II (arts. 15–29 + 14 y 30.2) -> preferencia, sumariedad y recurso de amparo ante el TC (12 miembros, mandato 9 años, renovación por tercios cada 3 años).',
      'Suspensión derechos (art. 55): estados de excepción y sitio (NO alarma). Detención preventiva máx. 72 h (art. 17).',
      'Reforma constitucional: ordinaria (art. 167, 3/5) y agravada (art. 168: Título Preliminar, Cap. II Sec. 1ª, Título II -> 2/3, disolución Cortes, 2/3 y referéndum obligatorio).',
      'Estatuto CV (LO 5/1982): Generalitat = Les Corts, El President y El Consell. Otras instituciones: Síndic de Greuges, Sindicatura de Comptes, Consell Valencià de Cultura, AVL, Consell Jurídic Consultiu, Comité Econòmic i Social.',
    ],
    examTraps: [
      'En estado de ALARMA nunca se suspenden derechos fundamentales, solo se limitan.',
      'Publicación y entrada en vigor de la CE = mismo día (29/12/1978), NO el 6 de diciembre.',
    ],
  },
  {
    id: 2,
    officialCode: 'T2',
    block: 'general',
    title: 'Ley 5/1983 de Gobierno Valenciano: El Consell',
    shortTitle: 'Ley Gobierno Valenciano',
    officialDescription:
      'La Ley 5/1983, de 30 de diciembre, de Gobierno Valenciano: El Consell, relaciones del Consell y Les Corts, Administración pública de la Generalitat Valenciana y responsabilidad de sus miembros.',
    priority: 'media',
    keyPoints: [
      'El Consell está integrado por el President de la Generalitat, el Vicepresidente/s (en su caso) y los Consellers.',
      'El President dirige y coordina la acción del Consell, nombra y separa libremente a Vicepresidentes y Consellers y puede disolver Les Corts.',
      'Cuestión de confianza: planteada por el President previa deliberación del Consell; basta mayoría simple.',
      'Moción de censura (constructiva): propuesta al menos por 1/5 de diputados con candidato alternativo; requiere mayoría absoluta.',
      'Jerarquía reglamentaria: Decretos del Consell > Decretos del President > Órdenes de las Consellerias.',
      'Responsabilidad penal de miembros del Consell: exigible ante el TSJCV (o Sala Penal del TS fuera de la CV).',
    ],
    examTraps: [
      'Cuestión de confianza = mayoría SIMPLE; Moción de censura = mayoría ABSOLUTA y propuesta por 1/5 de diputados.',
    ],
  },
  {
    id: 3,
    officialCode: 'T3',
    block: 'general',
    title: 'II Plan de Igualdad CHGUV, Violencia Género, Transparencia y Dependencia',
    shortTitle: 'Igualdad, Transparencia y Dependencia',
    officialDescription:
      'II Plan de igualdad del CHGUV (BOP 29/09/2023). LO 1/2004 Violencia de Género (T. Preliminar y T. I). Políticas públicas y evaluación (AEVAL Cap. II). Ley 1/2022 Transparencia y Buen Gobierno CV. Ley 39/2006 Dependencia.',
    priority: 'alta',
    updateAlert:
      '¡ACTUALIZADO CO/30/24! En CEISAL 2021 aparecía el Plan de Conselleria y la antigua Ley 2/2015. En tu examen rigen el II Plan de Igualdad del CHGUV (BOP 29/09/2023) y la Ley 1/2022 de Transparencia CV.',
    keyPoints: [
      'II Plan de Igualdad del CHGUV: Comisión constituida 22/03/2022, aprobado 05/05/2023, publicado BOP Valencia nº 190 (29/09/2023). Base legal: art. 46 LO 3/2007 y DA 7ª EBEP.',
      'LO 1/2004 Violencia de Género: violencia sobre mujeres por cónyuges o relaciones afectivas análogas, aun sin convivencia. Incluye derechos laborales, de Seguridad Social y tutela institucional.',
      'Ley 1/2022 de Transparencia y Buen Gobierno CV (sustituye a Ley 2/2015): publicidad activa y derecho de acceso a información pública (plazo resolución 1 mes, ampliable 1 mes).',
      'Evaluación de políticas públicas (Guía AEVAL Cap. II): ciclo (agenda, formulación, adopción, implantación, evaluación) e indicadores de eficacia, eficiencia, economía y calidad.',
      'Ley 39/2006 Dependencia: Grado I (moderada, 1 vez/día), Grado II (severa, 2–3 veces/día sin apoyo permanente) y Grado III (gran dependencia, apoyo indispensable y continuo).',
    ],
    examTraps: [
      'No confundas la derogada Ley 2/2015 con la vigente Ley 1/2022 de Transparencia y Buen Gobierno CV.',
      'El Plan de Igualdad de tu convocatoria es el II Plan de Igualdad del CHGUV (2023), no el general de Conselleria.',
    ],
  },
  {
    id: 4,
    officialCode: 'T4',
    block: 'general',
    title: 'Seguridad de la Información, Protección de Datos y Decreto 54/2025',
    shortTitle: 'Seguridad, LOPDGDD y D.54/2025',
    officialDescription:
      'Principios básicos de seguridad de la información. Protección de datos de carácter personal (LO 3/2018 Títulos II y III). Decreto 54/2025 de simplificación administrativa y transformación digital. Certificados y firma electrónica.',
    priority: 'alta',
    updateAlert:
      '¡ACTUALIZADO 2025! La bibliografía oficial añade el Decreto 54/2025 (DOGV 22/04/2025) de simplificación administrativa y transformación digital junto a la LO 3/2018 (Títulos II y III).',
    keyPoints: [
      'Triada CID de seguridad: Confidencialidad, Integridad y Disponibilidad (+ Autenticidad y Trazabilidad en el ENS).',
      'LO 3/2018 (LOPDGDD): deber de confidencialidad permanente (art. 5), datos de salud son categoría especial (art. 9 RGPD), consentimiento menores a partir de 14 años.',
      'Derechos ARSOPOL (Título III LOPDGDD): Acceso, Rectificación, Supresión (olvido), Oposición, Portabilidad y Limitación del tratamiento.',
      'Decreto 54/2025 (DOGV 22/04/2025): regula los puntos de acceso electrónico de la Generalitat — Portal corporativo, Sede PROP, Carpeta ciudadana, Tablón Electrónico Único de Anuncios y Registro electrónico.',
      'Firma electrónica: simple, avanzada y cualificada (la cualificada equivale a la firma manuscrita). Certificado digital (ACCV / FNMT / DNIe).',
    ],
    examTraps: [
      'En España (LO 3/2018 art. 7), la edad mínima para consentir el tratamiento de datos personales es 14 años (no 16).',
      'El deber de confidencialidad del personal sanitario NO acaba al cesar el contrato.',
    ],
  },
  {
    id: 5,
    officialCode: 'T5',
    block: 'general',
    title: 'Puesto de Trabajo: Ordenador, Sistema Operativo y Dispositivos Móviles',
    shortTitle: 'Informática y Puesto Trabajo',
    officialDescription:
      'Puesto de trabajo: conceptos básicos del ordenador, hardware y software, sistema operativo (Windows 11), periféricos y dispositivos móviles.',
    priority: 'media',
    keyPoints: [
      'Arquitectura básica: CPU (UAL + UC + registros), memoria principal (RAM volátil, ROM no volátil, Caché rápida) y buses.',
      'Periféricos: entrada (teclado, ratón, escáner, micrófono), salida (monitor, impresora, altavoces) y entrada/salida (pantalla táctil, impresora multifunción, memoria USB).',
      'Unidades de medida: 1 byte = 8 bits; KB, MB, GB, TB. Sistema operativo gestiona CPU, memoria, archivos y dispositivos.',
      'Windows 11: Explorador de archivos, accesos rápidos (Ctrl+C/V/X/Z, Win+D escritorio, Win+L bloquear sesión — vital en hospital por LOPD!).',
      'Dispositivos móviles: Android / iOS, sincronización en nube, seguridad mediante PIN/biometría y cifrado.',
    ],
    examTraps: [
      'RAM es volátil (se borra al apagar); ROM/SSD son no volátiles. Pantalla táctil es periférico mixto (E/S).',
    ],
  },
  {
    id: 6,
    officialCode: 'T6',
    block: 'general',
    title: 'Herramientas Ofimáticas: Word, Excel, Internet y Colaboración',
    shortTitle: 'Ofimática, Excel y M365',
    officialDescription:
      'Herramientas ofimáticas del puesto de trabajo: tratamientos de texto (Word), hojas de cálculo (Excel), PowerPoint, Outlook, OneDrive, Teams, Edge e Internet.',
    priority: 'media',
    keyPoints: [
      'Word: atajos en español — Ctrl+N (negrita), Ctrl+K (cursiva), Ctrl+S (subrayado), Ctrl+G (guardar), Ctrl+P (imprimir). 3 clics seleccionan un párrafo.',
      'Word: sangrías (izquierda, derecha, primera línea, francesa); tabulaciones (izquierda, derecha, centrada, decimal y barra); plantillas (.dotx / .dot).',
      'Excel: referencias relativas (A1), absolutas ($A$1) y mixtas ($A1 o A$1). Fórmulas empiezan siempre por =.',
      'Funciones Excel clave: =SUMA(A1:A10), =PROMEDIO(), =CONTAR() (solo números), =CONTARA() (celdas no vacías), =SI(condición;verdadero;falso).',
      'Errores Excel: #¡DIV/0! (división por cero), #¿NOMBRE? (función mal escrita), #¡REF! (celda borrada), #¡VALOR! (tipo dato erróneo), #### (columna estrecha).',
      'Internet y M365: HTTPS = tráfico cifrado seguro; URL, DNS, protocolos HTTP/HTTPS/FTP/SMTP; Microsoft Teams, OneDrive, Outlook y Edge.',
    ],
    examTraps: [
      '¡Atajo trampa en español! Guardar = Ctrl+G (Ctrl+S es Subrayado en Word en español).',
      'CONTAR() solo cuenta celdas numéricas; CONTARA() cuenta todas las celdas no vacías.',
    ],
  },
  {
    id: 7,
    officialCode: 'T7',
    block: 'general',
    title: 'El Consorcio Hospital General Universitario de València (CHGUV)',
    shortTitle: 'CHGUV: Estatutos y Convenio',
    officialDescription:
      'Breve historia del CHGUV (Misión, Visión y Valores). Estatutos refundidos (DOGV 09/07/2024). Reglamento de organización, estructura y funcionamiento (DOGV 31/01/2024). Integración Dept. 9. V Convenio Colectivo CHGUV (BOP 16/07/2020).',
    priority: 'esencial',
    updateAlert:
      '¡TEMA 100 % EXCLUSIVO DEL CHGUV! No está en los vídeos ni manuales de CEISAL. Todo el material y las preguntas de este tema están extraídos directamente de tus PDFs oficiales del CHGUV.',
    keyPoints: [
      'Historia clave: 24/02/1409 (Padre Jofré, «Hospital de Ignocents, Folls e Orats», rey Martín el Humano privilegios 1409 y 1410); Laudo 17/04/1512 (hospital general único); 1849 (Diputación = Hospital Provincial); 01/01/2002 (nace el Consorcio CHGUV); 26/12/2006 (encomienda de gestión Dept. 9).',
      'Estatutos Refundidos (DOGV 09/07/2024): entidad de derecho público, medio propio instrumental de la Generalitat; tiene competencia para tramitar y resolver responsabilidad patrimonial (art. 9.2).',
      'Consejo de Gobierno: aprueba estructura directiva y ROEF (art. 13.1.c); convocatoria electrónica con 5 días de antelación (art. 17.1), presencial o a distancia.',
      'Dirección Gerencia (art. 22): gestión ordinaria de RRHH, contratación personal laboral temporal, compatibilidad, jubilación, incapacidad y excedencias.',
      'ROEF (DOGV 31/01/2024, art. 3): órganos de dirección = Dirección Gerencia, Comisión de Dirección y titulares de las direcciones. Incompatibilidad con excepción de actividad asistencial voluntaria y no retribuida en el mismo centro.',
      'V Convenio Colectivo (BOP 16/07/2020): personal laboral del CHGUV (art. 2 excluye docencia vinculada, becarios, voluntariado). Plantilla orgánica pública (art. 11). Promoción interna requiere mínimo 1 año efectivo (art. 12.2). Vacaciones: 22 días hábiles turno fijo M/T L–V; 1 mes natural o 30 días naturales en turnos rodados; +1 día adicional a los 15 años y +1 cada quinquenio hasta máx. 4 días (art. 23).',
    ],
    examTraps: [
      'En el V Convenio CHGUV, la promoción interna exige 1 AÑO de servicios efectivos (no 2 años como en el EBEP).',
      'Inicio del Consorcio CHGUV = 01/01/2002; Encomienda de gestión Dept. 9 = 26/12/2006.',
    ],
  },

  // ================= BLOQUE II: NORMATIVA SANITARIA COMÚN (Temas 8-13 -> 4 preguntas, 8%) =================
  {
    id: 8,
    officialCode: 'T8',
    block: 'normativa',
    title: 'Cartera de Servicios Comunes del SNS (RD 1030/2006)',
    shortTitle: 'Cartera Servicios SNS',
    officialDescription:
      'Real Decreto 1030/2006, de 15 de septiembre, por el que se establece la cartera de servicios comunes del Sistema Nacional de Salud y el procedimiento para su actualización (arts. 1 a 3).',
    priority: 'alta',
    keyPoints: [
      'Cartera de servicios comunes: conjunto de técnicas, tecnologías o procedimientos mediante los que se hacen efectivas las prestaciones sanitarias del SNS.',
      'Prestaciones incluidas (Anexos I–VIII): Salud Pública, Atención Primaria, Atención Especializada, Atención de Urgencia, Prestación Farmacéutica, Ortoprotésica, Productos Dietéticos y Transporte Sanitario.',
      'Las CCAA pueden aprobar carteras complementarias con recursos propios.',
      'Actualización (art. 7): mediante Orden del Ministerio de Sanidad, previo acuerdo del Consejo Interterritorial del SNS (CISNS) y evaluación de seguridad, eficacia, eficiencia y utilidad terapéutica.',
      'Exclusiones: técnicas con finalidad meramente estética, balnearios/descanso o sin suficiente evidencia científica de seguridad y eficacia.',
    ],
    examTraps: [
      'En tu bibliografía oficial el RD 1030/2006 está acotado especialmente a los artículos 1 al 3 y el procedimiento de actualización.',
    ],
  },
  {
    id: 9,
    officialCode: 'T9',
    block: 'normativa',
    title: 'Ley 10/2014 de Salud de la CV y Decreto 74/2007',
    shortTitle: 'Ley Salud CV y D.74/2007',
    officialDescription:
      'Ley 10/2014, de 29 de diciembre, de Salud de la Comunitat Valenciana (Títulos I, II, III y V). Decreto 74/2007 Reglamento sobre estructura, organización y funcionamiento de la atención sanitaria en la CV (Capítulo I).',
    priority: 'alta',
    keyPoints: [
      'Ley 10/2014 (Títulos I, II, III y V): principios rectores (universalidad, equidad, calidad, humanización), ordenación sanitaria territorial en Departamentos de Salud y Zonas Básicas de Salud.',
      'Derechos del paciente (Título V): información clínica (verbal por regla general), consentimiento informado (escrito en intervenciones quirúrgicas y procedimientos invasores), voluntades anticipadas, segunda opinión médica, libre elección, intimidad y confidencialidad.',
      'Historia Clínica: documento único por paciente en el departamento; conservación mínima legal de documentación clínica (5 años desde alta en normativa estatal básica, y criterios CV).',
      'Decreto 74/2007 (Cap. I): estructura los Departamentos de Salud integrando Atención Primaria y Especializada bajo una única gerencia departamental para garantizar la continuidad asistencial.',
    ],
    examTraps: [
      'El consentimiento informado es VERBAL por regla general; será ESCRITO en cirugía, pruebas diagnósticas/terapéuticas invasoras y procedimientos con riesgos relevantes.',
    ],
  },
  {
    id: 10,
    officialCode: 'T10',
    block: 'normativa',
    title: 'Estatuto Básico del Empleado Público (RDL 5/2015 EBEP)',
    shortTitle: 'EBEP (RDL 5/2015)',
    officialDescription:
      'Real Decreto Legislativo 5/2015, de 30 de octubre, texto refundido de la Ley del Estatuto Básico del Empleado Público (Títulos I y II). Clases de personal, derechos, deberes y código de conducta.',
    priority: 'alta',
    keyPoints: [
      'Ámbito laboral (art. 7): el personal laboral (como TCAE del CHGUV) se rige por legislación laboral, convenio y preceptos del TREBEP; pero permisos de nacimiento, adopción, lactancia, violencia de género y parental se rigen directamente por el TREBEP.',
      '4 clases de empleados públicos (art. 8.2): funcionarios de carrera, funcionarios interinos, personal laboral (fijo, indefinido o temporal) y personal eventual.',
      'Funcionarios interinos (art. 10, Ley 20/2021): plazas vacantes (máx. 3 años), sustitución transitoria, programas temporales (máx. 3 años + 12 meses) y exceso/acumulación de tareas (máx. 9 meses en un periodo de 18 meses).',
      'Personal eventual (art. 12): carácter no permanente, confianza/asesoramiento especial, nombramiento y cese libres, nunca constituye mérito. Personal directivo profesional (art. 13): evaluado por resultados y sus condiciones NO son objeto de negociación colectiva.',
      'Personal estatutario SNS (art. 2.3): se rige por su legislación específica (Estatuto Marco) y por el TREBEP salvo excepciones tasadas (Cap. II T. III salvo art. 20, y arts. 22.3, 24 y 84).',
    ],
    examTraps: [
      'Bibliografía oficial CO/30/24: el examen acota el Tema 10 a los Títulos I y II del TREBEP (arts. 1 a 13). ¡Memoriza el art. 7 (laborales) y los plazos de interinos del art. 10!',
    ],
  },
  {
    id: 11,
    officialCode: 'T11',
    block: 'normativa',
    title: 'Reglamento Orgánico y Funcional de la Conselleria de Sanidad (Decreto 22/2025)',
    shortTitle: 'ROF Sanidad (D.22/2025)',
    officialDescription:
      'Decreto 22/2025, de 11 de febrero, del Consell, por el que se aprueba el Reglamento orgánico y funcional de la Conselleria de Sanidad (DOGV 13/02/2025).',
    priority: 'esencial',
    updateAlert:
      '¡ACTUALIZACIÓN CRÍTICA 2025! El vídeo y test de CEISAL (y el examen CHGUV 2024) eran del derogado Decreto 185/2020. En CO/30/24 rige SOLO el Decreto 22/2025 (ya integrado en nuestras preguntas y fichas).',
    keyPoints: [
      'Decreto 22/2025 (DOGV 13/02/2025): aprueba el vigente ROF de la Conselleria de Sanidad (2 Secretarías Autonómicas + 1 Subsecretaría + 9 Direcciones Generales en total).',
      'Titular de la Conselleria (art. 4): asistido por el Gabinete (art. 5) y el Consejo de Dirección (art. 6, órgano colegiado). Sustituciones (art. 7): una DG vacante/ausente la sustituye la Secretaría Autonómica o Subsecretaría de la que depende.',
      '1) Secretaría Autonómica de Sanidad (art. 8) — 5 DGs: Atención Primaria (art. 9), Atención Hospitalaria (art. 10 — asume conciertos y concesiones en 2025), Salud Pública (art. 11), Salud Mental y Adicciones (art. 12) y Farmacia (art. 13).',
      '2) Secretaría Autonómica de Planificación, Información y Transformación Digital (art. 14 — coordina protección de datos) — 2 DGs: Información Sanitaria, Calidad y Evaluación (art. 15) e Investigación e Innovación (art. 16).',
      '3) Subsecretaría (art. 17 — inspección sanitaria, responsabilidad patrimonial y potestad disciplinaria salvo separación) — 2 DGs: Personal (art. 18 — incluye PRL) y Gestión Económica, Contratación e Infraestructuras (art. 19).',
      'Disposición Adicional 2.ª: 7 entes del sector público instrumental adscritos a Sanidad — 5 Fundaciones (La Fe, INCLIVA, FISABIO, ISABIAL, FOM) + 2 Consorcios (¡CHGUV y Consorcio Provincial Castellón!).',
    ],
    examTraps: [
      '¡Memoriza la fórmula 5 + 2 + 2 = 9 Direcciones Generales! Atención Hospitalaria asume en 2025 el seguimiento de conciertos y concesiones.',
      'Personal (con PRL) y Gestión Económica dependen de la SUBSECRETARÍA, y el CHGUV figura expresamente en la D.A. 2.ª.',
    ],
  },
  {
    id: 12,
    officialCode: 'T12',
    block: 'normativa',
    title: 'Carrera Profesional (D.81/2020) y Desarrollo Profesional (D.82/2020)',
    shortTitle: 'Carrera y Desarrollo Prof.',
    officialDescription:
      'Decreto 81/2020, de 24 de julio (Carrera Profesional personal sanitario con titulación universitaria A1/A2) y Decreto 82/2020, de 24 de julio (Desarrollo Profesional personal sanitario de FP C1/C2 —incluido TCAE— y gestión y servicios).',
    priority: 'alta',
    updateAlert:
      '¡CORRECCIÓN OFICIAL DOGV! Como TCAE (Subgrupo C2, FP sanitario), te aplica el Decreto 82/2020 (Desarrollo Profesional), NO el 81/2020 (solo titulaciones sanitarias universitarias A1/A2). Además, la permanencia es 5-5-6-6 años (no 5 en todos).',
    keyPoints: [
      'Decreto 81/2020 (DOGV 31/07/2020): Carrera Profesional SOLO para profesiones sanitarias universitarias (grupos A1 y A2, arts. 6 y 7 LOPS). Grados: G1 Adjunto/a, G2 Experto/a, G3 Referente, G4 Consultor/a.',
      'Decreto 82/2020 (DOGV 31/07/2020): Desarrollo Profesional para personal sanitario de FP sin titulación universitaria (C1 y C2 —¡incluido TCAE!—) y personal de gestión y servicios. Grados: G0 a G4 (sin denominaciones especiales).',
      'Permanencia y créditos mínimos (arts. 14 y 16 de ambos decretos): G0→G1 = 5 años (50 cr.) · G1→G2 = 5 años (55 cr.) · G2→G3 = 6 años (60 cr.) · G3→G4 = 6 años (65 cr.). Total: 22 años.',
      'Áreas de evaluación para TCAE (Subgrupo C2, art. 8 D.82/2020): 3 áreas (Actividad profesional, Compromiso con la organización y Adquisición de conocimientos y docencia), frente a 4 áreas en A1/A2.',
      'Claves procedimentales: personal temporal con >5 años puede solicitar reconocimiento económico (art. 5.2); solicitud en 3 meses da retroactividad; resolución en 3 meses con silencio desestimatorio (D.A. 5.ª); período exento de evaluación hasta 30/06/2014 (D.A. 1.ª).',
    ],
    examTraps: [
      '¡Trampa nº 1! TCAE (C2) pertenece al Decreto 82/2020 (Desarrollo Profesional), con 3 áreas de evaluación y sin títulos Adjunto/Experto.',
      '¡Trampa nº 2! Los saltos de permanencia son 5-5-6-6 años (22 años en total), NO 5 años en todos los grados.',
    ],
  },
  {
    id: 13,
    officialCode: 'T13',
    block: 'normativa',
    title: 'Ley 31/1995 de Prevención de Riesgos Laborales',
    shortTitle: 'Ley 31/1995 PRL',
    officialDescription:
      'Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (Capítulos I, II y III): objeto, definiciones, principios de la acción preventiva, derechos y obligaciones.',
    priority: 'alta',
    keyPoints: [
      'Definiciones (art. 4): prevención, riesgo laboral, daños derivados del trabajo, riesgo laboral grave e inminente (el trabajador puede interrumpir su actividad).',
      'Principios de acción preventiva (art. 15): 1º evitar riesgos, 2º evaluar los que no se puedan evitar, 3º combatir en origen, 4º adaptar el trabajo a la persona, 5º anteponer protección colectiva a la individual (EPI = última barrera).',
      'Obligaciones empresario (arts. 14–28): evaluación de riesgos, plan de prevención, formación teórica y práctica (gratuita y dentro de jornada), vigilancia de la salud (voluntaria salvo excepciones), protección maternidad y menores.',
      'Obligaciones trabajador (art. 29): usar adecuadamente máquinas y EPIs, no poner fuera de funcionamiento dispositivos de seguridad, informar de situaciones de riesgo.',
      'Comité de Seguridad y Salud: órgano paritario en centros con 50 o más trabajadores.',
    ],
    examTraps: [
      'La protección COLECTIVA siempre tiene prioridad sobre la protección INDIVIDUAL (EPIs).',
      'La vigilancia de la salud es voluntaria como regla general, salvo excepciones (imprescindible para evaluar efectos, peligro para sí/terceros o disposición legal).',
    ],
  },

  // ================= BLOQUE III: TEMARIO ESPECÍFICO (Temas 14-33 = E1-E20 -> 43 preguntas, ¡86%!) =================
  {
    id: 14,
    officialCode: 'E1 · T14',
    block: 'especifico',
    title: 'Calendario Vacunal CV, Salud-Enfermedad y Proceso de Atención de Enfermería (PAE)',
    shortTitle: 'Vacunas, Salud y PAE',
    officialDescription:
      'Calendario vacunal de la Conselleria de Sanidad. Concepto de salud y enfermedad. Historia natural de la enfermedad. Determinantes e indicadores de salud. Etapas del Proceso de Atención de Enfermería (PAE).',
    priority: 'esencial',
    updateAlert:
      '¡ACTUALIZADO 2026 (DOGV 13/03/2026 y 06/10/2026)! Calendario Vacunal CV 2026: MenACWY sustituye a MenC a los 4 y 12 m, NUEVO recuerdo MenB a los 12 años, SRPV a los 2–4 años, gripe infantil hasta 71 m (intranasal ≥24 m), VPH rescate (varones 2001–2010 y mujeres ≤25 a), VRS adultos y registro SIV obligatorio (D.99/2024).',
    keyPoints: [
      'Calendario Vacunal CV 2026 (DOGV 13/03/2026 y 06/10/2026): MenACWY a los 4 m, 12 m y 12 a (captación hasta 18 a); MenB a los 2, 4, 12 m + NUEVO recuerdo a los 12 años; 1.ª SRP (12 m), 1.ª Varicela (15 m) y 2.ª SRPV tetravírica (2–4 años); rotavirus oral en lactantes.',
      'Gripe, VPH, VRS y SIV (CV 2026): gripe infantil ampliada a 6–71 meses (24–71 m preferentemente intranasal atenuada); VPH 1 dosis universal a los 12 a + captación varones 2001–2010 y rescate mujeres ≤25 a; VRS en lactantes (mAb), ≥60 a en residencias y ≥18 a de muy alto riesgo; registro SIV obligatorio en tiempo real (Decreto 99/2024).',
      'Definición OMS (1946): estado de completo bienestar físico, mental y social, y no solamente la ausencia de afecciones o enfermedades. Milton Terris añade el continuo salud-enfermedad.',
      'Determinantes de salud de Marc Lalonde (1974): Estilos de vida (43 %, mayor impacto), Biología humana (27 %), Medio ambiente (19 %) y Sistema de asistencia sanitaria (11 %, mayor gasto económico).',
      'Historia natural de la enfermedad (Leavell y Clark): periodo prepatogénico (prevención primaria: vacunas, educación) -> periodo patogénico subclínico/clínico (prevención secundaria: cribado/diagnóstico precoz) -> resultados (prevención terciaria: rehabilitación).',
      'Cadena de frío vacunal: +2 °C a +8 °C (sin congelar). PAE (5 etapas en orden estricto): 1) Valoración, 2) Diagnóstico (NANDA), 3) Planificación (NOC), 4) Ejecución (NIC — donde colabora activamente el TCAE), 5) Evaluación.',
    ],
    examTraps: [
      'Calendario CV 2026: MenC ya NO se pone a los 4 y 12 m (ahora es MenACWY) y MenB añade recuerdo a los 12 años (Resolución oct 2026).',
      'Lalonde: el determinante que MÁS influye en la salud es el estilo de vida (43 %), aunque el que MÁS dinero recibe es el sistema sanitario.',
      'Orden del PAE: Valoración → Diagnóstico → Planificación → Ejecución → Evaluación (¡nunca confundir orden!).',
    ],
  },
  {
    id: 15,
    officialCode: 'E2 · T15',
    block: 'especifico',
    title: 'Niveles de Asistencia Sanitaria: Atención Primaria, Especializada y Hospitales',
    shortTitle: 'Niveles Asistenciales y Hospitales',
    officialDescription:
      'Niveles de asistencia sanitaria. Atención primaria y atención especializada: concepto y características. Hospitales: concepto, función y clasificación.',
    priority: 'esencial',
    keyPoints: [
      'Atención Primaria (AP): primer nivel de acceso, puerta de entrada al sistema; accesible, integral, integrada, continuada, permanente, activa, comunitaria y programada. Marco territorial = Zona Básica de Salud (ZBS); estructura física = Centro de Salud.',
      'Atención Especializada (AE): segundo nivel, mayor complejidad técnica; acceso por derivación desde AP o urgencias. Incluye consultas externas, hospitalización, hospital de día y hospitalización a domicilio (UHD).',
      'Funciones del hospital (OMS): 1) Asistencial (primordial), 2) Docente, 3) Investigadora y 4) Promoción/Prevención.',
      'Clasificación de hospitales: por dependencia (públicos/privados), por estancia (agudos <30 días / media-larga estancia >30 días), por finalidad (generales/especiales) y por nivel asistencial (comarcal, general/área, referencia/terciario).',
      'Organigrama hospitalario clásico (RD 521/1987): Gerencia -> 3 divisiones: Médica, Enfermería (donde se encuadran los TCAE) y Gestión/Servicios Generales.',
    ],
    examTraps: [
      'La función primordial del hospital es la ASISTENCIAL. El TCAE depende orgánicamente de la División/Dirección de Enfermería.',
    ],
  },
  {
    id: 16,
    officialCode: 'E3 · T16',
    block: 'especifico',
    title: 'Residuos Sanitarios y Seguridad y Salud en Personal Sanitario',
    shortTitle: 'Residuos Sanitarios y Riesgos',
    officialDescription:
      'Residuos sanitarios: definición y clasificación (Decreto 240/1994 CV). Riesgo y prevención en el manejo de residuos. Seguridad y salud en el trabajo del personal sanitario.',
    priority: 'esencial',
    keyPoints: [
      'Clasificación en la Comunitat Valenciana (Decreto 240/1994): Grupo I (asimilables a urbanos: papel, cartón, cafetería -> bolsa negra); Grupo II (sanitarios no específicos: gasas, vendajes no infecciosos -> bolsa verde/galga 200); Grupo III (sanitarios específicos/biorriesgo: infecciosos, sangre líquida >100 ml, punzantes/cortantes -> contenedor rígido amarillo/rojo o bolsa roja); Grupo IV (tipificados en normativa singular: citostáticos en contenedor azul, radiactivos ENRESA, químicos, cadáveres).',
      'Punzantes y cortantes (agujas, bisturís): SIEMPRE a contenedor rígido impermeable amarillo con pictograma de biorriesgo; NUNCA reencapuchar agujas; cerrar al llenar 2/3 (máx. 3/4).',
      'Citostáticos (Grupo IV): contenedor rígido azul con cierre hermético y eliminación por incineración (1.000 °C).',
      'Almacenamiento final de residuos Grupo III: máx. 72 horas a temperatura ambiente (ampliable hasta 1 semana si refrigerado a 4 °C).',
      'Riesgos laborales del TCAE: biológicos (pinchazos VHB, VHC, VIH — lavar con agua y jabón sin exprimir, notificar a Salud Laboral), ergonómicos (lumbalgias por movilización), químicos (desinfectantes, formaldehído) y psicosociales (burnout, turnicidad).',
    ],
    examTraps: [
      '¡Pregunta fija de examen! Citostáticos = Grupo IV (contenedor AZUL). Punzantes = Grupo III (contenedor rígido amarillo, nunca llenar más de 2/3 ni reencapuchar).',
    ],
  },
  {
    id: 17,
    officialCode: 'E4 · T17',
    block: 'especifico',
    title: 'Documentación Sanitaria, Historia Clínica (HCAP / HCH) y Tarjeta Sanitaria',
    shortTitle: 'Documentación e Historia Clínica',
    officialDescription:
      'Documentación no sanitaria y sanitaria. Documentación clínica y no clínica. Historia Clínica: características y funciones. Diferencias entre HCAP y HCH. Tarjeta sanitaria (SIP).',
    priority: 'esencial',
    keyPoints: [
      'Documentación NO clínica (intrahospitalaria, extrahospitalaria e intercentros): dietas, peticiones almacén, justificantes, tarjeta SIP, parte EDO, parte judicial de lesiones.',
      'Documentación CLÍNICA: conjunto de documentos de la Historia Clínica (hoja clínico-estadística, anamnesis, exploración, evolución, órdenes médicas, hoja de constantes/gráfica, informe de alta, consentimiento informado).',
      'Propiedad y custodia (Ley 41/2002): el centro sanitario la custodia (mínimo 5 años desde cada alta); el paciente tiene derecho de acceso a copia (salvo anotaciones subjetivas o datos de terceros).',
      'Diferencias HCAP vs HCH: HCAP (Atención Primaria) es longitudinal, centrada en paciente/familia y prevención (carácter continuo, episodios); HCH (Hospitalaria) es episódica, por ingreso/proceso agudo y multidisciplinar.',
      'Tarjeta Sanitaria Individual (TSI / SIP en la CV): código CIP único e intransferible; permite acceso a prestaciones y receta electrónica en todo el SNS.',
    ],
    examTraps: [
      'La hoja de dieta o petición de lencería es documentación sanitaria NO clínica; la gráfica de constantes SÍ es documentación clínica.',
      'El plazo mínimo legal estatal de conservación de la Historia Clínica (Ley 41/2002) es 5 años desde la fecha del alta de cada proceso.',
    ],
  },
  {
    id: 18,
    officialCode: 'E5 · T18',
    block: 'especifico',
    title: 'Almacén Sanitario, Inventarios y Clasificación de Materiales',
    shortTitle: 'Almacén Sanitario e Inventarios',
    officialDescription:
      'Almacén sanitario: concepto, función y tipos. Los inventarios (tradicional/anual, permanente y rotativo). Criterios de clasificación de materiales (Pareto/ABC) y valoración de existencias.',
    priority: 'esencial',
    keyPoints: [
      'Tipos de almacén: central (gran volumen, suministros externos), general (del hospital) y de planta/unidad (stock mínimo para el día a día).',
      'Stocks: stock activo/normal, stock de seguridad (colchón ante imprevistos: nunca debe romperse salvo urgencia extrema), punto de pedido (momento de lanzar orden de compra) y rotura de stock.',
      'Clasificación ABC (Pareto): Grupo A (pocos artículos ~10–20 %, gran valor económico ~70–80 % -> control estricto); Grupo B (intermedios); Grupo C (muchos artículos ~50–60 %, bajo valor ~5–10 % -> control sencillo).',
      'Inventarios: tradicional/anual (una vez al año, exige cerrar almacén), permanente (actualización continua tras cada entrada/salida) y rotativo (intermedio: revisa A más a menudo, luego B y C).',
      'Valoración de salidas: FIFO (First In, First Out — imprescindible en sanidad por caducidades), LIFO (último en entrar, primero en salir) y PMP (Precio Medio Ponderado).',
      'Conservación: fármacos fotosensibles (proteger de la luz), termolábiles (cadena de frío 2–8 °C, estrella de 5 puntas en envase), higroscópicos (humedad).',
    ],
    examTraps: [
      'En sanidad el método ideal de rotación física es FIFO/FEFO (primero que caduca, primero que sale).',
      'Expurgo: evaluación crítica para retirar productos obsoletos o caducados del almacén.',
    ],
  },
  {
    id: 19,
    officialCode: 'E6 · T19',
    block: 'especifico',
    title: 'Piel y Anejos, Higiene del Paciente Encamado y del Recién Nacido',
    shortTitle: 'Piel, Aseo y Baño Asistido',
    officialDescription:
      'Anatomía de la piel y anejos. Higiene y aseo del paciente. Técnica de baño asistido y aseo en cama. Higiene bucal, ocular, genital y del recién nacido/lactante.',
    priority: 'esencial',
    keyPoints: [
      'Capas de la piel (de fuera a dentro): 1) Epidermis (avascular, queratinocitos y melanocitos), 2) Dermis (vasos, nervios, glándulas sudoríparas/sebáceas y folículos), 3) Hipodermis (tejido adiposo).',
      'Aseo en cama: temperatura habitación 22–24 °C, agua 37–40 °C. Regla de oro: de lo más limpio a lo más sucio, y de arriba abajo (ojos -> cara -> cuello/hombros -> brazos/manos -> tórax/mamas -> abdomen -> piernas/pies -> espalda/glúteos -> región genital al final).',
      'Ojos: con gasa humedecida en suero fisiológico, SIEMPRE del ángulo interno (lagrimal) al externo, una gasa distinta por ojo.',
      'Higiene genital: SIEMPRE de delante hacia atrás (del pubis hacia el ano) para evitar infecciones urinarias por E. coli.',
      'Higiene bucal en paciente inconsciente: posición decúbito lateral o cabeza ladeada (nunca en supino puro por riesgo de broncoaspiración), gasa en pinza Kocher con antiséptico.',
      'Recién nacido: agua 36–37 °C (comprobar con codo/termómetro), baño corto, cuidado del cordón umbilical (mantener limpio y seco; cae entre los 7–15 días).',
    ],
    examTraps: [
      'Ojos: de interno a externo. Genitales: de delante hacia atrás (pubis → ano). Dos preguntas clásicas que caen SIEMPRE.',
      'La epidermis NO tiene vasos sanguíneos (es avascular).',
    ],
  },
  {
    id: 20,
    officialCode: 'E7 · T20',
    block: 'especifico',
    title: 'Mecánica Corporal, Posiciones Anatómicas, Movilización y Deambulación',
    shortTitle: 'Mecánica Corporal y Posiciones',
    officialDescription:
      'Principios de mecánica corporal. Posiciones corporales (Fowler, Sims, Trendelenburg, Morestin, Roser, genupectoral...). Técnicas de movilización, traslado cama-silla/camilla y dispositivos de ayuda.',
    priority: 'esencial',
    keyPoints: [
      'Mecánica corporal: espalda recta, flexionar rodillas/caderas (nunca doblar cintura), ampliar base de sustentación, carga pegada al cuerpo, usar peso propio y girar con los pies (sin torsión lumbar).',
      'Posiciones quirúrgicas/clínicas clave: Fowler (45°; semi-Fowler 30°; alta 90° -> respiratorio/alimentación), Sims o inglesa (semiprono izq. -> enemas, tacto rectal, inconscientes), Trendelenburg (cabeza más baja que pies -> shock, lipotimia, drenaje postural), Anti-Trendelenburg/Morestin (cabeza más alta -> RGE, cirugía tiroides/cráneo), Roser/Proetz (cabeza colgando -> intubación, lavado pelo), Litotomía/Ginecológica, Genupectoral/Mahometana (proctología).',
      'Traslado cama-camilla: con 3 personas si paciente no colabora (técnica cuchara/puente) o con transfer/grúa.',
      'Bastón/muleta única: se sujeta en la mano CONTRALATERAL (lado sano) avanzando a la vez que la pierna afectada.',
      'Escaleras con muletas: al SUBIR adelanta primero la pierna SANA («los buenos suben al cielo»); al BAJAR adelanta primero muletas y pierna AFECTADA («los malos bajan al infierno»).',
    ],
    examTraps: [
      'Truco infalible de escaleras: SUBE pierna SANA · BAJA pierna MALA. Bastón siempre en mano CONTRALATERAL a la pierna lesionada.',
      'Enemas = posición de SIMS IZQUIERDA (sigue el recorrido anatómico del colon descendente y sigma).',
    ],
  },
  {
    id: 21,
    officialCode: 'E8 · T21',
    block: 'especifico',
    title: 'Atención y Cuidados en las Úlceras por Presión (UPP)',
    shortTitle: 'Úlceras por Presión (UPP)',
    officialDescription:
      'Definición de UPP. Localizaciones más frecuentes según decúbito. Factores intrínsecos y extrínsecos. Escalas de valoración del riesgo (Norton, Braden). Estadios I–IV y prevención.',
    priority: 'esencial',
    updateAlert:
      '¡ACTUALIZADO GUÍA GNEAUPP / SNS 2024! Braden <24 h (ideal <8 h; reevaluar 24 h alto / 72 h moderado / 7 d bajo), inspección bajo dispositivos cada 12 h, cabecero y lateral máx. 30°, espuma de poliuretano en talón (13× menos LPP, máx. 72 h) y óxido de zinc ≥10 % con retirada oleosa.',
    keyPoints: [
      'Mecanismo: isquemia tisular por presión capilar mantenida (>20–32 mmHg) + cizallamiento, fricción y humedad (>95 % prevenibles).',
      'Localizaciones frecuentes: Supino (occipucio, omóplatos, codos, sacro, talones); Lateral (oreja, acromion, costillas, trocánter mayor, cóndilos rodilla, maléolos); Prono (mejillas, acromion, mamas/genitales, rodillas, dedos pies).',
      'Categorías UPP: Cat. I (eritema no blanqueante en piel íntegra); Cat. II (pérdida parcial epidermis/dermis: ampolla/flictena o abrasión); Cat. III (pérdida total grosor hasta subcutáneo sin músculo/hueso); Cat. IV (necrosis hasta músculo, hueso o tendón).',
      'Escalas NORTON (5–20, riesgo ≤14) y BRADEN (6–23, riesgo ≤16; valoración <24 h / ideal <8 h, reevaluar 24 h alto · 72 h moderado · 7 d bajo). ¡A MENOR puntuación, MAYOR riesgo!',
      'Guía GNEAUPP / SNS 2024: inspeccionar piel bajo dispositivos clínicos cada 12 h; cambios posturales cada 2 h (4 h con SEMP) y sillón cada 1 h (15 min autónomo); cabecero y lateral MÁXIMO 30°; descarga talones apoyando pantorrilla (rodilla 5–10°) y espuma de poliuretano (13× menos riesgo, máx. 72 h).',
      'Piel y nutrición (GNEAUPP 2024): AGHO sin frotar; óxido de zinc ≥10 % solo en piel íntegra y retirar con ACEITE (prohibido si sospecha infección); PBNI aptas en piel dañada; aporte 30–35 kcal/kg/d, 1,2–1,5 g proteínas/kg/d y 30 mL agua/kg/d.',
    ],
    examTraps: [
      'NUNCA masajear prominencias óseas enrojecidas ni usar flotadores en rosco. El óxido de zinc se retira con aceite (nunca frotando con agua).',
      'En Norton y Braden: MENOR puntuación = MAYOR riesgo. SEMP dinámica contraindicada inicialmente en lesión medular inestable.',
    ],
  },
  {
    id: 22,
    officialCode: 'E9 · T22',
    block: 'especifico',
    title: 'Constantes Vitales, Balance de Líquidos y Registros Gráficos',
    shortTitle: 'Constantes Vitales y Gráfica',
    officialDescription:
      'Constantes vitales (temperatura, respiración, pulso, tensión arterial, saturación y dolor). Procedimientos relacionados. Balance hídrico (ingresos y pérdidas). Registros en la gráfica hospitalaria.',
    priority: 'esencial',
    keyPoints: [
      'Colores estándar de la gráfica clínica: Temperatura = ROJO · Pulso = AZUL · Respiración = NEGRO · Tensión Arterial = VERDE (¡regla de oro clásica!).',
      'Temperatura normal: 36–37 °C (axilar). Febrícula: 37,1–37,9 °C; Fiebre/hipertermia >= 38 °C; Hipotermia < 35 °C. Rectal es ~0,5 °C superior a la axilar.',
      'Pulso adulto normal: 60–80 lpm (hasta 100 lpm). Taquicardia > 100 lpm; Bradicardia < 60 lpm. Pulso apical se ausculta en 5º espacio intercostal línea medioclavicular izquierda.',
      'Respiración (eupnea): 12–18 rpm (hasta 20 rpm). Taquipnea > 20 rpm; Bradipnea < 12 rpm; Apnea (cese); Disnea (dificultad). Patrones: Cheyne-Stokes, Kussmaul (acidosis metabólica), Biot.',
      'Tensión arterial óptima: <120/80 mmHg; HTA >= 140/90 mmHg. Presión diferencial = TAS − TAD. Ruidos de Korotkoff (fase I = sistólica; fase V = diastólica).',
      'Balance hídrico (24 h): Ingresos (oral, sueros, transfusiones, agua metabólica ~300 ml) − Pérdidas (orina ~1.500 ml, heces ~150 ml, pérdidas insensibles piel+respiración ~800–1.000 ml, vómitos, drenajes). Positivo = retiene líquidos; Negativo = pierde líquidos.',
    ],
    examTraps: [
      'Colores de gráfica: Tª ROJO, Pulso AZUL, Respiración NEGRO, TA VERDE.',
      'Si el manguito del tensiómetro es demasiado estrecho, da una lectura FALSAMENTE ALTA.',
    ],
  },
  {
    id: 23,
    officialCode: 'E10 · T23',
    block: 'especifico',
    title: 'Aparato Respiratorio, Oxigenoterapia, Ventiloterapia y Traqueotomía',
    shortTitle: 'Respiratorio y Oxigenoterapia',
    officialDescription:
      'Anatomía y fisiología del aparato respiratorio. Oxigenoterapia (dispositivos alto y bajo flujo). Ventiloterapia. Fisioterapia respiratoria. Cuidados del paciente con traqueotomía.',
    priority: 'esencial',
    keyPoints: [
      'Dispositivos de BAJO flujo (FiO2 variable): gafas nasales (1–5 L/min -> 24–40 % O2), mascarilla simple (5–8 L/min -> 40–60 %), mascarilla con reservorio (10–15 L/min -> hasta 90–100 %).',
      'Dispositivos de ALTO flujo (FiO2 exacta y constante): Mascarilla tipo Venturi / Ventimask (24 % a 50 % regulando flujo y ventana; ideal en EPOC para no suprimir estímulo hipóxico).',
      'Elementos suministro O2: manómetro (mide presión bala), manorreductor (reduce presión), caudalímetro/flujómetro (regula litros/min) y humidificador (agua destilada estéril para no resecar mucosas).',
      'Gasometría arterial normal: pH 7,35–7,45; PaO2 80–100 mmHg; PaCO2 35–45 mmHg; SatO2 95–100 %. Pulsioximetría: esmalte oscuro, uñas postizas, frío y mala perfusión alteran la lectura.',
      'Fisioterapia respiratoria: drenaje postural, claping/percusión (manos ahuecadas, nunca sobre columna ni mamas), vibración, tos asistida y espirómetro incentivador.',
      'Traqueotomía: limpieza de cánula interna con técnica aséptica, aspiración de secreciones breve (<10–15 segundos, aspirar solo al RETIRAR la sonda, presión 80–120 mmHg), mantener humedad y sujeción de cintas dejando pasar 1–2 dedos.',
    ],
    examTraps: [
      'Mascarilla Venturi = ALTO flujo (FiO2 exacta, la preferida en EPOC). Gafas nasales = BAJO flujo (no superar 4–5 L/min).',
      'Aspiración traqueal: máximo 10–15 segundos por pase y aspirar SOLO al retirar la sonda con movimiento rotatorio.',
    ],
  },
  {
    id: 24,
    officialCode: 'E11 · T24',
    block: 'especifico',
    title: 'Cuidados de Eliminación: Orina, Heces, Enemas, Sondajes, Drenajes y Ostomías',
    shortTitle: 'Eliminación, Sondajes y Drenajes',
    officialDescription:
      'Cuidados del paciente en eliminación (esputo, vómito, orina y heces). Tipos y administración de enemas. Sondajes (vesical, nasogástrico, rectal), drenajes y ostomías.',
    priority: 'esencial',
    keyPoints: [
      'Diuresis normal: 1.200–1.500 ml/24 h. Poliuria >2.500 ml; Oliguria <500 ml (o <400 ml); Anuria <100 ml/24 h. Disuria (dolor al orinar), Polaquiuria (muchas veces poca cantidad), Nicturia, Tenesmo vesical.',
      'Vómitos: hematemesis (sangre roja/posos de café de origen digestivo alto, alcalina/ácida) vs hemoptisis (sangre roja brillante espumosa con tos, origen respiratorio). Melenas (heces negras pastosas malolientes = hemorragia digestiva alta).',
      'Enemas: limpieza/evacuación (agua templada 37–40 °C, altura irrigador 40–50 cm, posición SIMS IZQUIERDA, introducir sonda 7–10 cm, retener 5–10 min) vs retención (oleoso, medicamentoso, baritado -> retener 20–30 min o más).',
      'Sondaje vesical: Foley (permanente, 2 o 3 luces con balón de retención), Robinson/Nelaton (intermitente/recta), Tiemann (punta acodada prostáticos). Bolsa colectora SIEMPRE por debajo del nivel de la vejiga y nunca tocando el suelo.',
      'Sondas digestivas: Levin (1 luz, alimentación/aspiración), Salem (2 luces, aspiración continua), Sengstaken-Blakemore (3 luces, 2 balones -> varices esofágicas sangrantes).',
      'Drenajes: simples/pasivos (Penrose, gasa en mecha, tubo en T de Kehr para vía biliar) vs aspirativos/activos (Redón, Jackson-Pratt, Pleur-Evac para drenaje torácico con sello de agua).',
    ],
    examTraps: [
      'Sengstaken-Blakemore = varices esofágicas (3 luces, 2 balones). Tubo en T de Kehr = vía biliar. Pleur-Evac = drenaje torácico.',
      'Bolsa de diuresis SIEMPRE por debajo de la vejiga para evitar reflujo e ITU.',
    ],
  },
  {
    id: 25,
    officialCode: 'E12 · T25',
    block: 'especifico',
    title: 'Alimentación y Nutrición, Dietas Terapéuticas y Lactancia',
    shortTitle: 'Nutrición y Dietas Terapéuticas',
    officialDescription:
      'Alimentación y nutrición: nutrientes y metabolismo. Dieta equilibrada y dietas terapéuticas. Nutrición enteral y parenteral. Alimentación del recién nacido y lactancia.',
    priority: 'esencial',
    keyPoints: [
      'Valor calórico de macronutrientes: Hidratos de carbono = 4 kcal/g (50–55 % dieta); Proteínas = 4 kcal/g (12–15 %); Lípidos/Grasas = 9 kcal/g (30–35 %). Alcohol = 7 kcal/g (calorías vacías).',
      'Vitaminas: Liposolubles = A, D, E, K (se acumulan, riesgo hipervitaminosis). Hidrosolubles = grupo B y C (se eliminan por orina).',
      'Dietas terapéuticas progresivas: Absoluta (nada por boca) -> Líquida -> Semilíquida -> Blanda -> Basal. Especiales: hiposódica (HTA/IC), astringente (diarrea), rica en residuos (estreñimiento), hipoproteica (insuficiencia renal), hiperproteica (UPP/quemados), sin gluten (celiaquía).',
      'Nutrición Enteral (por sonda SNG, gastrostomía PEG): paciente en Fowler 30–45° durante y 30–60 min tras la toma; comprobar residuo gástrico y lavar sonda con agua tras cada toma/medicación.',
      'Nutrición Parenteral (NPT): vía venosa central (alta osmolaridad) o periférica (baja osmolaridad); requiere asepsia estricta.',
      'Lactancia materna: OMS recomienda lactancia materna exclusiva hasta los 6 meses. Calostro (primeros 3–5 días): rico en inmunoglobulinas (IgA), proteínas y minerales.',
    ],
    examTraps: [
      'Vitaminas LIPOSOLUBLES = A, D, E, K (truco: «ADEKa»). Lípidos aportan 9 kcal/g (más del doble que HC y proteínas = 4 kcal/g).',
    ],
  },
  {
    id: 26,
    officialCode: 'E13 · T26',
    block: 'especifico',
    title: 'Administración de Fármacos, Vías, Farmacocinética y Farmacodinámica',
    shortTitle: 'Farmacología y Vías',
    officialDescription:
      'Administración de fármacos: conceptos generales, 5 correctos, vías de administración (enteral, parenteral, tópica, respiratoria), farmacocinética (LADME), farmacodinámica y clasificación.',
    priority: 'esencial',
    keyPoints: [
      'Farmacocinética (qué hace el cuerpo al fármaco) = LADME: Liberación, Absorción, Distribución, Metabolismo (hígado principalmente) y Excreción (riñón principalmente).',
      'Farmacodinámica: qué hace el fármaco en el organismo (mecanismo de acción, agonistas/antagonistas, efecto terapéutico vs adverso).',
      'Regla de los 5 correctos: 1) Paciente correcto, 2) Fármaco correcto, 3) Dosis correcta, 4) Vía correcta, 5) Hora correcta (+ registro correcto).',
      'Vías enterales: Oral (más usada y segura, sufre efecto primer paso hepático), Sublingual (absorción muy rápida, evita primer paso hepático — ej. nitroglicerina), Rectal (absorción irregular, útil en vómitos/pediatría).',
      'Vías parenterales (ángulos de punción): Intradérmica (10–15°, pruebas alergia/Mantoux), Subcutánea (45°, insulina/heparina), Intramuscular (90°), Intravenosa (25°, acción inmediata, biodisponibilidad 100 %).',
      'Vía tópica: cutánea, oftálmica (saco conjuntival inferior sin tocar córnea), ótica (adulto: tirar pabellón hacia ARRIBA y ATRÁS; niño <3 años: hacia ABAJO y ATRÁS), nasal e inhalatoria.',
    ],
    examTraps: [
      'Gotas óticas: ADULTO = arriba y atrás · NIÑO = abajo y atrás. ¡Pregunta estrella de examen!',
      'Ángulos punción: ID 10–15°, IV 25°, SC 45°, IM 90°. Sublingual evita primer paso hepático.',
    ],
  },
  {
    id: 27,
    officialCode: 'E14 · T27',
    block: 'especifico',
    title: 'Hidroterapia y Termoterapia: Indicaciones y Procedimientos',
    shortTitle: 'Hidroterapia y Termoterapia',
    officialDescription:
      'Hidroterapia y termoterapia (calor y frío/crioterapia): efectos fisiológicos, temperaturas, indicaciones, contraindicaciones y procedimientos de aplicación.',
    priority: 'esencial',
    keyPoints: [
      'Efectos del CALOR (termoterapia): vasodilatación, aumento flujo sanguíneo, relajación muscular, analgesia y aceleración supuración. Contraindicado en inflamación aguda (primeras 24–48 h), hemorragias, tumores malignos, alteración sensibilidad e insuficiencia vascular.',
      'Efectos del FRÍO (crioterapia): vasoconstricción, disminuye edema/inflamación/hemorragia, reduce metabolismo local y espasmo, efecto anestésico local. Ideal en primeras 24–48 h de esguinces/traumatismos. Contraindicado en enfermedad de Raynaud, crioglobulinemia y trastornos vasculares periféricos.',
      'Aplicación práctica segura: nunca aplicar hielo ni bolsa caliente directamente sobre la piel (siempre funda/paño); duración habitual 15–20 min (máx. 30 min) para evitar efecto rebote (fenómeno de Hunting).',
      'Temperaturas de hidroterapia (baños): Muy frío (<15 °C), Frío (15–25 °C), Fresco (25–30 °C), Tibio/Indiferente (34–36 °C -> sedante), Caliente (37–40 °C), Muy caliente (>40 °C).',
      'Modalidades: baños de contraste (alternan calor 38–44 °C y frío 10–18 °C; se suele empezar y terminar con calor/frío según objetivo circulatorio), baños de asiento (hemorroides, postparto), parafina (52–54 °C manos/pies), lámpara infrarrojos (40–60 cm distancia, proteger ojos).',
    ],
    examTraps: [
      'Traumatismo/esguince agudo (primeras 24–48 h): FRÍO (vasoconstricción), nunca calor.',
      'Baño a temperatura indiferente (34–36 °C) = efecto sedante y relajante.',
    ],
  },
  {
    id: 28,
    officialCode: 'E15 · T28',
    block: 'especifico',
    title: 'Exploración Médica, Ginecológica y Cuidados Perioperatorios',
    shortTitle: 'Exploraciones y Perioperatorio',
    officialDescription:
      'Atención y preparación del paciente para la exploración médica y ginecológica. Métodos de exploración. Cuidados perioperatorios: preoperatorio, intraoperatorio y postoperatorio.',
    priority: 'esencial',
    keyPoints: [
      '4 métodos clásicos de exploración física: 1) Inspección (vista), 2) Palpación (tacto), 3) Percusión (golpeteo/sonidos), 4) Auscultación (fonendoscopio).',
      'Exploración ginecológica: posición de litotomía/ginecológica, vejiga vacía previamente, preservar intimidad, espéculo de Cusco/Graves, cepillo/espátula de Ayre (citología Papanicolaou).',
      'Preoperatorio inmediato: ayunas (6–8 h sólidos), retirar prótesis dentales, joyas, lentillas, maquillaje y esmalte de uñas (para pulsioximetría y valorar cianosis), higiene con antiséptico (clorhexidina), rasurado solo si indicado y lo más próximo a la cirugía (con maquinilla eléctrica, no cuchilla).',
      'Intraoperatorio (quirófano): zonas limpia/estéril, semilimpia y sucia. Temperatura quirófano 18–21 °C, humedad 50–60 %, presión POSITIVA (aire sale hacia fuera para evitar entrada de gérmenes).',
      'Postoperatorio inmediato (URPA/Reanimación): control de vía aérea permeable, constantes frecuentes, drenajes, apósito quirúrgico, balance hídrico, escala de Aldrete y prevención de complicaciones (atelectasias, TVP, íleo paralítico).',
    ],
    examTraps: [
      'El quirófano siempre tiene PRESIÓN POSITIVA. Hay que retirar esmalte de uñas antes de quirófano para permitir lectura del pulsioxímetro.',
      'Antes de exploración ginecológica: indicar a la paciente que vacíe la vejiga.',
    ],
  },
  {
    id: 29,
    officialCode: 'E16 · T29',
    block: 'especifico',
    title: 'Accidentes, Primeros Auxilios, PAS, Traumatismos y Quemaduras',
    shortTitle: 'Primeros Auxilios y Quemaduras',
    officialDescription:
      'Protocolo de conducta PAS. Urgencia y Emergencia. Traumatismos físicos (fracturas, esguinces, luxaciones). Quemaduras (profundidad y regla de los 9 de Wallace), lesiones por frío, electricidad y radiaciones.',
    priority: 'esencial',
    updateAlert:
      '¡ACTUALIZADO GUÍAS ERC 2025 OFICIALES! Cambio clave SVB: llamar al 112 INMEDIATAMENTE si no responde (ANTES de confirmar respiración), 3 pasos (Compruebe, Llame, RCP), NO bajar al paciente de la cama al suelo, retiradas las modificaciones COVID-19 y nuevos objetivos de O₂, anafilaxia y golpe de calor.',
    keyPoints: [
      'Conducta PAS (en orden estricto): 1) Proteger (a ti mismo, entorno y víctima), 2) Avisar (112), 3) Socorrer. Emergencia = riesgo vital inmediato; Urgencia = atención pronta sin riesgo vital inmediato.',
      'SVB Adulto (Guías ERC 2025): 3 pasos (Compruebe → Llame al 112 ya si no responde → RCP 30:2 · 100–120/min · 5–6 cm). NO bajar al paciente de la cama al suelo (comprimir más profundo); gasping/convulsiones breves ocurren en 30–60 % de paradas; obesos = RCP estándar; sin modificaciones COVID-19.',
      'Primeros Auxilios ERC 2025: ABCDE + ACVDN; SpO₂ objetivo 94–98 % (EPOC 88–92 %, pero <88 % = O₂ máximo flujo siempre); anafilaxia = adrenalina IM muslo externo (0,5 mg adulto, repetir 5 min); hipoglucemia (<70) = 15–20 g glucosa oral (nunca si inconsciente); golpe de calor (>40 °C) = «enfriar primero, trasladar después»; ahogamiento = 5 ventilaciones rescate + RCP.',
      'Amputaciones y víbora (ERC 2025): parte amputada en gasa estéril húmeda + bolsa sellada dentro de bolsa con agua y hielo (sin contacto directo) + nombre y hora. Víbora europea: reposo e inmovilizar, NUNCA torniquete, hielo, incisión ni succión.',
      'Quemaduras por profundidad: 1er grado (epidermis, eritema, dolorosa, sin ampollas); 2º grado (dermis, FLICTENAS/ampollas, muy dolorosa — ¡nunca pinchar ampollas!); 3er grado (espesor total, escara, INDOLORA por destrucción nerviosa).',
      'Regla de los 9 de Wallace (adulto): Cabeza y cuello 9 %, cada brazo 9 % (×2 = 18 %), tronco anterior 18 %, tronco posterior 18 %, cada pierna 18 % (×2 = 36 %), periné/genitales 1 % -> Total 100 %. Palma de la mano = 1 %.',
    ],
    examTraps: [
      'ERC 2025 vs 2021: ahora se LLAMA AL 112 en cuanto compruebas que no responde (antes de valorar respiración) y NO se baja al paciente de la cama al suelo.',
      'Quemadura de 3er grado es INDOLORA (destruye terminaciones nerviosas); en Wallace adulto: periné = 1 %, tronco anterior + 2 brazos + genitales = 37 % (cayó en CHGUV 2025).',
    ],
  },
  {
    id: 30,
    officialCode: 'E17 · T30',
    block: 'especifico',
    title: 'Enfermedades Transmisibles, Infecciones Nosocomiales, Aislamiento y Lavado de Manos',
    shortTitle: 'Nosocomiales, Aislamiento y Manos',
    officialDescription:
      'Cadena epidemiológica. Infecciones nosocomiales (estudio EPINE). Tipos de aislamiento y precauciones estándar. Lavado de manos (5 momentos OMS) y prendas de barrera (EPI).',
    priority: 'esencial',
    keyPoints: [
      'Cadena epidemiológica (3 eslabones): 1) Fuente de infección/Reservorio, 2) Mecanismo de transmisión (directo/indirecto), 3) Huésped susceptible.',
      'Infección Nosocomial / IRAS: aparece a partir de las 48–72 horas del ingreso (o tras el alta si se incubó en el hospital). Más frecuentes en España (EPINE): 1) Quirúrgica / Respiratoria / Urinaria (asociada a sonda vesical) / Bacteriemia (catéter).',
      '5 Momentos OMS para la Higiene de Manos: 1) Antes de tocar al paciente, 2) Antes de tarea limpia/aséptica, 3) Después de riesgo de exposición a fluidos, 4) Después de tocar al paciente, 5) Después del contacto con el entorno del paciente.',
      'Lavado manos: solución hidroalcohólica (20–30 s, de elección si manos visiblemente limpias); agua y jabón (40–60 s, OBLIGATORIO si suciedad visible o esporas como Clostridioides difficile).',
      'Tipos de aislamiento: Estricto (contacto + aire), Aéreo/Respiratorio (presión NEGATIVA, mascarilla FFP2/FFP3 — TBC, sarampión, varicela), Gotas (mascarilla quirúrgica <1–2 m — gripe, meningitis meningocócica), Contacto (bata + guantes — SARM, C. difficile), Protector/Inverso (presión POSITIVA — neutropénicos, trasplantados, grandes quemados).',
      'Orden de colocación EPI: Higiene manos -> Bata -> Mascarilla -> Gafas -> Guantes. Orden de retirada (más sucio a más limpio): Guantes -> (manos) -> Gafas -> Bata -> Mascarilla -> Higiene de manos.',
    ],
    examTraps: [
      'Aislamiento AÉREO (TBC) = presión NEGATIVA · Aislamiento PROTECTOR/INVERSO (inmunodeprimidos) = presión POSITIVA.',
      'Lo PRIMERO que te quitas del EPI son los GUANTES y lo ÚLTIMO la MASCARILLA (fuera de la habitación si es aéreo).',
    ],
  },
  {
    id: 31,
    officialCode: 'E18 · T31',
    block: 'especifico',
    title: 'Infección, Desinfección, Asepsia, Antisepsia y Central de Esterilización',
    shortTitle: 'Desinfección y Esterilización',
    officialDescription:
      'Conceptos de infección, desinfección, asepsia y antisepsia. Antisépticos vs desinfectantes. Clasificación de Spaulding. Esterilización: métodos, controles y Central de Esterilización.',
    priority: 'esencial',
    keyPoints: [
      'Antiséptico = sobre tejidos VIVOS (clorhexidina, povidona yodada, alcohol 70°). Desinfectante = sobre objetos INANIMADOS/superficies (hipoclorito sódico/lejía, glutaraldehído 2 %, ácido peracético).',
      'Clasificación de Spaulding: Crítico (entra en cavidades estériles/sistema vascular -> ESTERILIZACIÓN); Semicrítico (contacta mucosas intactas, ej. endoscopios -> Desinfección de Alto Nivel / Esterilización); No crítico (piel intacta, ej. manguito TA -> Limpieza y desinfección bajo/medio nivel).',
      'Esterilización = destrucción de TODA forma de vida microbiana, INCLUIDAS LAS ESPORAS (SAL <= 10⁻⁶).',
      'Autoclave de vapor (calor húmedo — método de elección): 121 °C durante 15–20 min (1 atm) o 134 °C durante 3–7 min (2 atm). Calor seco (estufa Poupinel): 160–180 °C (1–2 h). Baja temperatura (termolábiles): óxido de etileno (tóxico, precisa aireación), peróxido de hidrógeno plasma (Sterrad), ácido peracético.',
      'Controles de esterilización: Físicos (gráficas Tª/presión/tiempo), Químicos (cintas/tiras viraje color + Test de Bowie-Dick diario en vacío previo al primer ciclo para comprobar extracción de aire) y Biológicos (esporas de Geobacillus stearothermophilus para vapor/plasma; Bacillus atrophaeus/subtilis para óxido de etileno y calor seco — los ÚNICOS que garantizan esterilidad real!).',
      'Central de Esterilización (3 zonas en circuito unidireccional): Zona Sucia (lavado/recepción) -> Zona Limpia (inspección/empaquetado) -> Zona Estéril (almacenamiento y distribución).',
    ],
    examTraps: [
      'Test de Bowie-Dick NO verifica esterilización, verifica la correcta extracción de aire / penetración del vapor en autoclaves con prevacío (se hace cada mañana en vacío).',
      'Esporas de control biológico: Vapor = Geobacillus stearothermophilus · Calor seco y Óxido de etileno = Bacillus atrophaeus (subtilis).',
    ],
  },
  {
    id: 32,
    officialCode: 'E19 · T32',
    block: 'especifico',
    title: 'Muestras Biológicas: Recogida, Manipulación, Conservación y Transporte',
    shortTitle: 'Muestras Biológicas',
    officialDescription:
      'Muestras biológicas (orina, heces, esputo, sangre, LCR, exudados): procedimientos, precauciones en la recogida, conservación y transporte.',
    priority: 'esencial',
    keyPoints: [
      'Orina sistemático/urocultivo: primera orina de la mañana, lavado genital previo, desechar primer chorro y recoger chorro medio en frasco estéril. Si no se procesa inmediatamente (<1–2 h), refrigerar a 4 °C.',
      'Orina de 24 horas: desechar la primera micción de la mañana del día 1, recoger TODAS las micciones siguientes (en recipiente grande en nevera/oscuro) e INCLUIR la primera micción de la mañana del día 2.',
      'Esputo: primera hora de la mañana en ayunas, enjuagar boca con agua (NO antiséptico!), tos profunda (expectoración, no saliva). Para BK (tuberculosis): 3 muestras en 3 días consecutivos.',
      'Heces: coprocultivo (estéril), parásitos (3 muestras en días alternos, conservar a temperatura ambiente o fijador — nunca nevera para trofozoítos!), sangre oculta (SOGH), Test de Graham (cinta adhesiva en márgenes anales a primera hora antes de lavarse para oxiuros).',
      'Hemocultivo: extraer en pico febril (antes de antibióticos), asepsia rigurosa, frasco aerobio + frasco anaerobio; mantener a temperatura ambiente o estufa 37 °C (NUNCA en nevera!).',
      'LCR (punción lumbar): técnica médica estéril, paciente decúbito lateral en posición fetal; enviar INMEDIATAMENTE a laboratorio sin refrigerar (meningococo muere con el frío!).',
    ],
    examTraps: [
      '¡NUNCA refrigerar en nevera! Hemocultivos y LCR (líquido cefalorraquídeo) NUNCA van a la nevera.',
      'Test de Graham = oxiuros (cinta adhesiva perianal al despertar, antes de asearse o defecar).',
    ],
  },
  {
    id: 33,
    officialCode: 'E20 · T33',
    block: 'especifico',
    title: 'Concepto de Ancianidad, Envejecimiento y Atención al Anciano',
    shortTitle: 'Geriatría y Cuidados Anciano',
    officialDescription:
      'Concepto de ancianidad (gerontología vs geriatría). Principales aparatos y sistemas afectados por el envejecimiento. Síndromes geriátricos, escalas de valoración y cuidados al anciano.',
    priority: 'esencial',
    keyPoints: [
      'Gerontología = ciencia global del envejecimiento (biológico, psicológico y social). Geriatría = rama médica centrada en prevención, diagnóstico, tratamiento y rehabilitación del anciano.',
      'Cambios fisiológicos del envejecimiento: disminución agua corporal total y masa muscular (sarcopenia), aumento grasa; presbicia (vista cansada) y presbiacusia (pérdida agudos); pérdida elasticidad piel/vasos (HTA sistólica); disminución aclaramiento renal y motilidad digestiva (estreñimiento); pérdida masa ósea (osteoporosis).',
      'Grandes síndromes geriátricos (los «gigantes de la geriatría»): inmovilidad, inestabilidad/caídas, incontinencia urinaria, deterioro cognitivo/demencia, malnutrición, polifarmacia y aislamiento.',
      'Escalas de Valoración Geriátrica Integral (VGI): ABVD (Actividades Básicas Vida Diaria) -> Índice de KATZ (A–G) e Índice de BARTHEL (0–100); AIVD (Instrumentales) -> Escala de LAWTON y BRODY (0–8); Cognitivo -> PFEIFFER y MEC de Lobo / Mini-Mental; Depresión -> YESAVAGE.',
      'Cuidados paliativos y paciente terminal (OMS): aliviar dolor/síntomas sin acelerar ni retrasar muerte; apoyo físico, emocional y familiar. Fases del duelo de Kübler-Ross: 1) Negación, 2) Ira, 3) Negociación, 4) Depresión, 5) Aceptación.',
    ],
    examTraps: [
      'ABVD (básicas) = Barthel y Katz · AIVD (instrumentales: teléfono, compras, medicación) = Lawton y Brody.',
      'Fases del duelo de Kübler-Ross en orden: Negación → Ira → Negociación → Depresión → Aceptación.',
    ],
  },
];

export const TOPICS: TopicDefinition[] = RAW_TOPICS.map((t) =>
  TOPIC_LAWS[t.id] ? { ...t, laws: TOPIC_LAWS[t.id] } : t
);

export const TOPICS_BY_ID: Record<number, TopicDefinition> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);
