import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LICENSE_CATEGORIES, LICENSES } from '../data/courses';

export default function LicensesPage({ onRequestCourseInfo }) {
  const [activeCategory, setActiveCategory] = useState('todos');

  const visibleLicenses =
    activeCategory === 'todos'
      ? LICENSES
      : LICENSES.filter((l) => l.category === activeCategory);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Permisos oficiales DGT</span>
          <h1>Permisos de Conducir</h1>
          <p>
            Desde tu primer ciclomotor o coche hasta tráiler y autobús. Consulta requisitos, edad mínima y pruebas de cada permiso sin información desactualizada.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '36px' }}>
        <div className="container">
          <div className="filter-tabs" style={{ marginBottom: '28px' }}>
            <button
              type="button"
              className={`filter-tab ${activeCategory === 'todos' ? 'active' : ''}`}
              onClick={() => setActiveCategory('todos')}
            >
              Todos ({LICENSES.length})
            </button>
            {LICENSE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visibleLicenses.map((license) => (
              <article key={license.code} className="card">
                <div className="license-badge">{license.code}</div>
                <h2 className="card-title">{license.title}</h2>
                <p className="card-text" style={{ marginBottom: 0 }}>
                  {license.vehicles}
                </p>

                <div className="license-specs">
                  <div className="license-spec-row">
                    <span>Edad mínima</span>
                    <strong>{license.minAge}</strong>
                  </div>
                  <div className="license-spec-row">
                    <span>Pruebas</span>
                    <strong style={{ textAlign: 'right' }}>{license.exams}</strong>
                  </div>
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
                  {license.highlight}
                </p>

                <button
                  type="button"
                  className="card-link"
                  onClick={() => onRequestCourseInfo(license.title)}
                >
                  Pedir precio y horarios
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
