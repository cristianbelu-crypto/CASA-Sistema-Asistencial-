// SitioWeb · Section building blocks — services, testimonials, news, CTA banner, page hero.

function SectionHead({ eyebrow, title, sub, white }) {
  return (
    <div style={{ ...sectStyles.head, textAlign: 'center' }}>
      <span style={{ ...sectStyles.eyebrow, color: white ? 'rgba(255,255,255,0.85)' : '#0B2C4A' }}>{eyebrow}</span>
      <h2 style={{ ...sectStyles.h2, color: white ? 'white' : '#0B2C4A' }}>{title}</h2>
      <span style={{ ...sectStyles.bar, background: white ? 'rgba(255,255,255,0.6)' : '#0B2C4A' }}></span>
      {sub && <p style={{ ...sectStyles.sub, color: white ? 'rgba(255,255,255,0.85)' : '#6b7280' }}>{sub}</p>}
    </div>
  );
}

function ServicesGrid() {
  const items = [
    { icon: '✚', title: 'Cobertura Médica', desc: 'Amplia red de médicos y especialistas con cobertura ambulatoria e internación.' },
    { icon: '◆', title: 'Odontología', desc: 'Prestaciones odontológicas básicas y complejas para toda la familia.' },
    { icon: '♿', title: 'Discapacidad', desc: 'Asistencia integral para afiliados con certificado, según Ley Nacional.' },
    { icon: '🚑', title: 'Emergencias 24hs', desc: 'Servicio de emergencias disponible las 24 horas, los 365 días del año.' },
    { icon: '💻', title: 'Telemedicina', desc: 'Consultá con un médico por videollamada desde tu computadora o teléfono.' },
    { icon: '✈', title: 'Asistencia al Viajero', desc: 'Cobertura en viajes nacionales e internacionales con Universal Assistance.' },
    { icon: '💊', title: 'Programa Diabetes', desc: 'Provisión de medicamentos e insumos para diabéticos según Ley 23.753.' },
    { icon: '🧠', title: 'Salud Mental', desc: 'Cobertura de consultas psicológicas y psiquiátricas según Ley Nacional.' },
  ];
  return (
    <div style={sectStyles.servicesGrid}>
      {items.map((it, i) => (
        <div key={i} style={sectStyles.serviceCard}>
          <div style={sectStyles.serviceIcon}>{it.icon}</div>
          <h3 style={sectStyles.serviceTitle}>{it.title}</h3>
          <p style={sectStyles.serviceDesc}>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

function TestimonialCard({ initials, name, role, text }) {
  return (
    <div style={sectStyles.testimonial}>
      <div style={sectStyles.testimonialStars}>★★★★★</div>
      <p style={sectStyles.testimonialText}>"{text}"</p>
      <div style={sectStyles.testimonialAuthor}>
        <div style={sectStyles.testimonialAvatar}>{initials}</div>
        <div>
          <div style={sectStyles.testimonialName}>{name}</div>
          <div style={sectStyles.testimonialRole}>{role}</div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsGrid() {
  return (
    <div style={sectStyles.testimonialsGrid}>
      <TestimonialCard initials="DR" name="Dra. Rosario García" role="Abogada litigante"
        text="La cobertura de CASA es excelente. Rápido, eficiente y siempre me atienden en los mejores centros médicos." />
      <TestimonialCard initials="CA" name="Carlos A. López" role="Asesor legal"
        text="Estoy hace años con CASA y no cambio. La cartilla es completa, el servicio de emergencias impecable." />
      <TestimonialCard initials="MJ" name="Marcela Jiménez" role="Notaria pública"
        text="Me atienden en cualquier lado de la provincia. El personal es amable y competente." />
    </div>
  );
}

function NewsGrid() {
  const news = [
    { date: 'Salud Cardiovascular', title: 'Prevención del ACV: señales que no debés ignorar', desc: 'Conocé los síntomas de alerta y cómo actuar ante una emergencia.', img: '../../assets/photos/salud.jpg' },
    { date: 'Vida Saludable', title: 'Hipertensión: cómo controlar la presión arterial', desc: 'Hábitos simples para mantener la presión en valores normales.', img: '../../assets/photos/destacada.jpeg' },
    { date: 'Bienestar', title: 'Salud mental: cuándo consultar al especialista', desc: 'Identificá señales tempranas y cómo acceder a la cobertura.', img: '../../assets/photos/salud-mental.jpg' },
  ];
  return (
    <div style={sectStyles.newsGrid}>
      {news.map((n, i) => (
        <article key={i} style={sectStyles.newsCard}>
          <img src={n.img} alt="" style={sectStyles.newsImg} onError={(e) => e.currentTarget.style.display = 'none'} />
          <div style={sectStyles.newsBody}>
            <span style={sectStyles.newsDate}>{n.date}</span>
            <h3 style={sectStyles.newsTitle}>{n.title}</h3>
            <p style={sectStyles.newsDesc}>{n.desc}</p>
            <a href="#" style={sectStyles.newsLink}>Leer más →</a>
          </div>
        </article>
      ))}
    </div>
  );
}

function CTABanner({ onAfiliar, onContacto }) {
  return (
    <section style={sectStyles.cta}>
      <div style={sectStyles.ctaInner}>
        <h2 style={sectStyles.ctaTitle}>¿Todavía no sos afiliado a CASA?</h2>
        <p style={sectStyles.ctaSub}>Accedé a todos los beneficios de la caja de previsión social exclusiva para abogados bonaerenses.</p>
        <div style={sectStyles.ctaActions}>
          <a href="#" onClick={(e) => { e.preventDefault(); onAfiliar && onAfiliar(); }} style={sectStyles.ctaBtnPrimary}>Afiliarme ahora</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onContacto && onContacto(); }} style={sectStyles.ctaBtnOutline}>Consultar</a>
        </div>
      </div>
    </section>
  );
}

function PageHero({ title, sub, crumb }) {
  return (
    <section style={sectStyles.pageHero}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
        <h1 style={sectStyles.pageHeroTitle}>{title}</h1>
        {sub && <p style={sectStyles.pageHeroSub}>{sub}</p>}
        {crumb && <div style={sectStyles.crumb}><a href="#" style={{ color: 'white', textDecoration: 'none' }}>Inicio</a> ›  <span>{crumb}</span></div>}
      </div>
    </section>
  );
}

const sectStyles = {
  head: { marginBottom: 48, textAlign: 'center' },
  eyebrow: {
    display: 'inline-block', fontFamily: 'Inter, sans-serif',
    fontSize: 13, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: 1.5, marginBottom: 10,
  },
  h2: {
    fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)',
    fontWeight: 800, lineHeight: 1.2, margin: '0 0 12px',
    letterSpacing: '-0.5px',
  },
  bar: { display: 'block', width: 52, height: 4, borderRadius: 2, margin: '14px auto 14px' },
  sub: { fontFamily: 'Inter, sans-serif', fontSize: 17, maxWidth: 580, margin: '0 auto' },

  servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 },
  serviceCard: {
    background: 'white', borderRadius: 16,
    padding: '36px 28px', textAlign: 'center',
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
    border: '1px solid #E5E7EB',
    position: 'relative', overflow: 'hidden',
  },
  serviceIcon: {
    width: 72, height: 72, borderRadius: '50%',
    background: 'linear-gradient(135deg, #E3EDF7, #b8e1f5)',
    color: '#0B2C4A', fontSize: 28, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 18px',
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
  },
  serviceTitle: { fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 700, margin: '0 0 10px', color: '#1A202C', letterSpacing: '-0.3px' },
  serviceDesc: { fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6b7280', lineHeight: 1.65, margin: 0 },

  testimonialsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32 },
  testimonial: {
    background: 'white', borderRadius: 16, padding: 32,
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
    border: '1px solid #E5E7EB',
    position: 'relative',
  },
  testimonialStars: { color: '#FDB022', fontSize: 14, letterSpacing: 2, marginBottom: 12 },
  testimonialText: { fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A202C', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' },
  testimonialAuthor: { display: 'flex', alignItems: 'center', gap: 12 },
  testimonialAvatar: {
    width: 44, height: 44, borderRadius: '50%',
    background: 'linear-gradient(135deg, #0B2C4A, #16A085)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'white', fontWeight: 800, fontSize: 16, fontFamily: 'Inter, sans-serif',
  },
  testimonialName: { fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#1A202C', fontSize: 15 },
  testimonialRole: { fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#6b7280' },

  newsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26 },
  newsCard: {
    background: 'white', borderRadius: 12, overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
  },
  newsImg: { width: '100%', height: 180, objectFit: 'cover', display: 'block' },
  newsBody: { padding: 22 },
  newsDate: { fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#0B2C4A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 },
  newsTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 17, fontWeight: 700, margin: '8px 0', lineHeight: 1.4, color: '#1A202C' },
  newsDesc: { fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6b7280', lineHeight: 1.55, margin: '0 0 14px' },
  newsLink: { fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600, color: '#0B2C4A', textDecoration: 'none' },

  cta: {
    background: 'linear-gradient(135deg, #0B2C4A, #071E33)',
    color: 'white', padding: '64px 0', textAlign: 'center',
  },
  ctaInner: { maxWidth: 1280, margin: '0 auto', padding: '0 24px' },
  ctaTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: '0 0 14px', letterSpacing: '-0.5px' },
  ctaSub: { fontFamily: 'Inter, sans-serif', fontSize: 17, opacity: 0.88, margin: '0 auto 32px', maxWidth: 560 },
  ctaActions: { display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' },
  ctaBtnPrimary: {
    background: 'white', color: '#0B2C4A',
    padding: '14px 32px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700,
    textDecoration: 'none', border: '2px solid white',
  },
  ctaBtnOutline: {
    background: 'transparent', color: 'white',
    border: '2px solid rgba(255,255,255,0.7)',
    padding: '12px 30px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700,
    textDecoration: 'none',
  },

  pageHero: {
    background: 'linear-gradient(135deg, #0B2C4A 0%, #071E33 100%)',
    color: 'white', padding: '56px 0 48px',
  },
  pageHeroTitle: { fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, margin: '0 0 10px', letterSpacing: '-0.5px' },
  pageHeroSub: { fontFamily: 'Inter, sans-serif', fontSize: 17, opacity: 0.88, margin: '0 0 16px' },
  crumb: { fontFamily: 'Inter, sans-serif', fontSize: 13, opacity: 0.7 },
};

window.SectionHead = SectionHead;
window.ServicesGrid = ServicesGrid;
window.TestimonialsGrid = TestimonialsGrid;
window.NewsGrid = NewsGrid;
window.CTABanner = CTABanner;
window.PageHero = PageHero;
