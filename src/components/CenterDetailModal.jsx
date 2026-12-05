import { X, MapPin, Phone, Clock, Mail, ExternalLink, MessageSquare, Star } from 'lucide-react';
import { getGoogleMapsUrl, getTelHref } from '../data/centers';

export default function CenterDetailModal({ center, nearbyCenters, onClose, onSelectCenter, onRequestInfo }) {
  if (!center) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="center-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          id="close-center-modal"
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar ficha del centro"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '6px', paddingRight: '36px' }}>
          <div className="center-comarca" style={{ marginBottom: 0 }}>
            {center.comarca} · {center.province}
          </div>
          {center.rating && (
            <span className="rating-pill">
              <Star size={12} fill="currentColor" />
              {center.rating.toFixed(1)} ({center.reviewsCount} reseñas)
            </span>
          )}
        </div>
        <h2 id="center-modal-title" style={{ fontSize: '1.6rem', marginBottom: '12px', paddingRight: '36px' }}>
          {center.name}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.96rem' }}>
          {center.summary}
        </p>

        <div className="tag-list" style={{ marginBottom: '22px' }}>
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

        <div
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '22px',
          }}
        >
          <div className="center-meta-row">
            <MapPin size={17} />
            <span>
              <strong>Dirección:</strong> {center.address}, {center.postalCode} {center.town}
            </span>
          </div>
          <div className="center-meta-row">
            <Clock size={17} />
            <span>
              <strong>Horario:</strong> {center.hours}
            </span>
          </div>
          <div className="center-meta-row">
            <Phone size={17} />
            <span>
              <strong>Teléfono:</strong>{' '}
              <a href={getTelHref(center.phone)} style={{ textDecoration: 'underline', fontWeight: 600 }}>
                {center.phone}
              </a>
              {center.mobile && (
                <>
                  {' · '}
                  <a href={getTelHref(center.mobile)} style={{ textDecoration: 'underline', fontWeight: 600 }}>
                    {center.mobile}
                  </a>
                </>
              )}
            </span>
          </div>
          <div className="center-meta-row">
            <Mail size={17} />
            <span>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${center.email}`} style={{ textDecoration: 'underline' }}>
                {center.email}
              </a>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: nearbyCenters.length ? '24px' : '0' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => onRequestInfo(center)}
          >
            <MessageSquare size={16} />
            Pedir información en este centro
          </button>
          <a
            href={getGoogleMapsUrl(center)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <ExternalLink size={16} />
            Cómo llegar
          </a>
        </div>

        {nearbyCenters.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '18px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
              Otros centros en {center.comarca}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {nearbyCenters.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  className="filter-tab"
                  onClick={() => onSelectCenter(other)}
                >
                  {other.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
