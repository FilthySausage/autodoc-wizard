window.App = function App() {
  const state = window.useWizardState();
  const { repoUrl, setRepoUrl, activeTab, setActiveTab, docs, generateDocs, alert, simulateDrift, scenario, resolved, markResolved, toast, setToast, datasetKey, setDatasetKey, loading } = state;

  React.useEffect(() => {
    let t;
    if (toast) t = setTimeout(() => setToast(null), 2000);
    return () => t && clearTimeout(t);
  }, [toast]);

  return (
    <div>
      <window.Header />
      <window.RepoForm repoUrl={repoUrl} setRepoUrl={setRepoUrl} onGenerate={generateDocs} onSimulate={() => simulateDrift(0)} datasetKey={datasetKey} setDatasetKey={setDatasetKey} />
      <window.Tabs active={activeTab} setActive={setActiveTab} />

      {activeTab === 'docs' && (
        <div className="fade-in">
          <window.DocsPanel docs={docs} endpoints={window.MockData.endpoints} alert={alert} loading={loading} datasetKey={datasetKey} />
        </div>
      )}
      {activeTab === 'qa' && (
        <div className="fade-in">
          <div className="container">
            <div className="card">
              <window.QAPanel mockData={(window.MockDataSets && window.MockDataSets[datasetKey]) || window.MockData} />
            </div>
          </div>
        </div>
      )}
      {activeTab === 'compliance' && (
        <div className="fade-in"><window.CompliancePanel datasetKey={datasetKey} /></div>
      )}
      {activeTab === 'drift' && (
        <div className="fade-in">
          <div className="container" style={{marginBottom:12}}>
            <div className="row">
              <button className="btn secondary" onClick={() => simulateDrift(0)}>Run Drift Check #1</button>
              <button className="btn secondary" onClick={() => simulateDrift(1)}>Run Drift Check #2</button>
              <button className="btn secondary" onClick={() => simulateDrift(2)}>Run Drift Check #3</button>
            </div>
          </div>
          <window.DriftPanel alert={alert && !resolved ? alert : null} scenario={scenario} onSimulate={() => simulateDrift(0)} onResolve={markResolved} datasetKey={datasetKey} />
        </div>
      )}
      {activeTab === 'metrics' && (
        <div className="fade-in"><window.MetricsBar /></div>
      )}

      <window.Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};
