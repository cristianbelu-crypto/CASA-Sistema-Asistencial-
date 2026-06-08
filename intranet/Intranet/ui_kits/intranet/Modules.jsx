// Intranet · Hero band + Module grid (Módulos de Acción) + shared SectionTitle.

function SectionTitle({ children, note }) {
  return (
    <div style={ihStyles.secTitleRow}>
      <p style={ihStyles.secTitle}>{children}</p>
      {note && <span style={ihStyles.secNote}>{note}</span>}
    </div>
  );
}

function IntranetHero() {
  return (
    <section style={ihStyles.hero}>
      <div style={ihStyles.heroBlob} />
      <div style={ihStyles.heroContent}>
        <span style={ihStyles.heroEyebrow}>Portal interno · Acceso para personal</span>
        <h2 style={ihStyles.heroTitle}>Centro de recursos del Sistema Asistencial</h2>
        <p style={ihStyles.heroText}>
          Fichas de planes, guía de copagos, valores de reintegro, protocolos médicos
          y directorio interno — todo en un solo lugar, siempre actualizado.
        </p>
        <div style={ihStyles.heroMeta}>
          <span style={ihStyles.heroBadge}><span style={ihStyles.dot} />Datos vigentes · Mayo 2026</span>
          <span style={ihStyles.heroMetaItem}>6 módulos activos</span>
        </div>
      </div>
      <div style={ihStyles.heroCard}>
        <img src="../../assets/photos/casa-edificio.jpg" alt="CASA" style={ihStyles.heroImg}
             onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      </div>
    </section>
  );
}

const MODULES = [
  { id: 'planes', icon: '📋', tone: 'az', name: 'Planes Comercializables', desc: 'Fichas comparativas de Origen, Origen+ y CASA PLUS', tags: [['Origen','az'],['Origen+','az'],['CASA PLUS','vd']], foot: '⏱ Abr. 2026', cta: 'Ver planes →' },
  { id: 'copagos', icon: '💊', tone: 'nr', name: 'Guía de Copagos', desc: 'Matriz por grupos · 5 planes · Buscador integrado', tags: [['5 grupos','nr'],['Vigencia May. 2026','nr']], badge: 'Mayo 2026', cta: 'Ver matriz →' },
  { id: 'reintegros', icon: '💰', tone: 'vd', name: 'Valores de Reintegro', desc: 'Médicos y Odontológicos · Mayo 2026', tags: [['Médicos','vd'],['Odontológicos','vd'],['Todos los planes','vd']], badge: 'Mayo 2026', cta: 'Ver reintegros →' },
  { id: 'gestion', icon: '📁', tone: 'vi', name: 'Gestión Administrativa', desc: 'Afiliaciones, Bajas · Formularios 11/2 y 107/8', tags: [['Afiliaciones','vi'],['Bajas','vi'],['Form. 11/2','gr']], foot: '📎 Formularios', cta: 'Ver flujos →' },
  { id: 'protocolos', icon: '🏥', tone: 'rd', name: 'Protocolos Médicos', desc: 'Protocolos de autorización · 12 documentos', tags: [['Alta Complejidad','rd'],['Autorizaciones','gr']], foot: '🤖 NotebookLM', cta: 'Ver protocolos →' },
  { id: 'directorio', icon: '📞', tone: 'gr', name: 'Directorio Interno', desc: 'Contactos de Sede Central y Delegaciones', tags: [['Sede Central','gr'],['Delegaciones','gr']], foot: '👥 6 contactos', cta: 'Ver directorio →' },
];

