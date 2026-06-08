// Intranet · App shell — topbar + dashboard (hero + module grid) + per-module detail panels.

function IntranetApp() {
  const [screen, setScreen] = React.useState('dashboard');

  const panels = {
    planes: PanelPlanes,
    copagos: PanelCopagos,
    reintegros: PanelReintegros,
    protocolos: PanelProtocolos,
    directorio: PanelDirectorio,
    gestion: PanelGestion,
  };
  const Panel = panels[screen];

  return (
    <div style={{ background: '#F4F6FA', minHeight: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IntranetTopbar current={screen === 'gestion' ? 'dashboard' : screen} onNav={setScreen} />
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px' }}>
        {screen !== 'dashboard' && (
          <button onClick={() => setScreen('dashboard')} style={appIntStyles.back}>← Volver al panel</button>
        )}

        {screen === 'dashboard' && (
          <>
            <IntranetHero />
            <SectionTitle note="Acceso rápido a recursos internos">Módulos de Acción</SectionTitle>
            <ModuleGrid onOpen={setScreen} />
          </>
        )}

        {Panel && <div style={appIntStyles.panel}><Panel /></div>}
      </main>
    </div>
  );
}

const appIntStyles = {
  back: {
    background: 'white', border: '1px solid #D8DEE9', borderRadius: 8,
    padding: '8px 16px', fontSize: 13, fontWeight: 600, color: '#2356A8',
    cursor: 'pointer', marginBottom: 18, fontFamily: "'Segoe UI', system-ui, sans-serif",
    boxShadow: '0 2px 8px rgba(26,58,107,0.07)',
  },
  panel: {},
};

window.IntranetApp = IntranetApp;
ReactDOM.createRoot(document.getElementById('root')).render(<IntranetApp />);
