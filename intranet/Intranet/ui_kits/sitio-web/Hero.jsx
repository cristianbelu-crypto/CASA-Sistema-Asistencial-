// SitioWeb · Hero — navy gradient with eyebrow + display title + stats + frosted cards
// Mirrors the original homepage hero pattern from sitio-web/css/styles.css §6.

function Hero({ onCTA }) {
  return (
    <section style={heroStyles.section}>
      <div style={heroStyles.blob1} />
      <div style={heroStyles.blob2} />
      <div style={heroStyles.container}>
        <div style={heroStyles.content}>
          <span style={heroStyles.eyebrow}>Cobertura para abogados bonaerenses</span>
          <h1 style={heroStyles.title}>Una cobertura<br />pensada para vos</h1>
          <p style={heroStyles.subtitle}>
            Más de cuatro décadas cuidando la salud de la abogacía de la
            Provincia de Buenos Aires con planes médicos integrales, asistencia
            de emergencias y servicios exclusivos.
          </p>
          <div style={heroStyles.actions}>
            <a href="#" onClick={(e) => { e.preventDefault(); onCTA && onCTA('planes'); }} style={heroStyles.btnPrimary}>Ver Planes y Coberturas</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onCTA && onCTA('afiliacion'); }} style={heroStyles.btnOutline}>Quiero afiliarme</a>
          </div>
          <div style={heroStyles.stats}>
            <Stat num="+45" label="Años de trayectoria" />
            <Stat num="+4" label="Planes disponibles" />
            <Stat num="24hs" label="Asistencia de emergencias" />
          </div>
        </div>
        <div style={heroStyles.visual}>
          <FrostedCard icon="♥" title="Cobertura integral" desc="Médicos, especialistas, internación y más" />
          <FrostedCard icon="📱" title="Telemedicina" desc="Consultas médicas desde donde estés" />
          <FrostedCard icon="✈" title="Asistencia al viajero" desc="Cobertura en el país y el exterior" />
        </div>
      </div>
    </section>
  );
}

function Stat({ num, label }) {
  return (
    <div>
      <span style={heroStyles.statNum}>{num}</span>
      <span style={heroStyles.statLabel}>{label}</span>
    </div>
  );
}

function FrostedCard({ icon, title, desc }) {
  return (
    <div style={heroStyles.fcard}>
      <div style={heroStyles.fcardIcon}>{icon}</div>
      <div style={heroStyles.fcardTitle}>{title}</div>
      <div style={heroStyles.fcardDesc}>{desc}</div>
    </div>
  );
}

const heroStyles = {
  section: {
    position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(135deg, #0B2C4A 0%, #071E33 55%, #051A28 100%)',
    color: 'white',
    padding: '80px 0 70px',
  },
  blob1: {
    position: 'absolute',
    width: 600, height: 600, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
    top: -200, right: -150, pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute',
    width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(22,160,133,0.10) 0%, transparent 70%)',
    bottom: -100, left: '10%', pointerEvents: 'none',
  },
  container: {
    position: 'relative', zIndex: 2,
    maxWidth: 1280, margin: '0 auto', padding: '0 24px',
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center',
  },
  content: {},
  eyebrow: {
    display: 'inline-block',
    background: 'rgba(22,160,133,0.2)',
    backdropFilter: 'blur(10px)',
    padding: '6px 16px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600,
    letterSpacing: 1, textTransform: 'uppercase',
    border: '1px solid rgba(22,160,133,0.4)',
    color: '#D5F4E6', marginBottom: 24,
  },
  title: {
    fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
    fontWeight: 900, lineHeight: 1.1, margin: '0 0 24px',
    letterSpacing: '-1px',
  },
  subtitle: {
    fontFamily: 'Inter, sans-serif', fontSize: 17,
    opacity: 0.92, lineHeight: 1.75, margin: '0 0 36px',
    maxWidth: 500,
  },
  actions: { display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40 },
  btnPrimary: {
    background: 'white', color: '#0B2C4A',
    padding: '14px 32px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700,
    textDecoration: 'none',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
  },
  btnOutline: {
    background: 'transparent', color: 'white',
    border: '2px solid rgba(255,255,255,0.7)',
    padding: '12px 30px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700,
    textDecoration: 'none',
  },
  stats: {
    display: 'flex', gap: 40, marginTop: 40,
    paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.15)',
    flexWrap: 'wrap',
  },
  statNum: {
    display: 'block',
    fontFamily: 'Poppins, sans-serif', fontSize: 38, fontWeight: 900,
    lineHeight: 1, letterSpacing: '-0.5px',
  },
  statLabel: {
    fontFamily: 'Inter, sans-serif', fontSize: 11,
    opacity: 0.8, marginTop: 8,
    textTransform: 'uppercase', letterSpacing: 0.5, display: 'block',
  },
  visual: { display: 'flex', flexDirection: 'column', gap: 14 },
  fcard: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: 16,
    padding: '22px 28px',
    color: 'white',
  },
  fcardIcon: { fontSize: 26, marginBottom: 8 },
  fcardTitle: { fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 4, letterSpacing: '-0.2px' },
  fcardDesc: { fontFamily: 'Inter, sans-serif', fontSize: 13, opacity: 0.78, lineHeight: 1.6 },
};

window.Hero = Hero;
