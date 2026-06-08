// SitioWeb · Footer — 4-col grid with logo + nav + plans + contact.

function Footer({ onNav }) {
  return (
    <footer style={ftStyles.footer}>
      <div style={ftStyles.container}>
        <div style={ftStyles.grid}>
          <div>
            <div style={ftStyles.logo}>
              <span style={ftStyles.logoText}>CASA</span>
              <span style={ftStyles.logoSub}>Sistema de Salud</span>
            </div>
            <p style={ftStyles.desc}>
              Brindamos cobertura médica integral y servicios de bienestar
              exclusivos para los profesionales del derecho de la Provincia de
              Buenos Aires.
            </p>
            <div style={ftStyles.social}>
              {['f', 't', 'in', '▶', 'W'].map((s, i) => (
                <a key={i} href="#" style={{ ...ftStyles.socialLink, background: ['#1877f2','#1da1f2','#dc2743','#ff0000','#25d366'][i] }}>{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={ftStyles.heading}>Navegación</h4>
            <nav style={ftStyles.links}>
              <a href="#" onClick={(e) => { e.preventDefault(); onNav && onNav('inicio'); }} style={ftStyles.link}>Inicio</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNav && onNav('planes'); }} style={ftStyles.link}>Planes y Coberturas</a>
              <a href="#" style={ftStyles.link}>Cartilla Médica</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNav && onNav('afiliacion'); }} style={ftStyles.link}>Afiliación</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNav && onNav('contacto'); }} style={ftStyles.link}>Contacto</a>
            </nav>
          </div>
          <div>
            <h4 style={ftStyles.heading}>Planes</h4>
            <nav style={ftStyles.links}>
              <a href="#" style={ftStyles.link}>BAS — Básico</a>
              <a href="#" style={ftStyles.link}>MED — Médico</a>
              <a href="#" style={ftStyles.link}>PLUS — Completo</a>
              <a href="#" style={ftStyles.link}>Joven</a>
              <a href="#" style={ftStyles.link}>Jubilados</a>
              <a href="#" style={ftStyles.link}>Integral</a>
            </nav>
          </div>
          <div>
            <h4 style={ftStyles.heading}>Contacto</h4>
            <address style={ftStyles.address}>
              Av. 13 N° 821/29<br />1900 La Plata, Buenos Aires<br /><br />
              Tel: (0221) 439-3939<br />
              infocasa@cajaabogados.org.ar<br /><br />
              Lun–Vie: 8:00–17:00hs
            </address>
          </div>
        </div>
        <div style={ftStyles.bottom}>
          © 2026 CASA — Caja de Previsión Social para Abogados de la Provincia de Buenos Aires. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

const ftStyles = {
  footer: { background: '#071E33', color: 'rgba(255,255,255,0.8)', padding: '56px 0 24px' },
  container: { maxWidth: 1280, margin: '0 auto', padding: '0 24px' },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 },
  logo: { display: 'flex', flexDirection: 'column', marginBottom: 14 },
  logoText: { fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: 36, color: 'white', letterSpacing: '-1px' },
  logoSub: { fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 0.5 },
  desc: { fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, margin: '12px 0 22px' },
  social: { display: 'flex', gap: 10, marginTop: 12 },
  socialLink: {
    width: 38, height: 38, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    textDecoration: 'none', fontSize: 14, fontWeight: 800, color: 'white',
  },
  heading: { fontFamily: 'Inter, sans-serif', color: 'white', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: 0.8, margin: '0 0 16px' },
  links: { display: 'flex', flexDirection: 'column', gap: 8 },
  link: { fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'pointer' },
  address: { fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.7)', fontStyle: 'normal' },
  bottom: { borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 20, textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' },
};

window.Footer = Footer;
