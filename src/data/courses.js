// Fuente única de verdad para permisos de conducir, cursos profesionales, intensivos y FAQs

export const LICENSE_CATEGORIES = [
  { id: 'coche', label: 'Coche y Remolque' },
  { id: 'moto', label: 'Moto y Ciclomotor' },
  { id: 'profesionales', label: 'Camión y Autobús' },
];

export const LICENSES = [
  {
    code: 'B',
    category: 'coche',
    title: 'Permiso B — Coche',
    minAge: '18 años (teórico 3 meses antes)',
    vehicles: 'Turismos y furgonetas hasta 3.500 kg MMA y hasta 9 plazas.',
    exams: 'Teórico común + Práctico en circulación',
    highlight: 'Disponible en formato normal o curso intensivo en Gandia.',
  },
  {
    code: 'B96 / B+E',
    category: 'coche',
    title: 'Remolques pesados (B96 y B+E)',
    minAge: '18 años (con permiso B)',
    vehicles: 'Conjuntos de turismo + remolque de hasta 4.250 kg (B96) o hasta 7.000 kg (B+E).',
    exams: 'Maniobras en pista + Circulación (sin teórico en B96)',
    highlight: 'Ideal para caravanas, remolques náuticos o de caballos.',
  },
  {
    code: 'AM',
    category: 'moto',
    title: 'Permiso AM — Ciclomotor',
    minAge: '15 años',
    vehicles: 'Ciclomotores de 2 o 3 ruedas y cuadriciclos ligeros hasta 50 cc.',
    exams: 'Teórico específico + Maniobras en pista',
    highlight: 'Tu primera opción de movilidad urbana independiente.',
  },
  {
    code: 'A1',
    category: 'moto',
    title: 'Permiso A1 — Moto hasta 125 cc',
    minAge: '16 años',
    vehicles: 'Motocicletas hasta 125 cc y potencia máxima de 11 kW.',
    exams: 'Teórico común + Específico + Pista + Circulación',
    highlight: 'Convalida el teórico común si luego sacas el permiso B.',
  },
  {
    code: 'A2',
    category: 'moto',
    title: 'Permiso A2 — Moto hasta 35 kW',
    minAge: '18 años',
    vehicles: 'Motocicletas con potencia máxima de 35 kW (47 CV).',
    exams: 'Específico moto (si tienes B) + Pista + Circulación',
    highlight: 'Flota propia de motos adaptadas para aprobar pista con seguridad.',
  },
  {
    code: 'A',
    category: 'moto',
    title: 'Permiso A — Sin límite de cilindrada',
    minAge: '20 años (2 años de experiencia con A2)',
    vehicles: 'Todo tipo de motocicletas y triciclos de motor sin límite de potencia.',
    exams: 'Curso de formación de 9 horas (sin examen DGT)',
    highlight: 'Teórica + prácticas en circuito cerrado y carretera en fin de semana.',
  },
  {
    code: 'C1 / C',
    category: 'profesionales',
    title: 'Permisos C1 y C — Camión rígido',
    minAge: '18 años (C1) · 21 años (C, o 18 con CAP)',
    vehicles: 'Camiones de más de 3.500 kg MMA sin límite superior en el permiso C.',
    exams: 'Teórico específico + Maniobras en pista + Circulación',
    highlight: 'Vehículos propios disponibles todos los días sin listas de espera.',
  },
  {
    code: 'C+E',
    category: 'profesionales',
    title: 'Permiso C+E — Tráiler',
    minAge: '21 años (o 18 con CAP inicial ordinario)',
    vehicles: 'Camión con semirremolque o remolque pesado (articulado / tráiler).',
    exams: 'Teórico específico + Pista + Circulación',
    highlight: 'Alta demanda laboral en el sector logístico de la Comunitat Valenciana.',
  },
  {
    code: 'D1 / D',
    category: 'profesionales',
    title: 'Permisos D1 y D — Autobús',
    minAge: '21 años (D1) · 24 años (D, o desde 21 con CAP)',
    vehicles: 'Transporte de viajeros de más de 9 plazas (hasta 17 en D1, sin límite en D).',
    exams: 'Teórico específico + Pista + Circulación',
    highlight: 'Prepara tu permiso D junto con el CAP de viajeros.',
  },
];

