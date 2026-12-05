import { ArrowRight, Award, Users, ShieldCheck, Laptop, HeartHandshake } from 'lucide-react';
import aulaIntensivoImg from '../assets/aula-intensivo.jpg';
import heroGandiaImg from '../assets/hero-gandia.jpg';

const VALUES = [
  {
    num: '01',
    icon: Award,
    title: 'Tradición y experiencia',
    desc: 'Más de sesenta años formando conductores desde 1962 nos avalan en toda la Comunitat Valenciana.',
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Confianza y profesionalidad',
    desc: 'Hacemos las cosas bien, sin atajos y con total transparencia en precios, trámites y horarios.',
  },
  {
    num: '03',
    icon: HeartHandshake,
    title: 'Atención personalizada',
    desc: 'Cada alumno tiene un ritmo distinto y lo respetamos, acompañándote de principio a fin.',
  },
  {
    num: '04',
    icon: Users,
    title: 'Formación responsable',
    desc: 'No solo enseñamos a aprobar el examen de la DGT: enseñamos a conducir con seguridad real.',
  },
  {
    num: '05',
    icon: Laptop,
    title: 'Modernidad e infraestructura',
    desc: 'Aulas climatizadas, pantallas táctiles, 1 ordenador por alumno, app propia y formación online.',
  },
];

const TEAM_PILLARS = [
  {
    title: 'Profesores de toda la vida',
    desc: 'La mayoría de nuestro equipo lleva prácticamente toda su carrera profesional con nosotros. No creemos en la rotación constante.',
  },
  {
    title: 'Metodología probada (+60 años)',
    desc: 'Fieles a una forma de enseñar cercana y directa que ha ayudado a miles de alumnos a aprobar a la primera.',
  },
  {
    title: 'Sin clases impersonales',
    desc: 'Acompañamos a cada alumno como si fuera el único, tanto en el aula teórica como en las prácticas de circulación.',
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Desde 1962 · Historia Familiar</span>
          <h1>Más de 60 años formando conductores</h1>
          <p>
            Una autoescuela familiar nacida en Gandia que acompaña a la Comunitat Valenciana generación tras generación.
          </p>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="section">
        <div className="container">
          <div className="split-feature">
            <div>
              <span className="section-eyebrow">Nuestra Historia · 1962</span>
              <h2 className="section-title">D. Fernando Guillem Mascarell</h2>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                En 1962, D. Fernando Guillem Mascarell fundó en Gandia la primera Autoescuela Fernando Guillem con una idea sencilla: acompañar de cerca a cada alumno hasta verle conducir con seguridad.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                Más de seis décadas después seguimos siendo una autoescuela de ámbito familiar. Nos avalan todas las generaciones que han pasado por nuestras aulas: hoy, los nietos de nuestros primeros alumnos vienen acompañados de sus abuelos, y eso es lo que más nos enorgullece.
              </p>
              <p className="section-subtitle" style={{ marginBottom: '26px' }}>
                Hoy estamos presentes en Gandia, Xeraco, Alzira, Algemesí, Carcaixent, Benifaió, Alginet, València, Dénia, Pedreguer, Calp y Canals. El mismo compromiso de siempre, ahora con más medios, flota propia renovada y formación presencial y online.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('centros')}
              >
                Explorar nuestros 19 centros
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="split-media">
              <img
                src={heroGandiaImg}
                alt="Vehículo de prácticas de Autoescuelas Fernando Guillem en Gandia"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5 VALORES */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Nuestros valores</span>
            <h2 className="section-title">Lo que no ha cambiado en 60 años</h2>
          </div>

          <div className="grid-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article key={val.num} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div className="card-icon" style={{ marginBottom: 0 }}>
                      <Icon size={20} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--border-strong)', fontSize: '1.1rem' }}>
                      {val.num}
                    </span>
                  </div>
                  <h3 className="card-title">{val.title}</h3>
                  <p className="card-text" style={{ marginBottom: 0 }}>
                    {val.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EQUIPO E INSTALACIONES */}
      <section className="section section-navy">
        <div className="container">
          <div className="split-feature" style={{ marginBottom: '40px' }}>
            <div className="split-media">
              <img
                src={aulaIntensivoImg}
                alt="Profesor de Autoescuelas Fernando Guillem impartiendo clase teórica en aula moderna"
              />
            </div>

            <div>
              <span className="section-eyebrow">Nuestro Equipo</span>
              <h2 className="section-title">Una gran familia de profesores</h2>
              <p className="section-subtitle" style={{ marginBottom: '20px' }}>
                Detrás de cada alumno hay un equipo de profesores con experiencia real que prácticamente llevan toda su carrera profesional con nosotros.
              </p>
              <blockquote
                style={{
                  margin: '0 0 24px 0',
                  paddingLeft: '18px',
                  borderLeft: '3px solid var(--accent)',
                  fontStyle: 'italic',
                  color: '#ffffff',
                  fontSize: '1.08rem',
                }}
              >
                “Fieles a una forma de enseñar que no ha cambiado con los años.”
              </blockquote>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contacto')}
              >
                Conócenos en tu centro más cercano
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid-3">
            {TEAM_PILLARS.map((pillar, index) => (
              <div key={pillar.title} className="step-card">
                <div className="step-num">0{index + 1}</div>
                <h3 className="step-title">{pillar.title}</h3>
                <p className="step-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
