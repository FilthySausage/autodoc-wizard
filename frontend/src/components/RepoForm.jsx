window.RepoForm = function RepoForm({ repoUrl, setRepoUrl, onGenerate, onSimulate, datasetKey, setDatasetKey }) {
  return (
    <div className="container" style={{marginTop: 10}}>
      <div className="card">
        <div className="row" style={{alignItems:'center'}}>
          <div className="col">
            <input className="input" placeholder="Enter GitHub repo URL (e.g., https://github.com/ifast/wealth-api)" value={repoUrl} onChange={e=>setRepoUrl(e.target.value)} />
          </div>
          <div>
            <select className="input" value={datasetKey} onChange={e=>setDatasetKey(e.target.value)} aria-label="Dataset">
              <option value="wealth">Wealth API</option>
              <option value="payments">Payments Gateway</option>
              <option value="kyc">KYC Service</option>
              <option value="market">Market Data</option>
            </select>
          </div>
          <div>
            <button className="btn" onClick={onGenerate}>Generate Docs</button>
          </div>
          <div>
            <button className="btn secondary" onClick={onSimulate}>Run Drift Check</button>
          </div>
        </div>
      </div>
    </div>
  );
};