export const PROFESSIONAL_COURSES = [
  {
    id: 'cap-inicial',
    tag: 'Obligatorio para trabajar',
    title: 'CAP Inicial (Mercancías o Viajeros)',
    duration: '140 horas (130h teóricas + 10h prácticas)',
    description:
      'Certificado de Aptitud Profesional exigido para conducir camión o autobús profesionalmente. Puedes realizarlo incluso antes de terminar el carnet.',
    centers: 'Gandia CAP, Alzira CAP, València Puerto y Dénia',
  },
  {
    id: 'cap-continuo',
    tag: 'Sin examen',
    title: 'CAP Renovación (Formación Continua)',
    duration: '35 horas presenciales · Cada 5 años',
    description:
      'Renueva tu tarjeta CAP sin necesidad de examen ni prácticas. Válido tanto para transporte de mercancías como de viajeros en un único curso.',
    centers: 'Convocatorias semanales y fines de semana',
  },
  {
    id: 'cap-puente',
    tag: 'Ampliación rápida',
    title: 'CAP Puente (De Mercancías a Viajeros o viceversa)',
    duration: '35 horas presenciales',
    description:
      'Si ya tienes el CAP de camión y necesitas el de autobús (o al revés), no repitas las 140 horas: amplía tu cualificación con el curso puente.',
    centers: 'Gandia CAP, Alzira CAP y València Puerto',
  },
  {
    id: 'adr',
    tag: 'Mercancías Peligrosas',
    title: 'Autorización ADR (Básico y Especialidades)',
    duration: 'Horarios flexibles y fines de semana',
    description:
      'Obtención y renovación de ADR Básico Común, Cisternas, Explosivos y Radiactivos. Preparación enfocada al examen oficial.',
    centers: 'Gandia CAP (Pl. Elíptica, 17–18), Alzira CAP y València Puerto',
  },
  {
    id: 'carretillero',
    tag: 'Cursos mensuales',
    title: 'Operador de Carretillas Elevadoras',
    duration: 'Teórico + Práctico con diploma acreditativo',
    description:
      'Formación práctica mensual adaptada a horarios laborales para trabajar en almacenes, puertos y plataformas logísticas.',
    centers: 'Gandia CAP, Alzira y Alginet',
  },
  {
    id: 'transportista',
    tag: 'Título oficial',
    title: 'Competencia Profesional de Transportista',
    duration: 'Preparación integral para convocatoria oficial',
    description:
      'Prepárate para obtener el título de gestor de transporte de mercancías o viajeros por carretera con temario actualizado y profesores especializados.',
    centers: 'Gandia CAP y Alzira CAP',
  },
];

export const INTENSIVE_STEPS = [
  {
    step: '01',
    title: 'Contacta y elige fecha',
    description:
      'Llámanos o escríbenos antes de venir. Puedes empezar cualquier día: siempre hay un grupo activo en tu nivel.',
  },
  {
    step: '02',
    title: 'Te recogemos al llegar',
    description:
      'Si vienes en tren o autobús, tenemos sede en la misma estación de Gandia. Si vienes en coche, salimos a recibirte a la entrada.',
  },
  {
    step: '03',
    title: 'Alojamiento resuelto',
    description:
      'Si lo necesitas, te ayudamos a gestionar alojamiento cercano para que solo te concentres en aprobar.',
  },
  {
    step: '04',
    title: 'Prueba de nivel y a clase',
    description:
      'Hacemos una prueba gratuita para asignarte el aula ideal (incluidas aulas en chino, urdu/pakistaní y francés) con tu propio ordenador.',
  },
];

export const INTENSIVE_LANGUAGES = [
  'Español',
  'Chino (中文)',
  'Urdu / Pakistaní',
  'Francés',
];

export const CAP_FAQS = [
  {
    q: '¿Puedo hacer el curso CAP Inicial sin tener todavía el carnet de camión o autobús?',
    a: 'Sí. El CAP es independiente del permiso de conducir de la DGT, por lo que puedes hacer el curso CAP Inicial al mismo tiempo que te sacas el permiso C o D para ahorrar meses y empezar a trabajar antes.',
  },
  {
    q: '¿En qué se diferencia el CAP Inicial del CAP de Renovación (Formación Continua)?',
    a: 'El CAP Inicial Acelerado consta de 140 horas (130 teóricas y 10 prácticas) y tiene un examen tipo test de 100 preguntas (se aprueba con 50 puntos). El CAP de Renovación dura 35 horas teóricas, se realiza cada 5 años, es presencial y NO tiene examen.',
  },
  {
    q: '¿Si renuevo el CAP con el curso de 35 horas, me sirve para camión y autobús?',
    a: 'Sí. El curso de Formación Continua es único: si posees tanto el CAP de mercancías como el de viajeros, un solo curso de 35 horas te renueva ambos por otros 5 años.',
  },
  {
    q: '¿Puedo hacer el curso CAP en Gandia, Alzira o València si vivo en otra comunidad?',
    a: 'Puedes realizar el curso en cualquiera de nuestros centros homologados de la Comunitat Valenciana. El examen oficial del CAP Inicial se realiza en la Comunidad Autónoma donde estés empadronado (o acredites residencia habitual).',
  },
  {
    q: '¿Cómo funciona la prueba de nivel gratuita de los cursos intensivos?',
    a: 'Antes de matricularte puedes venir gratis a nuestra central en Gandia. Evaluamos tu comprensión de lectura, normativa de tráfico y ritmo de aprendizaje para colocarte en el aula adecuada —incluyendo apoyo con profesores y traductores nativos si el español no es tu primer idioma.',
  },
];
