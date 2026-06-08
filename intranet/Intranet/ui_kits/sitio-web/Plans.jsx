// SitioWeb · Plans — PlanCard with image strip, colored header band, features, CTA.
// Includes filter pills and a full plan grid.

const PLAN_DATA = [
  { id: 'bas', name: 'BAS', code: '1001', tagline: 'Básico — Cobertura esencial', headerColor: '#1A5080', category: 'activos', img: '../../assets/photos/plan-bas.jpg', features: ['Consultas médicas generales', 'Internación con cobertura completa', 'Urgencias y emergencias', 'Laboratorio y análisis clínicos'] },
  { id: 'med', name: 'MED', code: '3001', tagline: 'Médico — Cobertura completa', headerColor: '#0B2C4A', category: 'activos', img: '../../assets/photos/plan-med.jpg', features: ['Todo lo incluido en BAS', 'Médicos especialistas', 'Odontología básica', 'Descuento 40% en medicamentos'] },
  { id: 'plus', name: 'PLUS', code: '4001', tagline: 'Completo — Máxima cobertura', headerColor: '#071E33', category: 'activos', featured: true, img: '../../assets/photos/plan-plus.jpg', features: ['Todo lo incluido en MED', 'Telemedicina ilimitada', 'Salud mental (psic./psiq.)', 'Asistencia al viajero'] },
  { id: 'joven', name: 'Joven', code: 'JOV', tagline: 'Hasta 35 años', headerColor: '#1D7A5F', category: 'jovenes', img: '../../assets/photos/plan-joven.jpg', features: ['Diseñado para abogados jóvenes', 'Consultas y urgencias', 'Telemedicina incluida', 'Tarifa diferencial'] },
  { id: 'jub', name: 'Jubilados', code: 'JUB', tagline: 'Para profesionales retirados', headerColor: '#6B4DA6', category: 'jubilados', img: '../../assets/photos/plan-jubilados.jpg', features: ['Cobertura especial para retirados', 'Medicamentos ampliados', 'Visitas domiciliarias', 'Salud mental incluida'] },
  { id: 'integral', name: 'Integral', code: '2001', tagline: 'Familiar completo', headerColor: '#0B2C4A', category: 'activos', img: '../../assets/photos/plan-integral.jpg', features: ['Cobertura para todo el grupo familiar', 'Servicios del plan PLUS', 'Cónyuge e hijos incluidos', 'Internación premium'] },
];

function PlanCard({ plan, onSelect }) {
  return (
    <div style={{ ...planStyles.card, ...(plan.featured ? planStyles.cardFeatured : {}) }}>
      {plan.featured && <div style={planStyles.ribbon}>Más completo</div>}
      <img src={plan.img} alt={plan.name} style={planStyles.img}
           onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      <div style={{ ...planStyles.header, background: plan.headerColor }}>
        <div style={planStyles.name}>{plan.name}</div>
        <div style={planStyles.tagline}>{plan.tagline}</div>
      </div>
      <div style={planStyles.body}>
        <ul style={planStyles.features}>
          {plan.features.map((f, i) => (
            <li key={i} style={planStyles.featureItem}>
              <span style={planStyles.check}>✓</span>{f}
            </li>
          ))}
        </ul>
        <a href="#" onClick={(e) => { e.preventDefault(); onSelect && onSelect(plan); }} style={planStyles.cta}>
          Afiliarme con este plan
        </a>
      </div>
    </div>
  );
}

function PlansGrid({ filter = 'todos', onSelect, max }) {
  let plans = filter === 'todos' ? PLAN_DATA : PLAN_DATA.filter(p => p.category === filter);
  if (max) plans = plans.slice(0, max);
  return (
    <div style={planStyles.grid}>
      {plans.map(p => <PlanCard key={p.id} plan={p} onSelect={onSelect} />)}
    </div>
  );
}

function PlanFilters({ value, onChange }) {
  const opts = [
    { id: 'todos', label: 'Todos los planes' },
    { id: 'activos', label: 'Profesionales activos' },
    { id: 'jubilados', label: 'Jubilados' },
    { id: 'jovenes', label: 'Jóvenes' },
  ];
  return (
    <div style={planStyles.filters}>
      {opts.map(o => (
        <button key={o.id}
          onClick={() => onChange(o.id)}
          style={{
            ...planStyles.filterBtn,
            ...(value === o.id ? planStyles.filterBtnActive : {}),
          }}>{o.label}</button>
      ))}
    </div>
  );
}

const planStyles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: 28,
  },
  card: {
    background: 'white',
    borderRadius: 12, overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(11,44,74,0.08)',
    display: 'flex', flexDirection: 'column',
    position: 'relative',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  cardFeatured: { border: '2px solid #0B2C4A' },
  ribbon: {
    position: 'absolute', top: 18, right: -28,
    background: '#E67E22', color: 'white',
    fontSize: 11, fontWeight: 700,
    padding: '4px 38px', transform: 'rotate(45deg)',
    textTransform: 'uppercase', letterSpacing: 0.5,
    zIndex: 2,
    fontFamily: 'Inter, sans-serif',
  },
  img: { width: '100%', height: 160, objectFit: 'cover', display: 'block', background: '#0B2C4A' },
  header: { padding: '18px 20px 14px', textAlign: 'center', color: 'white' },
  name: { fontFamily: 'Poppins, sans-serif', fontSize: 26, fontWeight: 900, letterSpacing: '-0.5px' },
  tagline: { fontFamily: 'Inter, sans-serif', fontSize: 13, opacity: 0.85, marginTop: 2 },
  body: { padding: 22, flex: 1, display: 'flex', flexDirection: 'column' },
  features: { listStyle: 'none', padding: 0, margin: '0 0 20px', flex: 1 },
  featureItem: {
    padding: '8px 0', borderBottom: '1px solid #D1D5DB',
    fontSize: 14, display: 'flex', alignItems: 'flex-start', gap: 8,
    fontFamily: 'Inter, sans-serif',
  },
  check: { color: '#0B2C4A', fontWeight: 800, flexShrink: 0 },
  cta: {
    display: 'block', textAlign: 'center',
    background: '#0B2C4A', color: 'white',
    padding: '12px 20px', borderRadius: 50,
    fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 700,
    textDecoration: 'none',
  },
  filters: {
    display: 'flex', flexWrap: 'wrap', gap: 10,
    justifyContent: 'center', marginBottom: 40,
  },
  filterBtn: {
    padding: '10px 24px', borderRadius: 50,
    border: '2px solid #0B2C4A',
    background: 'transparent', color: '#0B2C4A',
    fontWeight: 600, fontSize: 14, cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    transition: 'all 0.18s ease',
  },
  filterBtnActive: { background: '#0B2C4A', color: 'white' },
};

window.PlanCard = PlanCard;
window.PlansGrid = PlansGrid;
window.PlanFilters = PlanFilters;
window.PLAN_DATA = PLAN_DATA;
