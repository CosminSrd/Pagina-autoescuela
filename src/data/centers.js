// Fuente única de verdad para todos los centros activos de Autoescuelas Fernando Guillem
// Datos unificados y depurados tras la auditoría de fernandoguillem.com y autoescuelafernandoguillemvalencia.es

export const COMARCAS = [
  { id: 'todos', label: 'Todos los centros' },
  { id: 'La Safor', label: 'La Safor (Gandia)' },
  { id: 'La Ribera', label: 'La Ribera' },
  { id: 'La Marina Alta', label: 'La Marina Alta' },
  { id: 'València', label: 'València' },
  { id: 'La Costera', label: 'La Costera' },
];

export const SERVICE_FILTERS = [
  { id: 'Permiso B', label: 'Permiso B' },
  { id: 'Centro CAP', label: 'Centro CAP' },
  { id: 'Intensivos Idiomas', label: 'Intensivos en idiomas' },
  { id: 'Profesionales C/D', label: 'Camión y Bus (C/D)' },
  { id: 'ADR y Carretillero', label: 'ADR / Carretillero' },
];

export const CENTRAL_CONTACT = {
  foundedYear: 1962,
  founder: 'D. Fernando Guillem Mascarell',
  phoneFixed: '962 950 709',
  phoneMobile: '647 990 037',
  whatsappNumber: '34628721943',
  whatsappDisplay: '628 721 943',
  email: 'info@fernandoguillem.com',
  address: 'Plaza Elíptica, 13 · 46701 Gandia (València)',
};

