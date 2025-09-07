window.Tabs = function Tabs({ active, setActive }) {
  const tabs = [
    { id: 'docs', label: 'Docs' },
    { id: 'qa', label: 'Q&A' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'drift', label: 'Drift Monitor' },
    { id: 'metrics', label: 'Metrics' },
  ];
  return (
    <div className="container" style={{marginTop: 12}}>
      <div className="tabs">
        {tabs.map(t => (
          <button key={t.id} className={"tab-btn" + (active===t.id?" active":"")} onClick={()=>setActive(t.id)}>{t.label}</button>
        ))}
      </div>
    </div>
  );
};
