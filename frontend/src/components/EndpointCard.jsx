window.EndpointCard = function EndpointCard({ ep, highlight }) {
  const path = window.Formatters.fmtPath(ep.method, ep.path);
  const isAffected = highlight && highlight === ep.path;
  return (
    <div className="card" style={{borderColor: isAffected? '#ff7b7b' : undefined}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:700}}>{path}</div>
        <div style={{display:'flex', gap:6}}>
          {ep.compliance.map(c => <window.ComplianceBadge key={c} type={c} />)}
        </div>
      </div>
      <div className="small" style={{marginTop:6}}>{ep.summary}</div>
      {ep.params && ep.params.length>0 && (
        <div style={{marginTop:10}}>
          <div className="small">Path Params</div>
          <div className="code small">{ep.params.map(p=>`${p.name} (${p.type})${p.required?"*":""}`).join(', ')}</div>
        </div>
      )}
      {ep.body && ep.body.length>0 && (
        <div style={{marginTop:10}}>
          <div className="small">Body</div>
          <div className="code small">{ep.body.map(b=>`${b.name} (${b.type})`).join(', ')}</div>
        </div>
      )}
      {ep.examples && ep.examples[0] && (
        <div style={{marginTop:10}}>
          <div className="small">Example</div>
          <div className="code"><pre style={{margin:0, whiteSpace:'pre-wrap'}}>{ep.examples[0].curl}</pre></div>
        </div>
      )}
    </div>
  );
};