function ModuleGrid({ onOpen }) {
  return (
    <div style={ihStyles.modGrid}>
      {MODULES.map(m => (
        <div key={m.id} style={ihStyles.modCard}
             onClick={() => onOpen && onOpen(m.id)}
             onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(26,58,107,0.16)'; e.currentTarget.style.borderColor = '#2356A8'; }}
             onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,58,107,0.09)'; e.currentTarget.style.borderColor = '#D8DEE9'; }}>
          <div style={ihStyles.modHead}>
            <div style={{ ...ihStyles.modIcon, ...iconTone(m.tone) }}>{m.icon}</div>
            <div>
              <div style={ihStyles.modName}>{m.name}</div>
              <div style={ihStyles.modDesc}>{m.desc}</div>
            </div>
          </div>
          <div style={ihStyles.modTags}>
            {m.tags.map((t, i) => <span key={i} style={{ ...ihStyles.tag, ...tagTone(t[1]) }}>{t[0]}</span>)}
          </div>
          <div style={ihStyles.modFoot}>
            {m.badge
              ? <span style={ihStyles.gsBadge}><span style={ihStyles.gsDot} />{m.badge}</span>
              : <span style={ihStyles.modUpd}>{m.foot}</span>}
            <span style={ihStyles.modCta}>{m.cta}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function iconTone(t) {
  const map = {
    az: { background: '#EAF0FB', color: '#2356A8' },
    vd: { background: '#E5F5F0', color: '#1D7A5F' },
    nr: { background: '#FDF0E6', color: '#E07B30' },
    vi: { background: '#F0EBF8', color: '#6B4DA6' },
    rd: { background: '#FDECEA', color: '#C0392B' },
    gr: { background: '#F0F2F7', color: '#5A6478' },
  };
  return map[t] || map.gr;
}
function tagTone(t) {
  const map = {
    az: { background: '#EAF0FB', color: '#2356A8' },
    vd: { background: '#E5F5F0', color: '#1D7A5F' },
    nr: { background: '#FDF0E6', color: '#E07B30' },
    vi: { background: '#F0EBF8', color: '#6B4DA6' },
    rd: { background: '#FDECEA', color: '#C0392B' },
    gr: { background: '#F0F2F7', color: '#5A6478' },
  };
  return map[t] || map.gr;
}

const ihStyles = {
  secTitleRow: { display: 'flex', alignItems: 'baseline', gap: 12, margin: '0 0 16px' },
  secTitle: { fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: '#1A3A6B', margin: 0 },
  secNote: { fontSize: 12, color: '#5A6478' },

  hero: {
    position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(135deg, #1A3A6B 0%, #17345E 100%)',
    color: 'white', borderRadius: 12,
    padding: '28px 32px', marginBottom: 28,
    display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28, alignItems: 'center',
  },
  heroBlob: {
    position: 'absolute', width: 300, height: 300, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%)',
    top: -120, right: -60, pointerEvents: 'none',
  },
  heroContent: { position: 'relative', zIndex: 2 },
  heroEyebrow: {
    display: 'inline-block', fontSize: 10, fontWeight: 600,
    textTransform: 'uppercase', letterSpacing: 1.2,
    background: 'rgba(255,255,255,0.12)', padding: '4px 12px',
    borderRadius: 20, marginBottom: 12, color: 'rgba(255,255,255,0.9)',
  },
  heroTitle: { fontSize: 24, fontWeight: 700, margin: '0 0 8px', lineHeight: 1.2 },
  heroText: { fontSize: 13, opacity: 0.85, lineHeight: 1.6, margin: '0 0 16px', maxWidth: 480 },
  heroMeta: { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' },
  heroBadge: {
    display: 'inline-flex', alignItems: 'center', gap: 7,
    fontSize: 12, fontWeight: 600,
    background: 'rgba(29,122,95,0.25)', border: '1px solid rgba(29,122,95,0.5)',
    padding: '5px 12px', borderRadius: 20,
  },
  dot: { width: 8, height: 8, borderRadius: '50%', background: '#3ddc97', boxShadow: '0 0 0 0 rgba(61,220,151,0.6)', animation: 'pulse 2s infinite' },
  heroMetaItem: { fontSize: 12, opacity: 0.7 },
  heroCard: { position: 'relative', zIndex: 2, borderRadius: 10, overflow: 'hidden', height: 130, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' },
  heroImg: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' },

  modGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 },
  modCard: {
    background: 'white', borderRadius: 12, border: '1px solid #D8DEE9',
    boxShadow: '0 2px 12px rgba(26,58,107,0.09)', overflow: 'hidden',
    cursor: 'pointer', transition: 'all 0.18s ease',
    display: 'flex', flexDirection: 'column',
  },
  modHead: { padding: '16px 16px 10px', display: 'flex', gap: 11, alignItems: 'flex-start' },
  modIcon: {
    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19,
  },
  modName: { fontSize: 14, fontWeight: 700, color: '#1E2535', marginBottom: 3 },
  modDesc: { fontSize: 11.5, color: '#5A6478', lineHeight: 1.45 },
  modTags: { padding: '0 16px 12px', display: 'flex', gap: 5, flexWrap: 'wrap' },
  tag: { fontSize: 10, fontWeight: 600, padding: '2px 9px', borderRadius: 20 },
  modFoot: {
    marginTop: 'auto', borderTop: '1px solid #D8DEE9',
    padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  modUpd: { fontSize: 11, color: '#5A6478' },
  modCta: { fontSize: 11.5, fontWeight: 600, color: '#2356A8' },
  gsBadge: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, color: '#1D7A5F' },
  gsDot: { width: 7, height: 7, borderRadius: '50%', background: '#1D7A5F' },
};

window.SectionTitle = SectionTitle;
window.IntranetHero = IntranetHero;
window.ModuleGrid = ModuleGrid;
window.INTRANET_MODULES = MODULES;
window.iconTone = iconTone;
window.tagTone = tagTone;
