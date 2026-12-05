import { ExternalLink, Smartphone, ClipboardCheck, Shield, ArrowRight } from 'lucide-react';

export default function StudentsPage({ onNavigate }) {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-eyebrow">Herramientas para alumnos</span>
          <h1>Zona Alumnos</h1>
          <p>
            Consulta tus notas oficiales de examen en la DGT, refuerza tus test desde casa con nuestra app propia y resuelve dudas rápidas sobre tu examen.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container">
          <div className="grid-2">
            {/* NOTAS DE EXAMEN DGT */}
            <article className="card" style={{ padding: '32px' }}>
              <div className="card-icon">
                <ClipboardCheck size={22} />
              </div>
              <h2 className="card-title" style={{ fontSize: '1.45rem' }}>
                Consultar notas oficiales DGT
              </h2>
              <p className="card-text">
                Consulta las calificaciones de tus exámenes teóricos y prácticos directamente en la Sede Electrónica oficial de la Dirección General de Tráfico. Las notas permanecen publicadas durante 15 días.
              </p>

              <div
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 18px',
                  marginBottom: '22px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Datos que necesitarás tener a mano:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>NIF / NIE del alumno</li>
                  <li>Fecha de nacimiento</li>
                  <li>Fecha del examen y clase de permiso (B, A2, C, D, ADR...)</li>
                </ul>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                <Shield size={15} />
                <span>Por tu privacidad, esta web no recopila ni almacena tu NIF ni tus notas.</span>
              </div>

              <a
                href="https://sedeclave.dgt.gob.es/WEB_NOTP_CONSULTA/consultaNota.faces"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: 'fit-content' }}
              >
                Ir a consulta oficial DGT
                <ExternalLink size={16} />
              </a>
            </article>

            {/* APP DE TEST PROPIA */}
            <article className="card" style={{ padding: '32px' }}>
              <div className="card-icon card-icon-navy">
                <Smartphone size={22} />
              </div>
              <h2 className="card-title" style={{ fontSize: '1.45rem' }}>
                App propia de test para casa
              </h2>
              <p className="card-text">
                Todos nuestros alumnos disponen de acceso a nuestra aplicación propia para Android y Windows. Las preguntas están seleccionadas y actualizadas directamente por nuestros profesores para que no pierdas el tiempo con test obsoletos.
              </p>

              <div
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 18px',
                  marginBottom: '22px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px' }}>
                  ¿Cómo activar tu usuario?
                </strong>
                <p style={{ margin: 0 }}>
                  Pide tus claves de acceso en la recepción de cualquiera de nuestros 19 centros o solicítalas al matricularte. Si necesitas ayuda para instalarla, te la configuramos en el aula.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-navy"
                style={{ width: 'fit-content' }}
                onClick={() => onNavigate('contacto')}
              >
                Solicitar acceso o soporte
                <ArrowRight size={16} />
              </button>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
