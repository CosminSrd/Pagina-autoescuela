import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CENTRAL_CONTACT, COMARCAS, getTelHref } from '../data/centers';
import logoOficial from '../assets/logo-oficial.webp';

export default function Footer({ onNavigate, onSelectComarca }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: '16px' }}>
              <img
                src={logoOficial}
                alt="Autoescuelas Fernando Guillem"
                style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, maxWidth: '310px' }}>
              Fundada en 1962 por D. Fernando Guillem Mascarell en Gandia. Más de 60 años formando conductores en toda la Comunitat Valenciana con flota propia, aulas informatizadas y trato cercano.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Secciones</h3>
            <div className="footer-links">
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('inicio')}>
                Inicio
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('centros')}>
                Todos los centros (19)
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('permisos')}>
                Permisos de conducir
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('cursos')}>
                Cursos CAP, ADR e Intensivos
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('nosotros')}>
                Quiénes somos y equipo
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('alumnos')}>
                Zona Alumnos y Notas DGT
              </button>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('contacto')}>
                Contacto
              </button>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Centros por comarca</h3>
            <div className="footer-links">
              {COMARCAS.filter((c) => c.id !== 'todos').map((comarca) => (
                <button
                  key={comarca.id}
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectComarca(comarca.id)}
                >
                  {comarca.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-title">Sede Central</h3>
            <div className="footer-links">
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{CENTRAL_CONTACT.address}</span>
              </div>
              <a href={getTelHref(CENTRAL_CONTACT.phoneFixed)} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Phone size={15} />
                <span>{CENTRAL_CONTACT.phoneFixed} (Central)</span>
              </a>
              <a href={getTelHref(CENTRAL_CONTACT.phoneMobile)} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Phone size={15} />
                <span>{CENTRAL_CONTACT.phoneMobile} (Móvil)</span>
              </a>
              <a
                href={`https://wa.me/${CENTRAL_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <MessageCircle size={15} />
                <span>{CENTRAL_CONTACT.whatsappDisplay} (WhatsApp)</span>
              </a>
              <a href={`mailto:${CENTRAL_CONTACT.email}`} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Mail size={15} />
                <span>{CENTRAL_CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© Autoescuelas Fernando Guillem — Gandia (València), desde 1962</span>
          <span>19 centros activos · Comunitat Valenciana</span>
        </div>
      </div>
    </footer>
  );
}
