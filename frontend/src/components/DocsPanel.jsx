window.DocsPanel = function DocsPanel({ docs, endpoints, alert }) {
  return (
    <div className="container" style={{display:'grid', gridTemplateColumns:'1.2fr 0.8fr', gap:16}}>
      <div>
        <div className="card" style={{marginBottom:12}}>
          <div style={{fontWeight:700, marginBottom:6}}>Generated Docs</div>
          {docs ? (
            <pre className="code" style={{whiteSpace:'pre-wrap'}}>{docs}</pre>
          ) : (
            <div className="small hint">Click "Generate Docs" to see documentation.</div>
          )}
        </div>
        <div className="row" style={{flexDirection:'column', gap:12}}>
          {endpoints.map(ep => <window.EndpointCard key={ep.path} ep={ep} highlight={alert?.affects} />)}
        </div>
      </div>
      <div>
        <div className="card">
          <div style={{fontWeight:700, marginBottom:6}}>Context</div>
          <div className="small">Repo: {window.MockData.repoMeta.name}</div>
          <div className="small">Last Commit: {window.MockData.repoMeta.lastCommit}</div>
          <div className="small">Authors: {window.MockData.repoMeta.authors.join(', ')}</div>
          <div className="small" style={{marginTop:8}}>Compliance Rules:</div>
          <div className="small code" style={{whiteSpace:'pre-wrap'}}>
            {window.MockData.complianceRules.map(r=>`• ${r.id} — ${r.title}`).join('\n')}
          </div>
        </div>
      </div>
    </div>
  );
};
