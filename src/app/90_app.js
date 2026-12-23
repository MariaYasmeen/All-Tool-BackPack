// ============================================================
// ROUTER / APP
// ============================================================
function App() {
  const { path, navigate } = useRoute();
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('th_dark') === '1'; } catch { return false; }
  });

  const toggleDark = useCallback(() => {
    setDark(d => {
      const next = !d;
      try { localStorage.setItem('th_dark', next ? '1' : '0'); } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  }, [dark]);


  const renderPage = () => {
    const hash = path.replace('#', '') || '/';
    if (hash === '/' || hash === '') return <HomePage navigate={navigate} />;
    if (hash === '/about') return <AboutPage navigate={navigate} />;
    if (hash === '/faq') return <FAQPage />;
    if (hash === '/privacy') return <PrivacyPage />;
    if (hash === '/contact') return <ContactPage />;

    // Category pages
    const catMatch = hash.match(/^\/category\/(.+)$/);
    if (catMatch) return <CategoryPage catId={catMatch[1]} navigate={navigate} />;

    // Legacy /tool/id redirect support
    const legacyMatch = hash.match(/^\/tool\/(.+)$/);
    if (legacyMatch) return (
      <main className="main" style={{maxWidth:'100%',padding:0}}>
        <ToolPage toolId={legacyMatch[1]} navigate={navigate} />
      </main>
    );

    // Short URL: /<tool-id> — check if it matches any known tool
    const toolId = hash.slice(1); // remove leading /
    const matchedTool = ALL_TOOLS.find(t => t.id === toolId);
    if (matchedTool) return (
      <main className="main" style={{maxWidth:'100%',padding:0}}>
        <ToolPage toolId={toolId} navigate={navigate} />
      </main>
    );

    return <NotFound navigate={navigate} />;
  };

  return (
    <ThemeContext.Provider value={{ dark, toggleDark }}>
      <div id="app">
        <Navbar navigate={navigate} />
        {renderPage()}
        <Footer navigate={navigate} />
      </div>
    </ThemeContext.Provider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
