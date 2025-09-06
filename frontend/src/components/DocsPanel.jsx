window.DocsPanel = function DocsPanel({ docs, endpoints, alert, loading, datasetKey }) {
  const data = (window.MockDataSets && window.MockDataSets[datasetKey]) || window.MockData;
  return (
    <div className="container two-col">
      <div>
        <div className="card fade-in" style={{marginBottom:12}}>
          <div style={{fontWeight:700, marginBottom:6}}>Generated Docs</div>
          {loading && (
            <div className="skeleton" style={{height: 160}} />
          )}
          {!loading && (docs ? (
            <pre className="code" style={{whiteSpace:'pre-wrap'}}>{docs}</pre>
          ) : (
            <div className="small hint">Click "Generate Docs" to see documentation.</div>
          ))}
        </div>
        <div className="row" style={{flexDirection:'column', gap:12}}>
          {data.endpoints.map(ep => <window.EndpointCard key={ep.path} ep={ep} highlight={alert?.affects} />)}
        </div>
      </div>
      <div>
        <div className="card fade-in">
          <div style={{fontWeight:700, marginBottom:6}}>Context</div>
          <div className="small">Dataset: <span className="kbd">{datasetKey}</span></div>
          <div className="small">Repo: {data.repoMeta.name}</div>
          <div className="small">Last Commit: {data.repoMeta.lastCommit}</div>
          <div className="small">Authors: {data.repoMeta.authors.join(', ')}</div>
          <div className="small" style={{marginTop:8}}>Compliance Rules:</div>
          <div className="small code" style={{whiteSpace:'pre-wrap'}}>
            {data.complianceRules.map(r=>`• ${r.id} — ${r.title}`).join('\n')}
          </div>
        </div>
      </div>
    </div>
  );
};
