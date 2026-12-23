// ============================================================
// UTILITIES
// ============================================================
function useRoute() {
  const [path, setPath] = useState(window.location.hash || '#/');
  // Store scroll positions per hash
  const scrollPositions = useRef({});

  useEffect(() => {
    const handler = () => {
      setPath(prev => {
        // Save current scroll position before navigating away
        scrollPositions.current[prev] = window.scrollY;
        return window.location.hash || '#/';
      });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  // Restore scroll position when path changes
  useEffect(() => {
    const saved = scrollPositions.current[path];
    if (saved !== undefined) {
      // Small delay to let React render before restoring
      requestAnimationFrame(() => window.scrollTo(0, saved));
    } else {
      window.scrollTo(0, 0);
    }
  }, [path]);

  const navigate = useCallback((to) => {
    if (window.location.hash !== to) {
      // Save current scroll before leaving
      scrollPositions.current[window.location.hash || '#/'] = window.scrollY;
      window.location.hash = to;
    }
  }, []);

  return { path, navigate };
}

function Toast({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, []);
  return <div className="toast">✅ {msg}</div>;
}

function useCopy() {
  const [toast, setToast] = useState(null);
  const copy = (text, msg = 'Copied!') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setToast(msg);
  };
  return { toast, copy, clearToast: () => setToast(null) };
}

function getCatById(id) { return CATEGORIES.find(c => c.id === id); }
function getToolById(toolId) { return ALL_TOOLS.find(t => t.id === toolId); }

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return <>
    {text.slice(0, idx)}
    <span className="autocomplete-highlight">{text.slice(idx, idx + query.length)}</span>
    {text.slice(idx + query.length)}
  </>;
}

