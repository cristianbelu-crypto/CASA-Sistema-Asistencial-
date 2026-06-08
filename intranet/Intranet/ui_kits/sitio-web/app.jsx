// SitioWeb · App — composes screens (inicio / planes / afiliacion / contacto) with simple router.

function App() {
  const [screen, setScreen] = React.useState('inicio');
  const [filter, setFilter] = React.useState('todos');

  React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [screen]);

  const Section = ({ bg, children, padded = true }) => (
    <section style={{ background: bg || 'white', padding: padded ? '70px 0' : 0 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>{children}</div>
    </section>
  );

  return (
    <div style={{ background: '#F4F6FA', minHeight: '100vh' }}>
      <Topbar />
      <Header current={screen} onNav={setScreen} />

      {screen === 'inicio' && (
        <>
          <Hero onCTA={setScreen} />

          <Section bg="white">
            <SectionHead eyebrow="¿Qué ofrecemos?" title="Nuestros servicios"
              sub="Cobertura completa para vos y tu grupo familiar" />
            <ServicesGrid />
          </Section>

          <Section bg="#F4F6FA">
            <SectionHead eyebrow="Elegí el tuyo" title="Nuestros planes"
              sub="Planes diseñados para cada etapa de tu carrera profesional" />
            <PlansGrid filter="todos" max={3} onSelect={() => setScreen('afiliacion')} />
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <a href="#" onClick={(e) => { e.preventDefault(); setScreen('planes'); }}
                 style={appStyles.btnOutlineBlue}>Ver todos los planes</a>
            </div>
          </Section>

          <Section bg="white">
            <SectionHead eyebrow="Lo que dicen nuestros afiliados" title="Testimonios"
              sub="Miles de profesionales confían en CASA para su cobertura médica" />
            <TestimonialsGrid />
          </Section>

          <Section bg="#F4F6FA">
            <SectionHead eyebrow="Información para tu salud" title="Noticias y consejos"
              sub="Contenido actualizado para el cuidado de tu salud" />
            <NewsGrid />
          </Section>

          <CTABanner onAfiliar={() => setScreen('afiliacion')} onContacto={() => setScreen('contacto')} />
        </>
      )}

      {screen === 'planes' && (
        <>
          <PageHero title="Planes y Coberturas"
            sub="Encontrá el plan que mejor se adapta a tu situación profesional y familiar"
            crumb="Planes y Coberturas" />
          <Section bg="#F4F6FA">
            <PlanFilters value={filter} onChange={setFilter} />
            <PlansGrid filter={filter} onSelect={() => setScreen('afiliacion')} />
          </Section>
          <CTABanner onAfiliar={() => setScreen('afiliacion')} onContacto={() => setScreen('contacto')} />
        </>
      )}

      {screen === 'afiliacion' && (
        <>
          <PageHero title="Afiliación"
            sub="Empezá tu solicitud — te respondemos en 48hs hábiles"
            crumb="Afiliación" />
          <Section bg="#F4F6FA">
            <AfiliacionForm />
          </Section>
        </>
      )}

      {screen === 'cartilla' && (
        <>
          <PageHero title="Cartilla Médica"
            sub="Buscador de prestadores por especialidad y sede"
            crumb="Cartilla" />
          <Section bg="#F4F6FA">
            <div style={{ background: 'white', padding: 32, borderRadius: 12, textAlign: 'center', color: '#6b7280', fontFamily: 'Inter, sans-serif' }}>
              <p style={{ margin: 0 }}>Cartilla embebida desde el backend de CASA — no se incluye en este UI kit.</p>
            </div>
          </Section>
        </>
      )}

      {screen === 'contacto' && (
        <>
          <PageHero title="Contacto"
            sub="Estamos para ayudarte. Escribinos o llamanos."
            crumb="Contacto" />
          <Section bg="#F4F6FA">
            <ContactBlock />
          </Section>
        </>
      )}

      <Footer onNav={setScreen} />
    </div>
  );
}

const appStyles = {
  btnOutlineBlue: {
    display: 'inline-block', background: 'transparent',
    color: '#0B2C4A', border: '2px solid #0B2C4A',
    padding: '12px 30px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 700,
    textDecoration: 'none',
  },
};

window.App = App;

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
