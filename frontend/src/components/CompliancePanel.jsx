window.CompliancePanel = function CompliancePanel() {
  return (
    <div className="container">
      <div className="card">
        <div style={{fontWeight:700, marginBottom:8}}>Compliance Rules (3)</div>
        <ul style={{marginTop:0}}>
          {window.MockData.complianceRules.map(r => (
            <li key={r.id} style={{marginBottom:8}}>
              <span className="badge" style={{marginRight:6, border:'1px solid #242a52'}}>{r.id}</span>
              {r.title}
              <div className="small hint">Applies to: {r.appliesTo.join(', ')}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