export const CENTERS = [
  // ==================== LA SAFOR ====================
  {
    id: 'gandia-central',
    name: 'Gandia Central — Plaza Elíptica',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'Plaza Elíptica, 13',
    postalCode: '46701',
    phone: '962 950 709',
    mobile: '647 990 037',
    email: 'info@fernandoguillem.com',
    hours: 'L–V: 9:00–13:30 y 15:30–21:00 · Sáb: 9:00–13:30',
    rating: 4.4,
    reviewsCount: 136,
    isHQ: true,
    services: ['Permiso B', 'Moto', 'Intensivos Idiomas', 'Profesionales C/D', 'Centro CAP'],
    summary:
      'Sede central histórica desde 1962 con varios locales unidos y aulas climatizadas. Cursos intensivos presenciales en español, chino, urdu/pakistaní y francés, con un ordenador por alumno.',
  },
  {
    id: 'gandia-cap',
    name: 'Gandia Centro CAP y Cursos',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'Plaza Elíptica, 17–18',
    postalCode: '46701',
    phone: '962 878 214',
    mobile: '647 990 037',
    email: 'info@fernandoguillem.com',
    hours: 'L–V: 9:00–13:30 y 15:30–20:30 · Cursos sábados',
    services: ['Centro CAP', 'ADR y Carretillero', 'Profesionales C/D'],
    summary:
      'Local especializado de más de 250 m² dedicado a formación profesional: CAP inicial y continuo, ADR mercancías peligrosas, carretillero y transportista.',
  },
  {
    id: 'gandia-renfe',
    name: 'Gandia Estación Renfe',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'Avda. del Marqués de Campo, 6',
    postalCode: '46701',
    phone: '962 877 728',
    mobile: '662 946 538',
    email: 'renfe@fernandoguillem.es',
    hours: 'L–V: 9:30–13:30 y 16:00–20:30 · Sáb: 10:00–13:00',
    rating: 4.7,
    reviewsCount: 87,
    services: ['Permiso B', 'Moto', 'Intensivos Idiomas'],
    summary:
      'Ubicada junto a la estación de tren y autobús de Gandia. Punto de bienvenida para alumnos de fuera que llegan a los cursos intensivos.',
  },
  {
    id: 'gandia-juzgados',
    name: 'Gandia Juzgados — Benicanena',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'C/ Benicanena, 26',
    postalCode: '46701',
    phone: '962 870 671',
    email: 'autoescuela@fernandoguillem.es',
    hours: 'L–V: 10:00–13:30 y 16:00–20:30',
    services: ['Permiso B', 'Moto'],
    summary:
      'Atención personalizada en la zona de Juzgados para la obtención rápida de permisos de coche y motocicleta.',
  },
  {
    id: 'gandia-raval',
    name: 'Gandia Raval',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'C/ Menéndez y Pelayo, 37',
    postalCode: '46701',
    phone: '962 877 620',
    email: 'menendez@fernandoguillem.es',
    hours: 'L–V: 10:00–13:30 y 16:00–20:30',
    services: ['Permiso B', 'Moto'],
    summary:
      'Centro de barrio en el Raval de Gandia con clases teóricas, ordenadores individuales y prácticas flexibles.',
  },
  {
    id: 'gandia-republica',
    name: 'Gandia República Argentina',
    town: 'Gandia',
    comarca: 'La Safor',
    province: 'València',
    address: 'Avda. República Argentina, 103',
    postalCode: '46702',
    phone: '962 865 581',
    email: 'autoescuela@fernandoguillem.es',
    hours: 'L–V: 10:00–13:30 y 16:00–20:30',
    services: ['Permiso B', 'Moto'],
    summary:
      'Centro en la avenida República Argentina para permisos AM, A1, A2, A y B con seguimiento cercano.',
  },
  {
    id: 'xeraco',
    name: 'Autoescuela Xeraco',
    town: 'Xeraco',
    comarca: 'La Safor',
    province: 'València',
    address: 'C/ San Isidro, 13',
    postalCode: '46770',
    phone: '962 890 889',
    email: 'xeraco@fernandoguillem.es',
    hours: 'L–V: 10:00–13:30 y 16:30–20:30',
    services: ['Permiso B', 'Moto', 'Profesionales C/D'],
    summary:
      'Tu centro de referencia en Xeraco para sacarte el carnet sin desplazarte, con acceso a toda la flota de vehículos de la red.',
  },

  // ==================== LA RIBERA ====================
  {
    id: 'alzira-cap',
    name: 'Alzira Centro CAP — Pere Morell',
    town: 'Alzira',
    comarca: 'La Ribera',
    province: 'València',
    address: 'C/ Pere Morell, 24',
    postalCode: '46600',
    phone: '962 402 881',
    email: 'alzira1@fernandoguillem.com',
    hours: 'L–V: 9:30–20:30 (horario continuo)',
    rating: 4.0,
    reviewsCount: 80,
    services: ['Centro CAP', 'ADR y Carretillero', 'Profesionales C/D', 'Permiso B'],
    summary:
      'Centro homologado CAP en Alzira con horario ininterrumpido y cursos semanales de CAP, ADR, transportista y permisos profesionales.',
  },
  {
    id: 'alzira-gandia',
    name: 'Alzira 2 — C/ Gandia',
    town: 'Alzira',
    comarca: 'La Ribera',
    province: 'València',
    address: 'C/ Gandia, 10',
    postalCode: '46600',
    phone: '962 402 582',
    mobile: '662 945 918',
    email: 'alzira2@fernandoguillem.com',
    hours: 'L–V: 9:30–20:30 (horario continuo)',
    services: ['Permiso B', 'Moto'],
    summary:
      'Segunda sede en Alzira dedicada principalmente al permiso B y motos, con aula informatizada y prácticas en zona de examen.',
  },
  {
    id: 'algemesi',
    name: 'Autoescuela Algemesí',
    town: 'Algemesí',
    comarca: 'La Ribera',
    province: 'València',
    address: 'Parc de Salvador Castell, 45',
    postalCode: '46680',
    phone: '962 424 226',
    mobile: '662 945 919',
    email: 'autoescuelaguillemalgemesi@gmail.com',
    hours: 'L–V: 10:00–13:30 y 16:00–20:30',
    rating: 4.8,
    reviewsCount: 145,
    services: ['Permiso B', 'Moto', 'Profesionales C/D', 'Centro CAP'],
    summary:
      'Centro consolidado en Algemesí con una de las mejores valoraciones de alumnos. Preparación de coche, moto, pesados y CAP.',
  },
  {
    id: 'carcaixent',
    name: 'Autoescuela Carcaixent',
    town: 'Carcaixent',
    comarca: 'La Ribera',
    province: 'València',
    address: 'Avda. Joan XXIII, 24',
    postalCode: '46740',
    phone: '962 461 657',
    email: 'carcaixent@fernandoguillem.com',
    hours: 'L–V: 10:00–13:30 y 16:30–20:30',
    services: ['Permiso B', 'Moto'],
    summary:
      'Enseñanza personalizada en Carcaixent para obtener tu permiso de coche o moto con horarios adaptados.',
  },
  {
    id: 'benifaio',
    name: 'Autoescuela Benifaió',
    town: 'Benifaió',
    comarca: 'La Ribera',
    province: 'València',
    address: 'C/ Almussafes, 20A',
    postalCode: '46450',
    phone: '673 085 555',
    email: 'benifaio@fernandoguillem.com',
    hours: 'L–V: 10:00–13:30 y 16:30–20:30',
    rating: 4.3,
    reviewsCount: 29,
    services: ['Permiso B', 'Moto'],
    summary:
      'Centro cercano en Benifaió especializado en permisos AM, A1, A2 y B con profesores dedicados.',
  },
  {
    id: 'alginet',
    name: 'Autoescuela Alginet',
    town: 'Alginet',
    comarca: 'La Ribera',
    province: 'València',
    address: 'Avda. Reyes Católicos, 3',
    postalCode: '46230',
    phone: '961 750 087',
    email: 'alginet@fernandoguillem.com',
    hours: 'L–V: 10:00–13:30 y 16:00–20:00',
    services: ['Permiso B', 'Moto', 'Profesionales C/D', 'ADR y Carretillero'],
    summary:
      'Enseñanza individualizada y prácticas íntegramente en zona de examen para todo tipo de permisos y cursos CAP, ADR y carretilla.',
  },

  // ==================== VALÈNCIA ====================
  {
    id: 'valencia-puerto',
    name: 'València Av. del Puerto — Centro CAP',
    town: 'València',
    comarca: 'València',
    province: 'València',
    address: 'Avda. del Puerto, 254 (Camins al Grau)',
    postalCode: '46023',
    phone: '628 721 943',
    mobile: '962 197 622',
    email: 'avpuerto@fernandoguillem.com',
    hours: 'L–V: 10:15–13:30 y 16:30–20:30',
    rating: 4.9,
    reviewsCount: 98,
    services: ['Centro CAP', 'ADR y Carretillero', 'Profesionales C/D', 'Permiso B'],
    summary:
      'En pleno Camins al Grau, a un paso del Puerto. Centro CAP homologado con matrícula online disponible, permisos B, moto, pesados y atención cercana.',
  },

  // ==================== LA MARINA ALTA (ALICANTE) ====================
  {
    id: 'denia-centro',
    name: 'Dénia — Patricio Ferrándiz',
    town: 'Dénia',
    comarca: 'La Marina Alta',
    province: 'Alicante',
    address: 'C/ Patricio Ferrándiz, 94',
    postalCode: '03700',
    phone: '965 781 705',
    mobile: '682 598 452',
    email: 'info@fernandoguillem.com',
    hours: 'L–V: 10:00–13:00 y 16:00–20:00',
    services: ['Permiso B', 'Moto'],
    summary:
      'Centro principal en Dénia para la obtención de permisos AM, A1, A2, A y B con profesores con amplia experiencia en La Marina Alta.',
  },
  {
    id: 'denia-cholet',
    name: 'Dénia — Plaça de Cholet',
    town: 'Dénia',
    comarca: 'La Marina Alta',
    province: 'Alicante',
    address: 'Plaça de Cholet, s/n',
    postalCode: '03700',
    phone: '682 599 680',
    email: 'info@fernandoguillem.com',
    hours: 'L–V: 10:00–13:00 y 16:00–20:00',
    rating: 4.6,
    reviewsCount: 11,
    services: ['Permiso B', 'Moto', 'Centro CAP'],
    summary:
      'Segunda sede en Dénia con formación teórica y práctica y gestión de cursos profesionales CAP.',
  },
  {
    id: 'pedreguer',
    name: 'Autoescuela Pedreguer',
    town: 'Pedreguer',
    comarca: 'La Marina Alta',
    province: 'Alicante',
    address: 'Avda. de Jaume I, 1',
    postalCode: '03750',
    phone: '966 456 702',
    email: 'info@fernandoguillem.com',
    hours: 'Mar y Jue: 16:00–20:00 (resto de días con cita)',
    rating: 4.2,
    reviewsCount: 6,
    services: ['Permiso B', 'Moto'],
    summary:
      'Centro local en Pedreguer para preparar el teórico y las prácticas sin salir de la comarca.',
  },
  {
    id: 'calpe',
    name: 'Autoescuela Calpe',
    town: 'Calp',
    comarca: 'La Marina Alta',
    province: 'Alicante',
    address: 'Avda. de Ifach, 7',
    postalCode: '03710',
    phone: '682 598 411',
    email: 'info@fernandoguillem.com',
    hours: 'Lun: 16:00–20:00 · Mar–Jue: 10:00–13:00 y 16:00–20:00 · Vie: 10:00–13:00',
    services: ['Permiso B', 'Moto'],
    summary:
      'Atención personalizada en Calp para permisos de coche y motocicleta.',
  },

  // ==================== LA COSTERA ====================
  {
    id: 'canals',
    name: 'Autoescuela Canals',
    town: 'Canals',
    comarca: 'La Costera',
    province: 'València',
    address: 'C/ Botànic Cavanilles, 12',
    postalCode: '46650',
    phone: '962 243 601',
    email: 'canals@fernandoguillem.es',
    hours: 'L–V: 10:00–13:00 y 16:30–20:00',
    services: ['Permiso B', 'Moto'],
    summary:
      'Obtén tu permiso de conducir en Canals de forma fácil y rápida sin necesidad de desplazarte a otras poblaciones.',
  },
];

export function getGoogleMapsUrl(center) {
  const query = encodeURIComponent(
    `Autoescuela Fernando Guillem, ${center.address}, ${center.postalCode} ${center.town}, España`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getTelHref(phone) {
  return `tel:+34${phone.replace(/\s+/g, '')}`;
}
