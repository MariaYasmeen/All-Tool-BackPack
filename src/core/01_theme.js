// ============================================================
// THEME CONTEXT
// ============================================================
const ThemeContext = createContext({ dark: false, toggleDark: () => {} });
function useTheme() { return useContext(ThemeContext); }

