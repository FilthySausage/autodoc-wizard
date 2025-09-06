window.DriftPanel = function DriftPanel({ alert, scenario, onSimulate, onResolve }) {
  return (
    <div className="container" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{fontWeight:700}}>Drift Monitor</div>
          <div>
            <button className="btn secondary" onClick={onSimulate}>Simulate Commit</button>
          </div>
        </div>
        <div style={{marginTop:10}}>
          {!alert && <div className="small hint">No drifts yet. Click Simulate Commit.</div>}
          {alert && (
            <div className="alert">
              <div style={{fontWeight:700, marginBottom:6}}>{alert.title}</div>
              <div className="small">Diff:</div>
              <div className="code small" style={{whiteSpace:'pre-wrap'}}>{alert.details}</div>
              <div className="small" style={{marginTop:8}}>Affected Endpoint: <span className="kbd">{alert.affects}</span></div>
              <div style={{marginTop:10, display:'flex', gap:8}}>
                <button className="btn" onClick={onResolve}>Mark as Resolved</button>
                <span className="pill">Suggested fix: {scenario?.suggestedFix}</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="card">
        <div style={{fontWeight:700, marginBottom:6}}>Changelog</div>
        <ul style={{marginTop:0}}>
          {window.MockData.changelog.map((c, i) => (
            <li key={i} className="small" style={{marginBottom:8}}>{c.ts} — {c.msg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
