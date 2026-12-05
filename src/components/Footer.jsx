import { Phone, Mail, MapPin } from 'lucide-react';
import { CENTRAL_CONTACT, COMARCAS, getTelHref } from '../data/centers';

export default function Footer({ onNavigate, onSelectComarca }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <span
                className="brand-mark"
                style={{ backgroundColor: '#D95D24', width: '36px', height: '36px', fontSize: '0.95rem' }}
              >
                FG
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>
                Autoescuelas Fernando Guillem
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, maxWidth: '300px' }}>
              Red de centros de formación vial en la Comunitat Valenciana. Cursos intensivos presenciales en varios idiomas, permisos particulares y formación profesional CAP y ADR.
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
                <span>{CENTRAL_CONTACT.phoneMobile} (Móvil / WhatsApp)</span>
              </a>
              <a href={`mailto:${CENTRAL_CONTACT.email}`} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Mail size={15} />
                <span>{CENTRAL_CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Autoescuelas Fernando Guillem · Comunitat Valenciana</span>
          <span>Información centralizada y actualizada de los 19 centros activos</span>
        </div>
      </div>
    </footer>
  );
}
