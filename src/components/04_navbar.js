// ============================================================
// NAVBAR
// ============================================================
function Navbar({ navigate }) {
  const [q, setQ] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSugg, setShowSugg] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggleDark } = useTheme();
  const inputRef = useRef();
  const wrapRef = useRef();

  useEffect(() => {
    if (!q.trim()) { setSuggestions([]); return; }
    const res = ALL_TOOLS.filter(t =>
      t.name.toLowerCase().includes(q.toLowerCase()) ||
      t.desc.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 7);
    setSuggestions(res);
    setShowSugg(true);
  }, [q]);

  useEffect(() => {
    const handler = (e) => { if (!wrapRef.current?.contains(e.target)) setShowSugg(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const goToTool = (toolId) => {
    navigate(`#/${toolId}`);
    setQ(''); setShowSugg(false);
  };

  const go = (path) => { navigate(path); setMenuOpen(false); };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo" onClick={() => go('#/')}>
          <div className="nav-logo-icon">
            <Icon name="bee" size={18} color="white" strokeWidth={2} />
          </div>
          <span className="nav-logo-text">FreeToolKit</span>
        </div>

        <div className="nav-center" ref={wrapRef}>
          <div className="nav-search-wrap">
            <span className="nav-search-icon">
              <Icon name="search" size={15} color="var(--text-muted)" />
            </span>
            <input
              ref={inputRef}
              className="nav-search-input"
              placeholder="Search 100+ free tools…"
              value={q}
              onChange={e => setQ(e.target.value)}
              onFocus={() => q && setShowSugg(true)}
              onKeyDown={e => {
                if (e.key === 'Enter' && suggestions.length) goToTool(suggestions[0].id);
                if (e.key === 'Escape') setShowSugg(false);
              }}
            />
            {showSugg && suggestions.length > 0 && (
              <div className="autocomplete-dropdown">
                {suggestions.map(t => (
                  <div key={t.id} className="autocomplete-item" onMouseDown={() => goToTool(t.id)}>
                    <div className="autocomplete-item-icon" style={{background: t.catBg}}>
                      <ToolIcon toolId={t.id} catId={t.catId} size={14} color={t.catColor} />
                    </div>
                    <div className="autocomplete-item-info">
                      <div className="autocomplete-item-name">{highlightMatch(t.name, q)}</div>
                      <div className="autocomplete-item-cat">{t.catName}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="nav-right">
          <button className="nav-btn nav-btn-ghost" onClick={() => go('#/')}>All Tools</button>
          <button className="nav-btn nav-btn-ghost" onClick={() => go('#/about')}>About</button>
          <button className="nav-btn nav-btn-ghost" onClick={() => go('#/faq')}>FAQ</button>
          <button className="nav-btn nav-btn-ghost" onClick={() => go('#/contact')}>Contact</button>
          <button
            onClick={toggleDark}
            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              background: dark ? '#1e293b' : '#f1f5f9',
              border: 'none', borderRadius: 999,
              width: 36, height: 36, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.25s', flexShrink: 0
            }}
          >
            {dark ? <Icon name="sun" size={16} color="#f59e0b" /> : <Icon name="moon" size={16} color="#6366f1" />}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button
            onClick={toggleDark}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, display: 'flex', alignItems: 'center' }}
            title="Toggle theme"
          >
            {dark ? <Icon name="sun" size={18} color="#f59e0b" /> : <Icon name="moon" size={18} color="#6366f1" />}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
            <span/><span/><span/>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {[['#/','All Tools'],['#/about','About'],['#/faq','FAQ'],['#/contact','Contact'],['#/privacy','Privacy Policy'],
            ...CATEGORIES.slice(0,6).map(c => [`#/category/${c.id}`, c.shortName])
          ].map(([path, label]) => (
            <button key={path} className="mobile-menu-item" onClick={() => go(path)}>{label}</button>
          ))}
        </div>
      )}
    </>
  );
}


