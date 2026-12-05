import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { CENTERS, CENTRAL_CONTACT, getTelHref } from '../data/centers';

const INTEREST_OPTIONS = [
  'Permiso B — Coche',
  'Curso Intensivo en Gandia',
  'Prueba de nivel gratuita',
  'Permiso Moto (AM / A1 / A2 / A)',
  'Camión / Tráiler (C1 / C / C+E)',
  'Autobús (D1 / D)',
  'CAP Inicial o Renovación',
  'ADR Mercancías Peligrosas',
  'Operador de Carretillas',
  'Competencia de Transportista',
  'Otra consulta',
];

export default function ContactPage({ prefill }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    centerId: prefill?.centerId || 'gandia-central',
    interest: prefill?.interest || 'Permiso B — Coche',
    language: 'Español',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        centerId: prefill.centerId || prev.centerId,
        interest: prefill.interest || prev.interest,
      }));
      setSubmitted(false);
    }
  }, [prefill]);

  const selectedCenter = CENTERS.find((c) => c.id === form.centerId) || CENTERS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hola, me gustaría recibir información sobre "${form.interest}" en el centro ${selectedCenter.name}.`
  );

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Atención directa</span>
          <h1>Contacto y Matrícula</h1>
          <p>
            Elige el centro que te queda más cerca y el permiso o curso que te interesa. Te llamamos o te respondemos por WhatsApp o email sin compromiso.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container">
          <div className="contact-grid">
            {/* FORMULARIO */}
            <div className="form-card">
              {submitted ? (
                <div className="alert-success" role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', fontWeight: 700, fontSize: '1.05rem' }}>
                    <CheckCircle2 size={22} />
                    <span>Solicitud recibida correctamente</span>
                  </div>
                  <p style={{ marginBottom: '14px' }}>
                    Gracias, <strong>{form.name}</strong>. Hemos registrado tu consulta sobre{' '}
                    <strong>{form.interest}</strong> para el centro{' '}
                    <strong>{selectedCenter.name}</strong>. Te contactaremos pronto en el{' '}
                    <strong>{form.phone}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      Nombre completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="input"
                      placeholder="Tu nombre y apellidos"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-phone" className="field-label">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      className="input"
                      placeholder="Ej. 600 123 456"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-email" className="field-label">
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="input"
                      placeholder="tu@email.com (opcional)"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-language" className="field-label">
                      Idioma preferido
                    </label>
                    <select
                      id="contact-language"
                      className="select"
                      value={form.language}
                      onChange={(e) => setForm({ ...form, language: e.target.value })}
                    >
                      <option value="Español">Español</option>
                      <option value="Valenciano">Valenciano</option>
                      <option value="Chino">Chino (中文)</option>
                      <option value="Urdu / Pakistaní">Urdu / Pakistaní</option>
                      <option value="Francés">Francés</option>
                      <option value="Inglés">Inglés</option>
                    </select>
                  </div>

                  <div className="field-group form-full">
                    <label htmlFor="contact-center" className="field-label">
                      Centro preferido *
                    </label>
                    <select
                      id="contact-center"
                      className="select"
                      value={form.centerId}
                      onChange={(e) => setForm({ ...form, centerId: e.target.value })}
                    >
                      {CENTERS.map((center) => (
                        <option key={center.id} value={center.id}>
                          {center.comarca} — {center.name} ({center.address})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group form-full">
                    <label htmlFor="contact-interest" className="field-label">
                      ¿Qué permiso o curso te interesa? *
                    </label>
                    <select
                      id="contact-interest"
                      className="select"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    >
                      {!INTEREST_OPTIONS.includes(form.interest) && (
                        <option value={form.interest}>{form.interest}</option>
                      )}
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group form-full">
                    <label htmlFor="contact-message" className="field-label">
                      Mensaje o dudas adicionales
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      className="textarea"
                      placeholder="Cuéntanos tu horario disponible, si vienes de fuera para el intensivo o cualquier duda..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <div className="form-full" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                    <button id="contact-submit-btn" type="submit" className="btn btn-primary btn-lg">
                      <Send size={16} />
                      Enviar solicitud
                    </button>
                    <a
                      href={`https://wa.me/${CENTRAL_CONTACT.whatsappNumber}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-lg"
                    >
                      <MessageCircle size={17} />
                      Escribir por WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* INFORMACIÓN DIRECTA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="card">
                <span className="section-eyebrow">Central de Información</span>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '16px' }}>
                  Sede Central — Gandia
                </h2>
                <div className="center-meta" style={{ gap: '12px' }}>
                  <div className="center-meta-row">
                    <MapPin size={17} />
                    <span>{CENTRAL_CONTACT.address}</span>
                  </div>
                  <div className="center-meta-row">
                    <Phone size={17} />
                    <span>
                      <a href={getTelHref(CENTRAL_CONTACT.phoneFixed)} style={{ fontWeight: 600 }}>
                        {CENTRAL_CONTACT.phoneFixed}
                      </a>
                      {' · '}
                      <a href={getTelHref(CENTRAL_CONTACT.phoneMobile)} style={{ fontWeight: 600 }}>
                        {CENTRAL_CONTACT.phoneMobile}
                      </a>
                    </span>
                  </div>
                  <div className="center-meta-row">
                    <Mail size={17} />
                    <a href={`mailto:${CENTRAL_CONTACT.email}`}>{CENTRAL_CONTACT.email}</a>
                  </div>
                </div>
              </div>

              <div className="card" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'transparent' }}>
                <span className="section-eyebrow">Centro seleccionado</span>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '10px' }}>{selectedCenter.name}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  {selectedCenter.address}, {selectedCenter.postalCode} {selectedCenter.town}
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  <strong>Horario:</strong> {selectedCenter.hours}
                </p>
                <a href={getTelHref(selectedCenter.phone)} className="btn btn-navy btn-sm" style={{ width: 'fit-content' }}>
                  <Phone size={14} />
                  Llamar a este centro: {selectedCenter.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
