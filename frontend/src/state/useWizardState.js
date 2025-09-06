window.useWizardState = () => {
  const { useState } = React;
  const [repoUrl, setRepoUrl] = useState("");
  const [activeTab, setActiveTab] = useState("docs");
  const [docs, setDocs] = useState("");
  const [alert, setAlert] = useState(null);
  const [scenario, setScenario] = useState(null);
  const [toast, setToast] = useState(null);
  const [resolved, setResolved] = useState(false);

  const generateDocs = () => {
    // Simulate work
    setTimeout(() => {
      setDocs(window.MockData.docsMarkdown);
      setToast({ type: 'success', msg: 'Docs generated for repo' });
    }, 400);
  };

  const simulateDrift = () => {
    const s = window.MockData.driftScenarios[0];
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
  };
};
