// Intranet · Topbar (54px navy) + section tab nav + mobile-less desktop layout.

function IntranetTopbar({ current, onNav }) {
  const links = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'planes', label: 'Planes' },
    { id: 'copagos', label: 'Copagos' },
    { id: 'protocolos', label: 'Protocolos' },
    { id: 'reintegros', label: 'Reintegros' },
    { id: 'directorio', label: 'Directorio' },
  ];
  return (
    <header style={itStyles.bar}>
      <div style={itStyles.brand}>
        <div style={itStyles.logo}>CA</div>
        <div>
          <h1 style={itStyles.title}>Intranet CASA</h1>
          <small style={itStyles.sub}>Sistema Asistencial · Comunicación &amp; Estrategia Comercial</small>
        </div>
      </div>
      <nav style={itStyles.nav}>
        {links.map(l => (
          <a key={l.id} href="#"
             onClick={(e) => { e.preventDefault(); onNav(l.id); }}
             style={{ ...itStyles.navLink, ...(current === l.id ? itStyles.navLinkActive : {}) }}>
            {l.label}
          </a>
        ))}
      </nav>
      <div style={itStyles.user}>
        <div style={itStyles.avatar}>CB</div>
        <div style={itStyles.userMeta}>
          <span style={itStyles.userName}>Cristian Belu</span>
          <span style={itStyles.userRole}>Comercial &amp; Comunicación</span>
        </div>
      </div>
    </header>
  );
}

const itStyles = {
  bar: {
    position: 'sticky', top: 0, zIndex: 100,
    background: '#1A3A6B', color: 'white',
    height: 54, padding: '0 24px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  brand: { display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 },
  logo: {
    width: 34, height: 34, borderRadius: 7, background: 'white',
    color: '#1A3A6B', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, fontSize: 13, flexShrink: 0,
  },
  title: { fontSize: 15, fontWeight: 700, margin: 0, lineHeight: 1.1 },
  sub: { fontSize: 10, opacity: 0.6, display: 'block', whiteSpace: 'nowrap' },
  nav: { display: 'flex', gap: 2 },
  navLink: {
    color: 'rgba(255,255,255,0.72)', fontSize: 13,
    padding: '6px 12px', borderRadius: 6, textDecoration: 'none',
    transition: 'all 0.16s ease', cursor: 'pointer', whiteSpace: 'nowrap',
  },
  navLinkActive: { background: 'rgba(255,255,255,0.14)', color: 'white', fontWeight: 600 },
  user: { display: 'flex', alignItems: 'center', gap: 9 },
  avatar: {
    width: 30, height: 30, borderRadius: '50%', background: '#2356A8',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11, fontWeight: 700, border: '2px solid rgba(255,255,255,0.3)', flexShrink: 0,
  },
  userMeta: { display: 'flex', flexDirection: 'column', lineHeight: 1.2 },
  userName: { fontSize: 12, fontWeight: 600 },
  userRole: { fontSize: 10, opacity: 0.6 },
};

window.IntranetTopbar = IntranetTopbar;
