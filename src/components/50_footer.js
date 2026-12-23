// ============================================================
// ============================================================
function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">🐝 FreeToolKit</div>
            <div className="footer-tagline">Your all-in-one platform for students, developers, and creators. 100+ free tools across 14 categories, no login required.</div>
            <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[['#/about','About'],['#/faq','FAQ'],['#/contact','Contact'],['#/privacy','Privacy Policy']].map(([path, label]) => (
                <span key={path} className="footer-link" style={{ display: 'inline-block', margin: 0, padding: '4px 10px', background: 'var(--bg)', borderRadius: 999, fontSize: 12 }} onClick={() => navigate(path)}>{label}</span>
              ))}
            </div>
          </div>
          {[
            ['Popular Student Tools', CATEGORIES.filter(c=>['student','typing','calculators'].includes(c.id)).flatMap(c=>c.tools.slice(0,3))],
            ['Developer Tools', CATEGORIES.filter(c=>c.id==='dev')[0].tools.slice(0,5)],
            ['AI & Career Tools', CATEGORIES.filter(c=>['ai','career'].includes(c.id)).flatMap(c=>c.tools.slice(0,3))],
          ].map(([title, tools]) => (
            <div key={title}>
              <div className="footer-col-title">{title}</div>
              {tools.map(t => (
                <span key={t.id} className="footer-link" onClick={() => navigate(`#/${t.id}`)}>{t.name}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2025 FreeToolKit. All tools are free forever.</span>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {[['#/about','About'],['#/faq','FAQ'],['#/privacy','Privacy'],['#/contact','Contact']].map(([p,l]) => (
              <span key={p} className="footer-link" style={{ margin: 0 }} onClick={() => navigate(p)}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

