import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CentersPage from './pages/CentersPage';
import LicensesPage from './pages/LicensesPage';
import CoursesPage from './pages/CoursesPage';
import AboutPage from './pages/AboutPage';
import StudentsPage from './pages/StudentsPage';
import ContactPage from './pages/ContactPage';
import { CENTRAL_CONTACT } from './data/centers';

const PAGE_TITLES = {
  inicio: 'Autoescuelas Fernando Guillem | Desde 1962 · Comunitat Valenciana',
  centros: 'Nuestros 19 Centros | Autoescuelas Fernando Guillem',
  permisos: 'Permisos de Conducir (B, Moto, Camión, Bus) | Autoescuelas Fernando Guillem',
  cursos: 'Cursos Intensivos, CAP, ADR y Carretillero | Autoescuelas Fernando Guillem',
  nosotros: 'Quiénes Somos (Desde 1962) | Autoescuelas Fernando Guillem',
  alumnos: 'Zona Alumnos y Notas DGT | Autoescuelas Fernando Guillem',
  contacto: 'Contacto y Matrícula | Autoescuelas Fernando Guillem',
};

const VALID_PAGES = Object.keys(PAGE_TITLES);

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_PAGES.includes(hash) ? hash : 'inicio';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [centerFilter, setCenterFilter] = useState(null);
  const [contactPrefill, setContactPrefill] = useState(null);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.inicio;
    if (window.location.hash !== `#${activePage}`) {
      window.history.replaceState(null, '', `#${activePage}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId) => {
    if (pageId === 'centros') {
      setCenterFilter(null);
    }
    setActivePage(pageId);
  };

  const handleSearchCenters = ({ query, comarca }) => {
    setCenterFilter({ query, comarca });
    setActivePage('centros');
  };

  const handleSelectComarca = (comarca) => {
    setCenterFilter({ query: '', comarca });
    setActivePage('centros');
  };

  const handleRequestCenterInfo = (center) => {
    setContactPrefill({ centerId: center.id });
    setActivePage('contacto');
  };

  const handleRequestCourseInfo = (interest) => {
    setContactPrefill({ interest });
    setActivePage('contacto');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main style={{ flex: 1 }}>
        {activePage === 'inicio' && (
          <HomePage onNavigate={handleNavigate} onSearchCenters={handleSearchCenters} />
        )}
        {activePage === 'centros' && (
          <CentersPage
            initialFilter={centerFilter}
            onRequestCenterInfo={handleRequestCenterInfo}
          />
        )}
        {activePage === 'permisos' && (
          <LicensesPage onRequestCourseInfo={handleRequestCourseInfo} />
        )}
        {activePage === 'cursos' && (
          <CoursesPage onRequestCourseInfo={handleRequestCourseInfo} />
        )}
        {activePage === 'nosotros' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'alumnos' && <StudentsPage onNavigate={handleNavigate} />}
        {activePage === 'contacto' && <ContactPage prefill={contactPrefill} />}
      </main>

      <Footer onNavigate={handleNavigate} onSelectComarca={handleSelectComarca} />

      <a
        href={`https://wa.me/${CENTRAL_CONTACT.whatsappNumber}?text=${encodeURIComponent(
          'Hola, me gustaría recibir información sobre Autoescuelas Fernando Guillem.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Escribir por WhatsApp a Autoescuelas Fernando Guillem"
      >
        <MessageCircle size={19} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
