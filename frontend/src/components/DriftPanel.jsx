window.DriftPanel = function DriftPanel({ alert, scenario, onSimulate, onResolve, datasetKey }) {
  const data = (window.MockDataSets && window.MockDataSets[datasetKey]) || window.MockData;
  return (
    <div className="container two-col-equal">
      <div className="card fade-in">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{fontWeight:700}}>Drift Monitor</div>
          <div>
            <button className="btn secondary" onClick={onSimulate}>Run Drift Check</button>
          </div>
        </div>
        <div style={{marginTop:10}}>
          {!alert && <div className="small hint">No drifts detected. Use "Run Drift Check" to analyze recent changes.</div>}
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
      <div className="card fade-in">
        <div style={{fontWeight:700, marginBottom:6}}>Changelog</div>
        <ul style={{marginTop:0}}>
          {data.changelog.map((c, i) => (
            <li key={i} className="small" style={{marginBottom:8}}>{c.ts} — {c.msg}</li>
          ))}
        </ul>
        <div className="small hint">Scenarios available: {data.driftScenarios.length}</div>
      </div>
    </div>
  );
};
