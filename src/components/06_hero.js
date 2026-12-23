// ============================================================
// HERO
// ============================================================
const HERO_CHIPS = [
  { label: 'Word Counter', color: '#6366f1', icon: 'type', top: '15%', left: '4%', delay: '0s' },
  { label: 'PDF Merge', color: '#dc2626', icon: 'files', top: '20%', right: '5%', delay: '-2s' },
  { label: 'GPA Calculator', color: '#10b981', icon: 'trending-up', bottom: '30%', left: '3%', delay: '-4s' },
  { label: 'Background Remover', color: '#7c3aed', icon: 'image-off', bottom: '25%', right: '4%', delay: '-1.5s' },
  { label: 'YouTube Downloader', color: '#e11d48', icon: 'youtube', top: '55%', left: '6%', delay: '-3s' },
  { label: 'AI Essay Writer', color: '#06b6d4', icon: 'bot', top: '40%', right: '3%', delay: '-5s' },
];

function Hero({ navigate }) {
  return (
    <div className="hero">
      {/* Animated background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        <div className="hero-blob hero-blob-4" />
        <div className="hero-blob hero-blob-5" />
        {/* Floating tool chips */}
        <div className="hero-chips">
          {HERO_CHIPS.map((chip, i) => (
            <div key={i} className="hero-chip" style={{
              top: chip.top, left: chip.left, right: chip.right, bottom: chip.bottom,
              animationDelay: chip.delay, animationDuration: `${6 + i * 0.8}s`,
              borderColor: chip.color + '44',
            }}>
              <span style={{ display: 'inline-flex', width: 18, height: 18, borderRadius: 5, background: chip.color + '18', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={chip.icon} size={12} color={chip.color} />
              </span>
              {chip.label}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="hero-content fade-up">
        <div className="hero-badge">
          <Icon name="zap" size={12} color="#4f46e5" />
          100+ Free Tools · No Login · Instant Access
        </div>

        <h1>
          Your All-in-One<br />
          <span className="grad">Smart Tool Bagpack</span>
        </h1>

        <p>Free online tools for students, developers, and creators.<br />No signup. No fuss. Just results.</p>

        <div className="hero-cta-group">
          <button className="hero-cta-primary" onClick={() => navigate('#/')}>
            <Icon name="grid" size={16} color="white" />
            Browse All Tools
          </button>
          <button className="hero-cta-secondary" onClick={() => navigate('#/category/ai')}>
            <Icon name="sparkles" size={16} color="#6366f1" />
            Try AI Tools
          </button>
        </div>

        <div className="hero-stats">
          {[['100+','Tools'],['14','Categories'],['100%','Free'],['0','Signups']].map(([n,l]) => (
            <div key={l} className="hero-stat">
              <div className="hero-stat-num">{n}</div>
              <div className="hero-stat-label">{l}</div>
            </div>
          ))}
        </div>

        {/* Ticker */}
        <div className="hero-ticker" style={{marginTop:24}}>
          <div className="hero-ticker-inner">
            {[...ALL_TOOLS.slice(0,20),...ALL_TOOLS.slice(0,20)].map((t,i) => (
              <span key={i} className="hero-ticker-item" onClick={()=>navigate(`#/${t.id}`)} style={{cursor:'pointer'}}>
                <ToolIcon toolId={t.id} catId={t.catId} size={13} color={t.catColor} />
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


