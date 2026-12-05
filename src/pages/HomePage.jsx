import { useState } from 'react';
import {
  Search,
  MapPin,
  ArrowRight,
  Car,
  Truck,
  Globe,
  Monitor,
  Home,
  Smartphone,
  ShieldCheck,
  Phone,
} from 'lucide-react';
import { COMARCAS, CENTERS, CENTRAL_CONTACT, getTelHref } from '../data/centers';
import { INTENSIVE_STEPS, INTENSIVE_LANGUAGES } from '../data/courses';
import heroGandiaImg from '../assets/hero-gandia.jpg';
import aulaIntensivoImg from '../assets/aula-intensivo.jpg';

export default function HomePage({ onNavigate, onSearchCenters }) {
  const [query, setQuery] = useState('');
  const [selectedComarca, setSelectedComarca] = useState('todos');

  const handleQuickSearch = (e) => {
    e.preventDefault();
    onSearchCenters({ query, comarca: selectedComarca });
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                Tu carnet de conducir en la Comunitat Valenciana, sin rodeos.
              </h1>
              <p className="hero-lead">
                19 autoescuelas conectadas en Gandia, La Ribera, La Marina Alta, València y Canals.
                Cursos intensivos presenciales en varios idiomas, flota propia de coches y camiones,
                y formación profesional CAP y ADR.
              </p>

              <div className="hero-ctas">
                <button
                  id="hero-cta-centers"
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => onNavigate('centros')}
                >
                  <MapPin size={18} />
                  Encuentra tu centro
                </button>
                <button
                  id="hero-cta-intensives"
                  type="button"
                  className="btn btn-secondary btn-lg"
                  onClick={() => onNavigate('cursos')}
                >
                  Ver cursos intensivos y CAP
                </button>
              </div>

              <div className="hero-facts">
                <div>
                  <div className="hero-fact-value">Desde 1962</div>
                  <div className="hero-fact-label">+60 años de experiencia</div>
                </div>
                <div>
                  <div className="hero-fact-value">{CENTERS.length} sedes</div>
                  <div className="hero-fact-label">En 5 comarcas</div>
                </div>
                <div>
                  <div className="hero-fact-value">+600 reseñas</div>
                  <div className="hero-fact-label">Alumnos verificados</div>
                </div>
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-image-frame">
                <img
                  src={heroGandiaImg}
                  alt="Coche de prácticas de Autoescuela Fernando Guillem circulando por una avenida soleada de Gandia"
                />
              </div>
              <div className="hero-caption-card">
                <div>
                  <div className="hero-caption-title">Prueba de nivel gratuita en Gandia</div>
                  <div className="hero-caption-sub">
                    Ven a conocernos sin compromiso y te asignamos tu grupo ideal.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-navy btn-sm"
                  onClick={() => onNavigate('contacto')}
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>

          {/* BUSCADOR RÁPIDO DE CENTROS */}
          <form className="quick-finder" onSubmit={handleQuickSearch} aria-label="Buscador rápido de centros">
            <div className="field-group">
              <label htmlFor="quick-search-input" className="field-label">
                ¿Dónde buscas autoescuela?
              </label>
              <div className="input-with-icon">
                <Search size={17} />
                <input
                  id="quick-search-input"
                  type="text"
                  className="input"
                  placeholder="Escribe tu pueblo o calle (ej. Gandia, Alzira, Dénia, CAP...)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="quick-comarca-select" className="field-label">
                Comarca
              </label>
              <select
                id="quick-comarca-select"
                className="select"
                value={selectedComarca}
                onChange={(e) => setSelectedComarca(e.target.value)}
              >
                {COMARCAS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <button id="quick-search-submit" type="submit" className="btn btn-navy">
              Buscar centros
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* 3 PILARES PRINCIPALES */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Todo en un mismo lugar</span>
            <h2 className="section-title">Qué puedes sacarte con nosotros</h2>
            <p className="section-subtitle">
              Organizamos toda nuestra oferta en tres grandes bloques para que encuentres rápido exactamente lo que necesitas.
            </p>
          </div>

          <div className="grid-3">
            <article className="card">
              <div className="card-icon">
                <Car size={22} />
              </div>
              <h3 className="card-title">Permisos de coche y moto</h3>
              <p className="card-text">
                Permiso B, remolques B96 y B+E, ciclomotor AM y motocicletas A1, A2 y A. Prácticas en zona de examen y precios claros desde el primer día.
              </p>
              <button type="button" className="card-link" onClick={() => onNavigate('permisos')}>
                Ver todos los permisos
                <ArrowRight size={16} />
              </button>
            </article>

            <article className="card">
              <div className="card-icon card-icon-navy">
                <Truck size={22} />
              </div>
              <h3 className="card-title">Camión, Autobús, CAP y ADR</h3>
              <p className="card-text">
                Permisos C1, C, C+E y D con camiones y autobuses propios. Centros homologados CAP en Gandia, Alzira, València y Dénia con cursos todas las semanas.
              </p>
              <button type="button" className="card-link" onClick={() => onNavigate('cursos')}>
                Ver formación profesional
                <ArrowRight size={16} />
              </button>
            </article>

            <article className="card">
              <div className="card-icon">
                <Globe size={22} />
              </div>
              <h3 className="card-title">Cursos Intensivos en Gandia</h3>
              <p className="card-text">
                Nuestra especialidad: cursos intensivos presenciales todos los días con opción de alojamiento y aulas con profesores y traductores nativos.
              </p>
              <button type="button" className="card-link" onClick={() => onNavigate('cursos')}>
                Cómo funciona el intensivo
                <ArrowRight size={16} />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* CURSOS INTENSIVOS EN GANDIA */}
      <section className="section section-navy">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="section-eyebrow">Especialidad Fernando Guillem</span>
              <h2 className="section-title">¿Vienes de fuera a hacer el intensivo en Gandia?</h2>
              <p className="section-subtitle" style={{ marginBottom: '22px' }}>
                Cada semana recibimos alumnos de toda España. Nos encargamos de que tu llegada sea cómoda y puedas empezar las clases desde el primer día.
              </p>
              <div className="tag-list" style={{ marginBottom: '26px' }}>
                {INTENSIVE_LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="tag"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      color: '#ffffff',
                      padding: '6px 12px',
                    }}
                  >
                    Aula {lang}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('cursos')}
              >
                Ver detalles del intensivo
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="split-media">
              <img
                src={aulaIntensivoImg}
                alt="Aula de curso intensivo de Autoescuelas Fernando Guillem con ordenadores individuales"
              />
            </div>
          </div>

          <div className="steps-list">
            {INTENSIVE_STEPS.map((item) => (
              <div key={item.step} className="step-card">
                <div className="step-num">PASO {item.step}</div>
                <h3 className="step-title">{item.title}</h3>
                <p className="step-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENTAJAS Y LEGADO 1962 */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '20px',
              marginBottom: '44px',
            }}
          >
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow">Desde 1962 · Por qué elegirnos</span>
              <h2 className="section-title">Más de 60 años acompañando a cada alumno</h2>
              <p className="section-subtitle">
                Fundada en Gandia por D. Fernando Guillem Mascarell, hoy seguimos con la misma filosofía familiar, aulas climatizadas con pantallas táctiles y flota propia renovada.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('nosotros')}
            >
              Conoce nuestra historia
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            <div className="card">
              <div className="card-icon card-icon-navy">
                <Monitor size={20} />
              </div>
              <h3 className="card-title">1 pantalla por alumno</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Nunca te quedarás sin ordenador en el aula para hacer test a tu ritmo con apoyo del profesor.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">
                <Smartphone size={20} />
              </div>
              <h3 className="card-title">App propia de test</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Refuerza desde casa en Android o Windows con preguntas actualizadas directamente por nuestros profesores.
              </p>
            </div>

            <div className="card">
              <div className="card-icon card-icon-navy">
                <Home size={20} />
              </div>
              <h3 className="card-title">Alojamiento gestionado</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Si vienes a Gandia para un intensivo, te ayudamos a encontrar alojamiento cerca de la sede central.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">
                <ShieldCheck size={20} />
              </div>
              <h3 className="card-title">Aulas CAP de +250 m²</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Instalaciones amplias y homologadas para cursos semanales de CAP, ADR, carretillero y transportista.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section section-subtle" style={{ padding: '64px 0' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              padding: '36px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>
                ¿Dudas sobre qué centro o curso te conviene?
              </h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Llámanos a la central de Gandia o déjanos tu teléfono y te orientamos según tu localidad y disponibilidad.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href={getTelHref(CENTRAL_CONTACT.phoneMobile)} className="btn btn-secondary">
                <Phone size={16} />
                {CENTRAL_CONTACT.phoneMobile}
              </a>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contacto')}
              >
                Solicitar información
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
