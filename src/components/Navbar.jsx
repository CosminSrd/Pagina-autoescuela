import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { CENTRAL_CONTACT, getTelHref } from '../data/centers';
import logoOficial from '../assets/logo-oficial.webp';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'centros', label: 'Centros' },
  { id: 'permisos', label: 'Permisos' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'alumnos', label: 'Alumnos' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          id="nav-brand-logo"
          type="button"
          className="brand"
          onClick={() => handleNav('inicio')}
          aria-label="Ir al inicio de Autoescuelas Fernando Guillem"
        >
          <img
            src={logoOficial}
            alt="Autoescuelas Fernando Guillem"
            className="brand-logo-img"
          />
          <span className="years-badge" title="Formando conductores desde 1962">
            +60 años
          </span>
        </button>

        <nav className="nav-links" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              type="button"
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={getTelHref(CENTRAL_CONTACT.phoneMobile)}
            className="nav-phone"
            title="Llamar a la central"
          >
            <Phone size={15} />
            <span>{CENTRAL_CONTACT.phoneMobile}</span>
          </a>
          <button
            id="nav-cta-contact"
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleNav('contacto')}
          >
            Matricúlate
          </button>
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className={`nav-link ${activePage === 'contacto' ? 'active' : ''}`}
            onClick={() => handleNav('contacto')}
          >
            Contacto
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href={getTelHref(CENTRAL_CONTACT.phoneMobile)}
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            <Phone size={16} />
            Llamar: {CENTRAL_CONTACT.phoneMobile}
          </a>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => handleNav('contacto')}
          >
            Matricúlate / Pedir info
          </button>
        </div>
      </div>
    </header>
  );
}
