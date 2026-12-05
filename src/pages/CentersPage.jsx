import { useMemo, useState, useEffect } from 'react';
import { Search, MapPin, Phone, Clock, ExternalLink, Info, Star } from 'lucide-react';
import {
  CENTERS,
  COMARCAS,
  SERVICE_FILTERS,
  getGoogleMapsUrl,
  getTelHref,
} from '../data/centers';
import CenterDetailModal from '../components/CenterDetailModal';

export default function CentersPage({ initialFilter, onRequestCenterInfo }) {
  const [searchQuery, setSearchQuery] = useState(initialFilter?.query || '');
  const [selectedComarca, setSelectedComarca] = useState(initialFilter?.comarca || 'todos');
  const [selectedServices, setSelectedServices] = useState([]);
  const [activeCenter, setActiveCenter] = useState(null);

  useEffect(() => {
    if (initialFilter) {
      if (initialFilter.query !== undefined) setSearchQuery(initialFilter.query);
      if (initialFilter.comarca) setSelectedComarca(initialFilter.comarca);
    }
  }, [initialFilter]);

  const toggleService = (serviceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((s) => s !== serviceId) : [...prev, serviceId]
    );
  };

  const comarcaCounts = useMemo(() => {
    const counts = { todos: CENTERS.length };
    CENTERS.forEach((c) => {
      counts[c.comarca] = (counts[c.comarca] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CENTERS.filter((center) => {
      const matchesComarca = selectedComarca === 'todos' || center.comarca === selectedComarca;
      const matchesServices =
        selectedServices.length === 0 ||
        selectedServices.every((srv) => center.services.includes(srv));
      const matchesQuery =
        !q ||
        center.name.toLowerCase().includes(q) ||
        center.town.toLowerCase().includes(q) ||
        center.address.toLowerCase().includes(q) ||
        center.comarca.toLowerCase().includes(q) ||
        center.postalCode.includes(q) ||
        center.services.some((s) => s.toLowerCase().includes(q));

      return matchesComarca && matchesServices && matchesQuery;
    });
  }, [searchQuery, selectedComarca, selectedServices]);

  const nearbyCenters = useMemo(() => {
    if (!activeCenter) return [];
    return CENTERS.filter(
      (c) => c.comarca === activeCenter.comarca && c.id !== activeCenter.id
    );
  }, [activeCenter]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedComarca('todos');
    setSelectedServices([]);
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Red Comunitat Valenciana</span>
          <h1>Nuestros {CENTERS.length} Centros</h1>
          <p>
            Encuentra tu autoescuela más cercana en segundos. Todas las direcciones, horarios y teléfonos están unificados y verificados en un único directorio.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '36px' }}>
        <div className="container">
          {/* BARRA DE FILTROS */}
          <div className="filters-bar">
            <div className="filters-top">
              <div className="input-with-icon">
                <Search size={17} />
                <input
                  id="centers-search-input"
                  type="text"
                  className="input"
                  placeholder="Buscar por localidad, calle, código postal o servicio (ej. Alzira, CAP, Dénia...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Mostrando <strong>{filteredCenters.length}</strong> de {CENTERS.length} centros
              </div>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filtrar por comarca">
              {COMARCAS.map((comarca) => (
                <button
                  key={comarca.id}
                  id={`comarca-tab-${comarca.id.toLowerCase().replace(/\s+/g, '-')}`}
                  type="button"
                  role="tab"
                  aria-selected={selectedComarca === comarca.id}
                  className={`filter-tab ${selectedComarca === comarca.id ? 'active' : ''}`}
                  onClick={() => setSelectedComarca(comarca.id)}
                >
                  {comarca.label} ({comarcaCounts[comarca.id] || 0})
                </button>
              ))}
            </div>

            <div className="service-toggles">
              <span className="service-toggle-label">Filtrar por servicio:</span>
              {SERVICE_FILTERS.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  className={`service-pill ${selectedServices.includes(srv.id) ? 'active' : ''}`}
                  onClick={() => toggleService(srv.id)}
                >
                  {srv.label}
                </button>
              ))}
              {(searchQuery || selectedComarca !== 'todos' || selectedServices.length > 0) && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ marginLeft: 'auto', color: 'var(--accent)' }}
                  onClick={clearFilters}
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>

          {/* RESULTADOS */}
          {filteredCenters.length === 0 ? (
            <div
              className="card"
              style={{ textAlign: 'center', padding: '56px 24px', alignItems: 'center' }}
            >
              <h2 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                No encontramos centros con esos filtros
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Prueba quitando alguno de los filtros de servicio o buscando otra población cercana.
              </p>
              <button type="button" className="btn btn-navy" onClick={clearFilters}>
                Ver los {CENTERS.length} centros
              </button>
            </div>
          ) : (
            <div className="centers-grid">
              {filteredCenters.map((center) => (
                <article key={center.id} className="center-card">
                  <div className="center-card-head">
                    <div>
                      <div className="center-comarca">
                        {center.comarca} · {center.town}
                      </div>
                      <h2 className="center-name">{center.name}</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                      {center.isHQ && <span className="tag tag-intensivo">Sede Central</span>}
                      {center.rating && (
                        <span className="rating-pill" title={`${center.rating} de 5 en Google (${center.reviewsCount} reseñas)`}>
                          <Star size={12} fill="currentColor" />
                          {center.rating.toFixed(1)} ({center.reviewsCount})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="center-meta">
                    <div className="center-meta-row">
                      <MapPin size={16} />
                      <span>
                        {center.address}, {center.postalCode} {center.town}
                      </span>
                    </div>
                    <div className="center-meta-row">
                      <Clock size={16} />
                      <span>{center.hours}</span>
                    </div>
                    <div className="center-meta-row">
                      <Phone size={16} />
                      <a
                        href={getTelHref(center.phone)}
                        style={{ fontWeight: 600, color: 'var(--text-primary)' }}
                      >
                        {center.phone}
                        {center.mobile ? ` · ${center.mobile}` : ''}
                      </a>
                    </div>
                  </div>

                  <div className="tag-list">
                    {center.services.map((service) => (
                      <span
                        key={service}
                        className={`tag ${
                          service === 'Centro CAP'
                            ? 'tag-cap'
                            : service === 'Intensivos Idiomas'
                            ? 'tag-intensivo'
                            : ''
                        }`}
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  <div className="center-card-actions">
                    <button
                      id={`center-detail-btn-${center.id}`}
                      type="button"
                      className="btn btn-navy btn-sm"
                      onClick={() => setActiveCenter(center)}
                    >
                      <Info size={15} />
                      Ver ficha
                    </button>
                    <a
                      href={getGoogleMapsUrl(center)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={15} />
                      Mapa
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CenterDetailModal
        center={activeCenter}
        nearbyCenters={nearbyCenters}
        onClose={() => setActiveCenter(null)}
        onSelectCenter={(nextCenter) => setActiveCenter(nextCenter)}
        onRequestInfo={(center) => {
          setActiveCenter(null);
          onRequestCenterInfo(center);
        }}
      />
    </div>
  );
}
