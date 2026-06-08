// SitioWeb · Topbar + main header with sticky nav
// Pattern: top info bar (phone/email/hours), then white sticky header with logo + pill nav + primary CTA.

function Topbar() {
  return (
    <div style={tbStyles.bar}>
      <div style={tbStyles.inner}>
        <div style={tbStyles.left}>
          <span style={tbStyles.item}>☎ (0221) 439-3939</span>
          <span style={tbStyles.item}>✉ infocasa@cajaabogados.org.ar</span>
        </div>
        <div style={tbStyles.right}>
          <span style={tbStyles.item}>Lun–Vie 8:00–17:00hs</span>
        </div>
      </div>
    </div>
  );
}

function Header({ current, onNav }) {
  const links = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'planes', label: 'Planes' },
    { id: 'cartilla', label: 'Cartilla' },
    { id: 'afiliacion', label: 'Afiliación' },
    { id: 'contacto', label: 'Contacto' },
  ];
  return (
    <header style={tbStyles.head}>
      <div style={tbStyles.headInner}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNav('inicio'); }} style={tbStyles.logo}>
          <span style={tbStyles.logoText}>CASA</span>
          <span style={tbStyles.logoSub}>Sistema de Salud</span>
        </a>
        <nav style={tbStyles.nav}>
          {links.map(l => (
            <a key={l.id} href="#"
               onClick={(e) => { e.preventDefault(); onNav(l.id); }}
               style={{
                 ...tbStyles.navLink,
                 ...(current === l.id ? tbStyles.navLinkActive : {}),
               }}>
              {l.label}
            </a>
          ))}
          <a href="#" onClick={(e) => { e.preventDefault(); onNav('afiliacion'); }} style={tbStyles.cta}>
            Quiero afiliarme
          </a>
        </nav>
      </div>
    </header>
  );
}

const tbStyles = {
  bar: {
    background: '#071E33',
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    padding: '7px 0',
    fontFamily: 'Inter, sans-serif',
  },
  inner: {
    maxWidth: 1280, margin: '0 auto', padding: '0 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    gap: 24, flexWrap: 'wrap',
  },
  left: { display: 'flex', gap: 22 },
  right: { display: 'flex', gap: 22 },
  item: { display: 'inline-flex', alignItems: 'center', gap: 6 },

  head: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'white',
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
    height: 72,
  },
  headInner: {
    maxWidth: 1280, margin: '0 auto', padding: '0 24px',
    height: 72,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  logo: {
    display: 'flex', flexDirection: 'column', lineHeight: 1.05,
    textDecoration: 'none',
  },
  logoText: {
    fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: 32,
    color: '#0B2C4A', letterSpacing: '-1px',
  },
  logoSub: {
    fontFamily: 'Inter, sans-serif', fontSize: 11,
    color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.5,
    marginTop: 2,
  },
  nav: { display: 'flex', alignItems: 'center', gap: 4 },
  navLink: {
    fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 500,
    padding: '8px 14px', borderRadius: 8,
    color: '#1A202C', textDecoration: 'none',
    transition: 'background 0.18s, color 0.18s',
    cursor: 'pointer',
  },
  navLinkActive: {
    background: '#E3EDF7', color: '#0B2C4A', fontWeight: 700,
  },
  cta: {
    background: '#0B2C4A', color: 'white',
    padding: '10px 22px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600,
    textDecoration: 'none',
    marginLeft: 10,
    transition: 'background 0.18s, transform 0.18s',
  },
};

window.Topbar = Topbar;
window.Header = Header;
