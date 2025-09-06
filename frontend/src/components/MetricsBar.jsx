window.MetricsBar = function MetricsBar() {
  const m = window.MockData.metrics;
  return (
    <div className="container" style={{marginTop: 12}}>
      <div className="row">
        <div className="card col"><div className="small">Doc Gen Speed</div><div style={{fontSize:22, fontWeight:800}}>{m.timeSavedX}x faster</div></div>
        <div className="card col"><div className="small">Doc Drift</div><div style={{fontSize:22, fontWeight:800}}>{m.driftReductionPct}% fewer</div></div>
        <div className="card col"><div className="small">Risk Savings</div><div style={{fontSize:22, fontWeight:800}}>${m.riskSavings.toLocaleString()}</div></div>
      </div>
    </div>
  );
};
