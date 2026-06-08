// Intranet · Detail panels for each module: Planes, Copagos matrix, Reintegros, Protocolos, Directorio, Gestión.

function PanelPlanes() {
  const plans = [
    { name: 'ORIGEN', code: 'BA 1001', tone: '#1A5080', feats: ['PMO integral por ley', 'Odontología básica con copago', 'Internación habitación compartida', 'Plan de ingreso al sistema'] },
    { name: 'ORIGEN+', code: 'BA 2001', tone: '#071E33', feat: true, feats: ['Todo lo de Origen ampliado', 'Habitación individual', 'Mayor red de prestadores', 'Salud mental con cobertura'] },
    { name: 'CASA PLUS', code: 'BA 4001', tone: '#1D7A5F', feats: ['Cobertura máxima del sistema', 'Telemedicina ilimitada', 'Asistencia al viajero', 'Reintegros tabla premium'] },
  ];
  return (
    <div>
      <SectionTitle note="Fichas comparativas · personal comercial">Planes Comercializables</SectionTitle>
      <div style={pnStyles.planesGrid}>
        {plans.map(p => (
          <div key={p.name} style={{ ...pnStyles.planCard, ...(p.feat ? pnStyles.planCardFeat : {}) }}>
            {p.feat && <div style={pnStyles.planBadge}>Más vendido</div>}
            <div style={{ ...pnStyles.planHead, background: p.tone }}>
              <div style={pnStyles.planName}>{p.name}</div>
              <div style={pnStyles.planCode}>{p.code}</div>
            </div>
            <ul style={pnStyles.planFeats}>
              {p.feats.map((f, i) => <li key={i} style={pnStyles.planFeat}><span style={pnStyles.chk}>✓</span>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={pnStyles.carteraLbl}>📁 Planes de Cartera — Referencia para personal administrativo</div>
      <div style={pnStyles.carteraGrid}>
        {[
          { n: 'Plan BAS', s: 'BA 1001 · PMO completo' },
          { n: 'Plan MED / MED I', s: 'BA 3001 · Cobertura ampliada' },
          { n: 'Plan INTEGRAL', s: 'Plan integral de cartera' },
          { n: 'JUBILADOS', s: 'Plan pasivos · Caja' },
        ].map(c => (
          <div key={c.n} style={pnStyles.carCard}>
            <div style={pnStyles.carName}>{c.n}</div>
            <div style={pnStyles.carSub}>{c.s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelCopagos() {
  const [q, setQ] = React.useState('');
  const rows = [
    { p: 'Consulta médica', g: 'G1', bas: '$0', med: '$0', int: '$0', plus: '$0' },
    { p: 'Consulta especialista', g: 'G1', bas: '$2.500', med: '$1.200', int: '$0', plus: '$0' },
    { p: 'Práctica baja complejidad', g: 'G2', bas: '$3.800', med: '$2.000', int: '$1.000', plus: '$0' },
    { p: 'Práctica alta complejidad', g: 'G3', bas: 's/aut.', med: 's/aut.', int: '$4.500', plus: '$2.000' },
    { p: 'Internación clínica', g: 'G4', bas: '$0', med: '$0', int: '$0', plus: '$0' },
    { p: 'Odontología básica', g: 'G2', bas: '$2.800', med: '$1.500', int: '$800', plus: '$0' },
    { p: 'Salud mental (sesión)', g: 'G3', bas: 's/cob.', med: '$1.800', int: '$0', plus: '$0' },
  ];
  const filtered = rows.filter(r => r.p.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <SectionTitle note="Matriz por grupos · vigencia Mayo 2026">Guía de Copagos</SectionTitle>
      <input value={q} onChange={(e) => setQ(e.target.value)}
             placeholder="🔍 Buscar prestación…" style={pnStyles.search} />
      <div style={pnStyles.tableWrap}>
        <table style={pnStyles.table}>
          <thead>
            <tr>
              <th style={pnStyles.th}>Prestación</th>
              <th style={{ ...pnStyles.th, ...pnStyles.thCenter }}>Grupo</th>
              <th style={{ ...pnStyles.th, ...pnStyles.thCenter, ...pnStyles.thAlt }}>BAS</th>
              <th style={{ ...pnStyles.th, ...pnStyles.thCenter, ...pnStyles.thAlt }}>MED</th>
              <th style={{ ...pnStyles.th, ...pnStyles.thCenter }}>INTEGRAL</th>
              <th style={{ ...pnStyles.th, ...pnStyles.thCenter }}>PLUS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i} style={i % 2 ? pnStyles.trAlt : null}>
                <td style={{ ...pnStyles.td, fontWeight: 600 }}>{r.p}</td>
                <td style={{ ...pnStyles.td, ...pnStyles.tdCenter }}><span style={pnStyles.grpChip}>{r.g}</span></td>
                {['bas','med','int','plus'].map(k => (
                  <td key={k} style={{ ...pnStyles.td, ...pnStyles.tdCenter, ...copagoTone(r[k]) }}>{r[k]}</td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan="6" style={{ ...pnStyles.td, textAlign: 'center', color: '#9CA3AF' }}>Sin resultados para "{q}"</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function copagoTone(v) {
  if (v === '$0') return { color: '#1D7A5F', fontWeight: 700 };
  if (v.includes('s/')) return { color: '#C0392B', fontWeight: 600, fontSize: 11 };
  return { color: '#5A6478' };
}

function PanelReintegros() {
  const data = [
    { p: 'Consulta médica general', val: '$8.500', updated: true },
    { p: 'Consulta especialista', val: '$11.200', updated: true },
    { p: 'Sesión kinesiología', val: '$6.400', updated: false },
    { p: 'Consulta odontológica', val: '$7.800', updated: true },
    { p: 'Sesión psicología', val: '$9.600', updated: false },
  ];
  return (
    <div>
      <SectionTitle note="Médicos y Odontológicos · Mayo 2026">Valores de Reintegro</SectionTitle>
      <div style={pnStyles.alertBox}>
        <strong>Reintegros actualizados.</strong> Los nuevos valores rigen desde el 1° de mayo de 2026. Montos de referencia internos — no son montos finales al afiliado.
      </div>
      <div style={pnStyles.reinGrid}>
        {data.map((d, i) => (
          <div key={i} style={pnStyles.reinCard}>
            <div style={pnStyles.reinName}>{d.p}</div>
            <div style={pnStyles.reinVal}>{d.val}</div>
            {d.updated && <span style={pnStyles.reinTag}>Actualizado</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelProtocolos() {
  const protos = [
    { code: 'AM-01', name: 'Internación domiciliaria', tone: 'rd', tag: 'Alta complejidad' },
    { code: 'AM-05', name: 'Otoamplífonos e implantes cocleares', tone: 'rd', tag: 'Autorización' },
    { code: 'I04-02', name: 'Bajas al Sistema Asistencial', tone: 'vi', tag: 'Procedimiento' },
    { code: 'N04-10', name: 'Cobertura de prótesis', tone: 'az', tag: 'Cobertura' },
    { code: 'AM-09', name: 'Prácticas de alta complejidad', tone: 'rd', tag: 'Auditoría' },
    { code: 'AM-12', name: 'Medicación oncológica', tone: 'rd', tag: 'Alta complejidad' },
  ];
  return (
    <div>
      <SectionTitle note="12 documentos · autorización auditada">Protocolos Médicos</SectionTitle>
      <div style={pnStyles.protoGrid}>
        {protos.map(p => (
          <div key={p.code} style={pnStyles.protoCard}>
            <div style={{ ...pnStyles.protoCode, ...tagTone(p.tone) }}>{p.code}</div>
            <div style={pnStyles.protoBody}>
              <div style={pnStyles.protoName}>{p.name}</div>
              <span style={{ ...pnStyles.tagSm, ...tagTone(p.tone) }}>{p.tag}</span>
            </div>
            <span style={pnStyles.protoArrow}>↗</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelDirectorio() {
  const contacts = [
    { name: 'Sede Central — La Plata', tel: '(0221) 439-3939', mail: 'sedecentral@casa.org.ar', role: 'Atención general' },
    { name: 'Delegación CABA', tel: '(011) 4815-2020', mail: 'caba@casa.org.ar', role: 'Capital Federal' },
    { name: 'Delegación Mar del Plata', tel: '(0223) 491-5050', mail: 'mardel@casa.org.ar', role: 'Costa Atlántica' },
    { name: 'Auditoría Médica', tel: '(0221) 439-3940', mail: 'auditoria@casa.org.ar', role: 'Autorizaciones' },
    { name: 'Reintegros', tel: '(0221) 439-3941', mail: 'reintegros@casa.org.ar', role: 'Liquidaciones' },
    { name: 'Afiliaciones', tel: '(0221) 439-3942', mail: 'afiliaciones@casa.org.ar', role: 'Altas y bajas' },
  ];
  return (
    <div>
      <SectionTitle note="Sede Central y Delegaciones">Directorio Interno</SectionTitle>
      <div style={pnStyles.dirGrid}>
        {contacts.map((c, i) => (
          <div key={i} style={pnStyles.dirCard}>
            <div style={pnStyles.dirAvatar}>{c.name.charAt(0)}</div>
            <div style={pnStyles.dirInfo}>
              <div style={pnStyles.dirName}>{c.name}</div>
              <div style={pnStyles.dirRole}>{c.role}</div>
              <div style={pnStyles.dirContact}>☎ {c.tel}</div>
              <div style={pnStyles.dirContact}>✉ {c.mail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelGestion() {
  const flows = [
    { n: 'Afiliación nueva', form: 'Formulario 11/2', steps: '4 pasos', tone: 'vi' },
    { n: 'Baja del sistema', form: 'Formulario 107/8', steps: '3 pasos', tone: 'rd' },
    { n: 'Cambio de plan', form: 'Formulario 11/2', steps: '2 pasos', tone: 'az' },
    { n: 'Alta familiar', form: 'Formulario 11/2 anexo', steps: '3 pasos', tone: 'vd' },
  ];
  return (
    <div>
      <SectionTitle note="Afiliaciones y bajas · formularios">Gestión Administrativa</SectionTitle>
      <div style={pnStyles.flowGrid}>
        {flows.map((f, i) => (
          <div key={i} style={pnStyles.flowCard}>
            <div style={{ ...pnStyles.flowIcon, ...tagTone(f.tone) }}>📄</div>
            <div style={pnStyles.flowName}>{f.n}</div>
            <div style={pnStyles.flowMeta}>{f.form} · {f.steps}</div>
            <span style={pnStyles.flowCta}>Abrir flujo →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const pnStyles = {
  planesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 },
  planCard: { background: 'white', borderRadius: 12, border: '1px solid #D8DEE9', boxShadow: '0 2px 12px rgba(26,58,107,0.09)', overflow: 'hidden', position: 'relative' },
  planCardFeat: { border: '2px solid #1D7A5F' },
  planBadge: { position: 'absolute', top: 12, right: -26, background: '#1D7A5F', color: 'white', fontSize: 9, fontWeight: 700, padding: '3px 32px', transform: 'rotate(45deg)', textTransform: 'uppercase', letterSpacing: 0.5, zIndex: 2 },
  planHead: { padding: '16px', color: 'white', textAlign: 'center' },
  planName: { fontSize: 20, fontWeight: 800, letterSpacing: '-0.3px' },
  planCode: { fontSize: 11, opacity: 0.8, fontFamily: 'IBM Plex Mono, monospace', marginTop: 2 },
  planFeats: { listStyle: 'none', padding: 16, margin: 0 },
  planFeat: { display: 'flex', gap: 8, alignItems: 'flex-start', padding: '6px 0', fontSize: 12.5, color: '#1E2535', borderBottom: '1px solid #EEF2F5' },
  chk: { color: '#1D7A5F', fontWeight: 800, flexShrink: 0 },

  carteraLbl: { fontSize: 12, fontWeight: 600, color: '#5A6478', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #D8DEE9' },
  carteraGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 },
  carCard: { background: '#F0F2F7', borderRadius: 10, padding: '14px 16px', borderLeft: '3px solid #2356A8' },
  carName: { fontSize: 13, fontWeight: 700, color: '#1A3A6B' },
  carSub: { fontSize: 11, color: '#5A6478', marginTop: 2, fontFamily: 'IBM Plex Mono, monospace' },

  search: { width: '100%', maxWidth: 360, padding: '10px 14px', border: '1.5px solid #D8DEE9', borderRadius: 8, fontSize: 13, marginBottom: 16, outline: 'none', fontFamily: "'Segoe UI', system-ui, sans-serif", boxSizing: 'border-box' },
  tableWrap: { border: '1px solid #D8DEE9', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 12px rgba(26,58,107,0.09)' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 12.5 },
  th: { background: '#1A3A6B', color: 'white', padding: '11px 14px', textAlign: 'left', fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, borderRight: '1px solid rgba(255,255,255,0.15)' },
  thAlt: { background: '#17345E' },
  thCenter: { textAlign: 'center' },
  td: { padding: '10px 14px', borderBottom: '1px solid #D8DEE9', color: '#1E2535' },
  tdCenter: { textAlign: 'center' },
  trAlt: { background: '#F4F6FA' },
  grpChip: { fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: '#EAF0FB', color: '#2356A8' },

  alertBox: { background: '#E5F5F0', borderLeft: '4px solid #1D7A5F', borderRadius: '0 8px 8px 0', padding: '12px 16px', fontSize: 12.5, color: '#14573B', lineHeight: 1.6, marginBottom: 18 },
  reinGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 },
  reinCard: { background: 'white', borderRadius: 10, border: '1px solid #D8DEE9', padding: '16px 18px', position: 'relative', boxShadow: '0 2px 8px rgba(26,58,107,0.07)' },
  reinName: { fontSize: 12.5, color: '#5A6478', marginBottom: 6 },
  reinVal: { fontSize: 24, fontWeight: 800, color: '#1D7A5F', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.5px' },
  reinTag: { display: 'inline-block', marginTop: 8, fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, padding: '2px 8px', borderRadius: 20, background: '#E5F5F0', color: '#1D7A5F' },

  protoGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 },
  protoCard: { display: 'flex', alignItems: 'center', gap: 14, background: 'white', borderRadius: 10, border: '1px solid #D8DEE9', padding: '14px 16px', boxShadow: '0 2px 8px rgba(26,58,107,0.07)', cursor: 'pointer' },
  protoCode: { fontSize: 12, fontWeight: 700, fontFamily: 'IBM Plex Mono, monospace', padding: '6px 10px', borderRadius: 8, flexShrink: 0 },
  protoBody: { flex: 1 },
  protoName: { fontSize: 13.5, fontWeight: 600, color: '#1E2535', marginBottom: 4 },
  tagSm: { fontSize: 10, fontWeight: 600, padding: '2px 9px', borderRadius: 20 },
  protoArrow: { color: '#9CA3AF', fontSize: 16 },

  dirGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 },
  dirCard: { display: 'flex', gap: 14, background: 'white', borderRadius: 10, border: '1px solid #D8DEE9', padding: '16px', boxShadow: '0 2px 8px rgba(26,58,107,0.07)' },
  dirAvatar: { width: 42, height: 42, borderRadius: 10, background: '#1A3A6B', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, flexShrink: 0 },
  dirInfo: { minWidth: 0 },
  dirName: { fontSize: 13, fontWeight: 700, color: '#1E2535' },
  dirRole: { fontSize: 11, color: '#2356A8', marginBottom: 6 },
  dirContact: { fontSize: 11.5, color: '#5A6478', lineHeight: 1.6 },

  flowGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 },
  flowCard: { background: 'white', borderRadius: 10, border: '1px solid #D8DEE9', padding: '18px 16px', textAlign: 'center', boxShadow: '0 2px 8px rgba(26,58,107,0.07)' },
  flowIcon: { width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, margin: '0 auto 12px' },
  flowName: { fontSize: 13.5, fontWeight: 700, color: '#1E2535', marginBottom: 4 },
  flowMeta: { fontSize: 11, color: '#5A6478', marginBottom: 12 },
  flowCta: { fontSize: 11.5, fontWeight: 600, color: '#2356A8' },
};

Object.assign(window, { PanelPlanes, PanelCopagos, PanelReintegros, PanelProtocolos, PanelDirectorio, PanelGestion });
