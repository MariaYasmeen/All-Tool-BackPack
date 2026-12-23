// ============================================================
// CATEGORY PILLS
// ============================================================
function CatPills({ active, onSelect, navigate }) {
  return (
    <div className="cat-pills-wrap">
      <div className={`cat-pill ${!active ? 'active' : ''}`}
        style={!active ? { borderColor: '#6366f1', background: '#eef0ff', color: '#6366f1' } : {}}
        onClick={() => onSelect(null)}>
        <Icon name="layout-grid" size={13} color={!active ? '#6366f1' : 'var(--text-muted)'} />
        All
      </div>
      {CATEGORIES.map(cat => (
        <div key={cat.id}
          className={`cat-pill ${active === cat.id ? 'active' : ''}`}
          style={active === cat.id ? { borderColor: cat.color, background: cat.bg, color: cat.color } : {}}
          onClick={() => { onSelect(cat.id); navigate(`#/category/${cat.id}`); }}>
          <CatIcon catId={cat.id} size={13} color={active === cat.id ? cat.color : 'var(--text-muted)'} />
          {cat.shortName}
        </div>
      ))}
    </div>
  );
}

// ============================================================
// TOOL CARD
// ============================================================
function ToolCard({ tool, cat, navigate }) {
  return (
    <div className="tool-card" onClick={() => navigate(`#/${tool.id}`)}
      onMouseOver={e => e.currentTarget.style.borderColor = cat.color + '55'}
      onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div className="tool-card-icon" style={{ background: cat.bg }}>
        <ToolIcon toolId={tool.id} catId={cat.id} size={20} color={cat.color} />
      </div>
      <div className="tool-card-name">{tool.name}</div>
      <div className="tool-card-desc">{tool.desc}</div>
      <div className="tool-card-arrow" style={{ color: cat.color }}>
        Open tool <Icon name="arrow-right" size={11} color={cat.color} />
      </div>
    </div>
  );
}


// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ navigate }) {
  const [activeFilter, setActiveFilter] = useState(null);
  const filtered = activeFilter ? CATEGORIES.filter(c => c.id === activeFilter) : CATEGORIES;

  return (
    <>
      <Hero navigate={navigate} />
      <CatPills active={activeFilter} onSelect={setActiveFilter} navigate={navigate} />
      <main className="main">
        {filtered.map((cat, ci) => (
          <section key={cat.id} className="section" id={cat.id}
            style={{ animationDelay: `${ci * 0.05}s` }}>
            <div className="section-header">
              <div className="section-title-wrap">
                <div className="section-icon" style={{ background: cat.bg }}>
                  <CatIcon catId={cat.id} size={20} color={cat.color} />
                </div>
                <div>
                  <span className="section-title">{cat.shortName}</span>
                  <span className="section-count" style={{ background: cat.bg, color: cat.color }}>
                    {cat.tools.length} tools
                  </span>
                </div>
              </div>
              <button className="section-see-all" onClick={() => navigate(`#/category/${cat.id}`)}>
                See all →
              </button>
            </div>
            <div className="tool-grid">
              {cat.tools.map(tool => (
                <ToolCard key={tool.id} tool={tool} cat={cat} navigate={navigate} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

// ============================================================
// CATEGORY PAGE
// ============================================================
function CategoryPage({ catId, navigate }) {
  const cat = getCatById(catId);
  if (!cat) return <NotFound navigate={navigate} />;
  return (
    <>
      <div style={{ background: `linear-gradient(135deg, ${cat.bg}, white)`, padding: '40px 24px 24px', borderBottom: `1px solid ${cat.color}22` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <button className="tool-page-back" onClick={() => navigate('#/')}>
            <Icon name="chevron-left" size={15} color="var(--text-muted)" /> Back to all tools
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${cat.color}33` }}>
              <CatIcon catId={cat.id} size={26} color={cat.color} />
            </div>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 800 }}>{cat.shortName} Tools</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{cat.tools.length} tools in this category</p>
            </div>
          </div>
        </div>
      </div>
      <main className="main">
        <div className="tool-grid">
          {cat.tools.map(tool => (
            <ToolCard key={tool.id} tool={tool} cat={cat} navigate={navigate} />
          ))}
        </div>
      </main>
    </>
  );
}

