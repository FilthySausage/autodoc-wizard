window.RepoForm = function RepoForm({ repoUrl, setRepoUrl, onGenerate, onSimulate }) {
  return (
    <div className="container" style={{marginTop: 10}}>
      <div className="card">
        <div className="row" style={{alignItems:'center'}}>
          <div className="col">
            <input className="input" placeholder="Enter GitHub repo URL (e.g., https://github.com/ifast/wealth-api)" value={repoUrl} onChange={e=>setRepoUrl(e.target.value)} />
            <div className="small hint" style={{marginTop: 6}}>Prototype tip: any URL works. Data is hardcoded.</div>
          </div>
          <div>
            <button className="btn" onClick={onGenerate}>Generate Docs</button>
          </div>
          <div>
            <button className="btn secondary" onClick={onSimulate}>Simulate Commit</button>
          </div>
        </div>
      </div>
    </div>
  );
};
