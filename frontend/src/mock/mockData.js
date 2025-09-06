// Hardcoded prototype data (no backend)
window.MockData = (() => {
  const repoMeta = {
    name: "ifast-wealth-api",
    url: "https://github.com/example/ifast-wealth-api",
    lastCommit: "c2a4f1b",
    authors: ["devA", "devB"],
  };

  const complianceRules = [
    { id: "RULE-001", title: "KYC required for userId (MAS)", appliesTo: ["/portfolio/user/{userId}"], type: "KYC" },
    { id: "RULE-002", title: "AML screening for transactionAmount > SGD 5,000", appliesTo: ["/transactions"], type: "AML" },
    { id: "RULE-003", title: "Mask PII in logs (userId)", appliesTo: ["/portfolio/user/{userId}", "/transactions"], type: "PII" },
  ];

  const endpoints = [
    {
      method: "GET",
      path: "/portfolio/user/{userId}",
      summary: "Fetch user portfolio snapshot",
      params: [{ name: "userId", in: "path", type: "string", required: true }],
      responses: [{ code: 200, body: { positions: [], nav: 12345.67 } }],
      compliance: ["KYC", "PII"],
      examples: [
        {
          curl: "curl -X GET https://api.ifast.com/portfolio/user/USR-123",
          response: '{"positions":[],"nav":12345.67}',
        },
      ],
    },
    {
      method: "POST",
      path: "/transactions",
      summary: "Create a transaction",
      body: [
        { name: "transactionAmount", type: "number" },
        { name: "currency", type: "string" },
        { name: "timestamp", type: "string" },
      ],
      responses: [{ code: 201, body: { id: "TX-889", status: "accepted" } }],
      compliance: ["AML"],
      examples: [
        {
          curl: "curl -X POST https://api.ifast.com/transactions -d '{" +
            "\"transactionAmount\":6500,\"currency\":\"SGD\",\"timestamp\":\"2025-09-06T10:00:00Z\"}'",
          response: '{"id":"TX-889","status":"accepted"}',
        },
      ],
    },
  ];

  const docsMarkdown = `# API Documentation (Prototype)\n\n## GET /portfolio/user/{userId}\n- Fetch user portfolio snapshot\n- Compliance: KYC, PII\n\n## POST /transactions\n- Create a transaction\n- Compliance: AML`;

  const driftScenarios = [
    {
      id: "DRIFT-1",
      title: "transactionAmount added without AML note",
      diff: `+ field: transactionAmount (number)`,
      alert: "Drift detected: Add AML for transactionAmount",
      affects: "/transactions",
      suggestedFix: "Annotate docs: 'Transactions over SGD 5,000 require AML screening.'",
    },
  ];

  const metrics = {
    timeSavedX: 5,
    driftReductionPct: 50,
    riskSavings: 50000,
  };

  const changelog = [
    { ts: "2025-09-06 20:50", msg: "Generated docs for 2 endpoints" },
    { ts: "2025-09-06 21:00", msg: "Simulated drift DRIFT-1" },
  ];

  return { repoMeta, complianceRules, endpoints, docsMarkdown, driftScenarios, metrics, changelog };
})();
