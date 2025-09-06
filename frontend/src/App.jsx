window.App = function App() {
  const state = window.useWizardState();
  const { repoUrl, setRepoUrl, activeTab, setActiveTab, docs, generateDocs, alert, simulateDrift, scenario, resolved, markResolved, toast, setToast } = state;

  React.useEffect(() => {
    let t;
    if (toast) t = setTimeout(() => setToast(null), 2000);
    return () => t && clearTimeout(t);
  }, [toast]);

  return (
    <div>
      <window.Header />
      <window.RepoForm repoUrl={repoUrl} setRepoUrl={setRepoUrl} onGenerate={generateDocs} onSimulate={simulateDrift} />
      <window.Tabs active={activeTab} setActive={setActiveTab} />

      {activeTab === 'docs' && (
        <window.DocsPanel docs={docs} endpoints={window.MockData.endpoints} alert={alert} />
      )}
      {activeTab === 'compliance' && (
        <window.CompliancePanel />
      )}
      {activeTab === 'drift' && (
        <window.DriftPanel alert={alert && !resolved ? alert : null} scenario={scenario} onSimulate={simulateDrift} onResolve={markResolved} />
      )}
      {activeTab === 'metrics' && (
        <window.MetricsBar />
      )}

      <window.Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};
