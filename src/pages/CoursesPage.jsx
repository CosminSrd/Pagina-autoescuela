import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import {
  PROFESSIONAL_COURSES,
  INTENSIVE_STEPS,
  INTENSIVE_LANGUAGES,
  CAP_FAQS,
} from '../data/courses';
import aulaIntensivoImg from '../assets/aula-intensivo.jpg';
import transporteImg from '../assets/transporte-profesional.jpg';

export default function CoursesPage({ onRequestCourseInfo }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Formación especializada</span>
          <h1>Cursos Intensivos y Formación Profesional</h1>
          <p>
            Cursos intensivos presenciales en Gandia (con alojamiento y aulas multilingües) y cursos homologados CAP, ADR, Carretillero y Transportista todas las semanas.
          </p>
        </div>
      </section>

      {/* BLOQUE 1: INTENSIVOS EN GANDIA */}
      <section className="section">
        <div className="container">
          <div className="split-feature" style={{ marginBottom: '44px' }}>
            <div>
              <span className="section-eyebrow">Intensivos en Gandia</span>
              <h2 className="section-title">Aprobado rápido en aulas presenciales todo el día</h2>
              <p className="section-subtitle" style={{ marginBottom: '20px' }}>
                Tanto si eres de la comarca como si vienes de otra ciudad, puedes incorporarte cualquier día de la semana. Te hacemos una prueba de nivel gratuita para ubicarte en el aula perfecta para tu ritmo.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.94rem' }}>
                  <CheckCircle2 size={18} color="var(--success)" />
                  <span>Aulas con profesores y traductores nativos: {INTENSIVE_LANGUAGES.join(', ')}.</span>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.94rem' }}>
                  <CheckCircle2 size={18} color="var(--success)" />
                  <span>Gestión de alojamiento en Gandia y recogida en la estación de tren/autobús.</span>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.94rem' }}>
                  <CheckCircle2 size={18} color="var(--success)" />
                  <span>Un ordenador por alumno + aplicación propia de test para practicar en casa.</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onRequestCourseInfo('Curso Intensivo en Gandia')}
              >
                Apuntarme / Prueba de nivel gratuita
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="split-media">
              <img
                src={aulaIntensivoImg}
                alt="Alumnos realizando un curso intensivo teórico con ordenadores individuales"
              />
            </div>
          </div>

          <div className="grid-4">
            {INTENSIVE_STEPS.map((item) => (
              <div key={item.step} className="card" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'transparent' }}>
                <div className="step-num">PASO {item.step}</div>
                <h3 className="card-title" style={{ fontSize: '1.05rem' }}>
                  {item.title}
                </h3>
                <p className="card-text" style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 2: CAP, ADR, CARRETILLERO, TRANSPORTISTA */}
      <section className="section section-subtle">
        <div className="container">
          <div className="split-feature" style={{ marginBottom: '44px' }}>
            <div className="split-media">
              <img
                src={transporteImg}
                alt="Camión moderno en pista de prácticas para permisos C+E y cursos CAP en València"
              />
            </div>

            <div>
              <span className="section-eyebrow">Formación Profesional</span>
              <h2 className="section-title">CAP, ADR, Carretillero y Transportista</h2>
              <p className="section-subtitle">
                Disponemos de centros CAP homologados en Gandia (local exclusivo de +250 m²), Alzira, València Puerto y Dénia. Convocatorias semanales y horarios de fin de semana adaptados a conductores en activo.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {PROFESSIONAL_COURSES.map((course) => (
              <article key={course.id} className="card">
                <div style={{ marginBottom: '12px' }}>
                  <span className="tag tag-cap">{course.tag}</span>
                </div>
                <h3 className="card-title">{course.title}</h3>
                <p className="card-text">{course.description}</p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    marginBottom: '18px',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Clock size={14} />
                    <span>{course.duration}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <MapPin size={14} />
                    <span>{course.centers}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="card-link"
                  onClick={() => onRequestCourseInfo(course.title)}
                >
                  Consultar próximas fechas
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 3: FAQS ACTUALIZADAS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Preguntas frecuentes</span>
            <h2 className="section-title">Dudas habituales sobre CAP e Intensivos</h2>
            <p className="section-subtitle">
              Respuestas claras y actualizadas para que no tengas que buscar en textos legales antiguos.
            </p>
          </div>

          <div className="faq-list">
            {CAP_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-content">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
