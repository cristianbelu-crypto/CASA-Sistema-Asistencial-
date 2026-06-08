// SitioWeb · Affiliation form + Contact screens.

function AfiliacionForm({ onSubmit }) {
  const [done, setDone] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    onSubmit && onSubmit();
  };
  return (
    <div style={afStyles.grid}>
      <div>
        <h2 style={afStyles.subH}>Pasos para afiliarte</h2>
        <ol style={afStyles.steps}>
          {[
            { t: 'Completá el formulario', d: 'Tus datos básicos + plan de interés.' },
            { t: 'Adjuntá la documentación', d: 'DNI, matrícula profesional y constancia AFIP.' },
            { t: 'Te contactamos', d: 'En 48hs hábiles validamos y te asignamos un asesor.' },
            { t: 'Activación', d: 'Recibís tu credencial digital y empezás a usar el plan.' },
          ].map((s, i) => (
            <li key={i} style={afStyles.step}>
              <span style={afStyles.stepNum}>{i + 1}</span>
              <div>
                <h3 style={afStyles.stepTitle}>{s.t}</h3>
                <p style={afStyles.stepDesc}>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div>
        {done ? (
          <div style={afStyles.success}>
            <div style={afStyles.successIcon}>✓</div>
            <h3 style={afStyles.successTitle}>¡Gracias!</h3>
            <p style={afStyles.successText}>Recibimos tus datos. Un asesor te va a contactar dentro de las próximas 48hs hábiles.</p>
          </div>
        ) : (
          <form onSubmit={submit} style={afStyles.formCard}>
            <h3 style={afStyles.formTitle}>Solicitud de afiliación</h3>
            <div style={afStyles.row}>
              <div style={afStyles.fld}><label style={afStyles.lbl}>Nombre</label><input style={afStyles.input} required /></div>
              <div style={afStyles.fld}><label style={afStyles.lbl}>Apellido</label><input style={afStyles.input} required /></div>
            </div>
            <div style={afStyles.row}>
              <div style={afStyles.fld}><label style={afStyles.lbl}>DNI</label><input style={afStyles.input} required /></div>
              <div style={afStyles.fld}><label style={afStyles.lbl}>Matrícula</label><input style={afStyles.input} placeholder="Ej. 12345 — La Plata" required /></div>
            </div>
            <div style={afStyles.fld}><label style={afStyles.lbl}>Email</label><input type="email" style={afStyles.input} required /></div>
            <div style={afStyles.fld}><label style={afStyles.lbl}>Teléfono</label><input style={afStyles.input} required /></div>
            <div style={afStyles.fld}>
              <label style={afStyles.lbl}>Plan de interés</label>
              <select style={afStyles.input} required>
                <option>PLUS — Completo</option>
                <option>MED — Médico</option>
                <option>BAS — Básico</option>
                <option>Integral</option>
                <option>Joven</option>
                <option>Jubilados</option>
              </select>
            </div>
            <label style={afStyles.check}>
              <input type="checkbox" required style={{ width: 'auto', marginTop: 3 }} />
              <span>Acepto las condiciones y política de privacidad de CASA.</span>
            </label>
            <button type="submit" style={afStyles.submit}>Enviar solicitud</button>
          </form>
        )}
      </div>
    </div>
  );
}

function ContactBlock() {
  return (
    <div style={afStyles.grid}>
      <div style={afStyles.contactCard}>
        <h3 style={afStyles.contactTitle}>Información de contacto</h3>
        {[
          { ic: '☎', lbl: 'Teléfono', v: '(0221) 439-3939' },
          { ic: '✉', lbl: 'Email', v: 'infocasa@cajaabogados.org.ar' },
          { ic: '📍', lbl: 'Dirección', v: 'Av. 13 N° 821/29 — 1900 La Plata, Buenos Aires' },
          { ic: '🕗', lbl: 'Horarios', v: 'Lunes a Viernes 8:00 – 17:00hs' },
        ].map((c, i) => (
          <div key={i} style={afStyles.contactRow}>
            <div style={afStyles.contactIco}>{c.ic}</div>
            <div>
              <div style={afStyles.contactLbl}>{c.lbl}</div>
              <div style={afStyles.contactVal}>{c.v}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={afStyles.formCard}>
        <h3 style={afStyles.formTitle}>Escribinos</h3>
        <div style={afStyles.fld}><label style={afStyles.lbl}>Nombre</label><input style={afStyles.input} /></div>
        <div style={afStyles.fld}><label style={afStyles.lbl}>Email</label><input type="email" style={afStyles.input} /></div>
        <div style={afStyles.fld}><label style={afStyles.lbl}>Asunto</label>
          <select style={afStyles.input}>
            <option>Consulta general</option>
            <option>Reclamo</option>
            <option>Asistencia con la cartilla</option>
            <option>Reintegros</option>
          </select>
        </div>
        <div style={afStyles.fld}><label style={afStyles.lbl}>Mensaje</label>
          <textarea style={{ ...afStyles.input, minHeight: 110, resize: 'vertical', fontFamily: 'Inter, sans-serif' }}></textarea>
        </div>
        <button type="button" style={afStyles.submit}>Enviar mensaje</button>
      </div>
    </div>
  );
}

const afStyles = {
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' },
  subH: { fontFamily: 'Poppins, sans-serif', fontSize: 22, fontWeight: 800, color: '#0B2C4A', margin: '0 0 24px', letterSpacing: '-0.3px' },
  steps: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24 },
  step: { display: 'flex', gap: 18, alignItems: 'flex-start' },
  stepNum: {
    flexShrink: 0, width: 44, height: 44, borderRadius: '50%',
    background: '#0B2C4A', color: 'white', fontSize: 18, fontWeight: 800,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(11,44,74,0.3)', fontFamily: 'Inter, sans-serif',
  },
  stepTitle: { fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 700, color: '#0B2C4A', margin: '0 0 4px' },
  stepDesc: { fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6b7280', lineHeight: 1.6, margin: 0 },

  formCard: { background: 'white', borderRadius: 12, padding: 32, boxShadow: '0 2px 8px rgba(11,44,74,0.08)' },
  formTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 22, fontWeight: 800, color: '#0B2C4A', margin: '0 0 20px', letterSpacing: '-0.3px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  fld: { marginBottom: 16 },
  lbl: { display: 'block', marginBottom: 6, fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#1A202C' },
  input: {
    width: '100%', padding: '11px 14px',
    border: '1.5px solid #D1D5DB', borderRadius: 8,
    fontSize: 15, fontFamily: 'Inter, sans-serif', color: '#1A202C',
    background: 'white', outline: 'none', boxSizing: 'border-box',
  },
  check: { display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: '#6b7280', margin: '6px 0 16px', fontFamily: 'Inter, sans-serif' },
  submit: {
    display: 'block', width: '100%',
    background: '#0B2C4A', color: 'white',
    padding: '14px', border: 'none', borderRadius: 50,
    fontSize: 15, fontWeight: 700, cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
  },

  success: { background: 'white', borderRadius: 12, padding: '48px 32px', textAlign: 'center', boxShadow: '0 2px 8px rgba(11,44,74,0.08)' },
  successIcon: {
    width: 72, height: 72, borderRadius: '50%',
    background: '#D5F4E6', color: '#16A085', fontSize: 32, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 20px', fontFamily: 'Inter, sans-serif',
  },
  successTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 24, color: '#0B2C4A', margin: '0 0 12px', fontWeight: 800 },
  successText: { fontFamily: 'Inter, sans-serif', color: '#6b7280', fontSize: 15, lineHeight: 1.6, margin: 0 },

  contactCard: { background: 'white', borderRadius: 12, padding: 32, boxShadow: '0 2px 8px rgba(11,44,74,0.08)' },
  contactTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 20, color: '#0B2C4A', fontWeight: 800, margin: '0 0 22px', paddingBottom: 14, borderBottom: '1px solid #D1D5DB' },
  contactRow: { display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' },
  contactIco: {
    width: 44, height: 44, borderRadius: '50%',
    background: '#E3EDF7', color: '#0B2C4A',
    fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  contactLbl: { fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  contactVal: { fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A202C' },
};

window.AfiliacionForm = AfiliacionForm;
window.ContactBlock = ContactBlock;
