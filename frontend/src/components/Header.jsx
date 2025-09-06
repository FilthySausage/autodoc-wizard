window.Header = function Header() {
  const [theme, setTheme] = React.useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    } catch (e) { return 'light'; }
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div className="header container" style={{paddingTop: 18}}>
      <div className="brand">
        <img src="./src/assets/logo.svg" alt="logo" />
        <div>
          <div style={{fontWeight:700}}>AutoDoc Wizard</div>
          <div className="small">Compliance‑aware API documentation</div>
        </div>
      </div>
      <div style={{display:'flex', alignItems:'center', gap:8}}>
        <button className="btn secondary" onClick={toggleTheme} aria-label="Toggle color theme">
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </div>
  );
};
