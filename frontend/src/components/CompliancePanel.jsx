window.CompliancePanel = function CompliancePanel({ datasetKey }) {
  const data = (window.MockDataSets && window.MockDataSets[datasetKey]) || window.MockData;
  return (
    <div className="container">
      <div className="card fade-in">
        <div style={{fontWeight:700, marginBottom:8}}>Compliance Rules ({data.complianceRules.length})</div>
        <ul style={{marginTop:0}}>
          {data.complianceRules.map(r => (
            <li key={r.id} style={{marginBottom:8}}>
              <span className="badge" style={{marginRight:6, border:'1px solid var(--border)'}}>{r.id}</span>
              {r.title}
              <div className="small hint">Applies to: {r.appliesTo.join(', ')}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
