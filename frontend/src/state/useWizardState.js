window.useWizardState = () => {
  const { useState } = React;
  const [repoUrl, setRepoUrl] = useState("");
  const [activeTab, setActiveTab] = useState("docs");
  const [docs, setDocs] = useState("");
  const [alert, setAlert] = useState(null);
  const [scenario, setScenario] = useState(null);
  const [toast, setToast] = useState(null);
  const [resolved, setResolved] = useState(false);
  const [datasetKey, setDatasetKey] = useState("wealth");
  const [loading, setLoading] = useState(false);

  const generateDocs = () => {
    setLoading(true);
    const data = window.MockDataSets?.[datasetKey] || window.MockData;
    setTimeout(() => {
      setDocs(data.docsMarkdown);
      setToast({ type: 'success', msg: `Docs generated for ${data.repoMeta.name}` });
      setLoading(false);
    }, 450);
  };

  const simulateDrift = (idx = 0) => {
    const data = window.MockDataSets?.[datasetKey] || window.MockData;
    const s = data.driftScenarios[Math.max(0, Math.min(idx, data.driftScenarios.length-1))];
    setScenario(s);
    setAlert({
      title: s.alert,
      details: s.diff,
      affects: s.affects,
    });
    setResolved(false);
  };

  const markResolved = () => {
    setResolved(true);
    setToast({ type: 'success', msg: 'Drift marked as resolved' });
  };

  return {
    repoUrl, setRepoUrl,
    activeTab, setActiveTab,
    docs, generateDocs,
    alert, simulateDrift,
    scenario, resolved, markResolved,
    toast, setToast,
    datasetKey, setDatasetKey,
    loading,
  };
};
