// Hardcoded data (no backend) with multiple datasets
(function(){
  const wealth = {
    repoMeta: {
      name: "ifast-wealth-api",
      url: "https://github.com/example/ifast-wealth-api",
      lastCommit: "c2a4f1b",
      authors: ["devA", "devB"],
    },
    complianceRules: [
      { id: "RULE-001", title: "KYC required for userId (MAS)", appliesTo: ["/portfolio/user/{userId}"], type: "KYC" },
      { id: "RULE-002", title: "AML screening for transactionAmount > SGD 5,000", appliesTo: ["/transactions"], type: "AML" },
      { id: "RULE-003", title: "Mask PII in logs (userId)", appliesTo: ["/portfolio/user/{userId}", "/transactions"], type: "PII" },
    ],
    endpoints: [
      { method: "GET", path: "/portfolio/user/{userId}", summary: "Fetch user portfolio snapshot", params: [{ name: "userId", in: "path", type: "string", required: true }], responses: [{ code: 200, body: { positions: [], nav: 12345.67 } }], compliance: ["KYC", "PII"], examples: [{ curl: "curl -X GET https://api.ifast.com/portfolio/user/USR-123", response: '{"positions":[],"nav":12345.67}' }] },
      { method: "POST", path: "/transactions", summary: "Create a transaction", body: [{ name: "transactionAmount", type: "number" }, { name: "currency", type: "string" }, { name: "timestamp", type: "string" }], responses: [{ code: 201, body: { id: "TX-889", status: "accepted" } }], compliance: ["AML"], examples: [{ curl: "curl -X POST https://api.ifast.com/transactions -d '{\"transactionAmount\":6500,\"currency\":\"SGD\",\"timestamp\":\"2025-09-06T10:00:00Z\"}'", response: '{"id":"TX-889","status":"accepted"}' }] },
    ],
    docsMarkdown: `# API Documentation\n\n## GET /portfolio/user/{userId}\n- Fetch user portfolio snapshot\n- Compliance: KYC, PII\n\n## POST /transactions\n- Create a transaction\n- Compliance: AML`,
    driftScenarios: [ { id: "DRIFT-1", title: "transactionAmount added without AML note", diff: `+ field: transactionAmount (number)`, alert: "Drift detected: Add AML for transactionAmount", affects: "/transactions", suggestedFix: "Annotate docs: 'Transactions over SGD 5,000 require AML screening.'" } ],
    metrics: { timeSavedX: 5, driftReductionPct: 50, riskSavings: 50000 },
    changelog: [ { ts: "2025-09-06 20:50", msg: "Documentation generated for 2 endpoints" }, { ts: "2025-09-06 21:00", msg: "Drift detected: DRIFT-1" } ],
  };

  const payments = {
    repoMeta: { name: "payments-gateway", url: "https://github.com/example/payments-gateway", lastCommit: "9d3b7aa", authors: ["payDev1"] },
    complianceRules: [
      { id: "RULE-010", title: "PCI: Do not log or store raw PAN; use tokens", appliesTo: ["/payments", "/refunds"], type: "PCI" },
      { id: "RULE-011", title: "AML: Flag payments > SGD 10,000", appliesTo: ["/payments"], type: "AML" },
    ],
    endpoints: [
      { method: "POST", path: "/payments", summary: "Initiate a payment", body: [{ name: "amount", type: "number" }, { name: "currency", type: "string" }, { name: "cardToken", type: "string" }], responses: [{ code: 201, body: { id: "PMT-101", status: "processing" } }], compliance: ["PCI", "AML"], examples: [{ curl: "curl -X POST https://api.example.com/payments -H 'Idempotency-Key: abc' -d '{\"amount\":12000,\"currency\":\"SGD\",\"cardToken\":\"tok_123\"}'", response: '{"id":"PMT-101","status":"processing"}' }] },
      { method: "GET", path: "/payments/{paymentId}", summary: "Retrieve payment status", params: [{ name: "paymentId", in: "path", type: "string", required: true }], responses: [{ code: 200, body: { id: "PMT-101", status: "succeeded" } }], compliance: ["PCI"], examples: [{ curl: "curl https://api.example.com/payments/PMT-101", response: '{"id":"PMT-101","status":"succeeded"}' }] },
    ],
    docsMarkdown: `# Payments API\n\nAuthentication: Bearer token\nIdempotency: Use Idempotency-Key for POST /payments\nErrors: Standard RFC7807 problem+json\n\n## POST /payments\n- Initiate a payment\n- Compliance: PCI, AML\n\n## GET /payments/{paymentId}\n- Retrieve payment status\n- Compliance: PCI`,
    driftScenarios: [ { id: "DRIFT-2", title: "cardToken renamed, PCI note missing", diff: `~ field: cardToken -> cardReference`, alert: "Drift detected: Add PCI note for cardReference", affects: "/payments", suggestedFix: "Document tokenization and explicitly state no PAN handled." } ],
    metrics: { timeSavedX: 6, driftReductionPct: 52, riskSavings: 62000 },
    changelog: [ { ts: "2025-09-06 19:20", msg: "Docs refreshed for Payments endpoints" } ],
  };

  const kyc = {
    repoMeta: { name: "kyc-service", url: "https://github.com/example/kyc-service", lastCommit: "77af0ee", authors: ["kycBot", "auditor"] },
    complianceRules: [
      { id: "RULE-020", title: "KYC verification required before portfolio access", appliesTo: ["/kyc/verify"], type: "KYC" },
      { id: "RULE-021", title: "PII masking in logs (userId, idNumber)", appliesTo: ["/kyc/verify"], type: "PII" },
    ],
    endpoints: [
      { method: "POST", path: "/kyc/verify", summary: "Verify identity for a user", body: [{ name: "userId", type: "string" }, { name: "idDocumentType", type: "string" }, { name: "idNumber", type: "string" }], responses: [{ code: 200, body: { status: "verified" } }], compliance: ["KYC", "PII"], examples: [{ curl: "curl -X POST https://api.example.com/kyc/verify -d '{\"userId\":\"USR-1\",\"idDocumentType\":\"NRIC\",\"idNumber\":\"S123***Z\"}'", response: '{"status":"verified"}' }] },
    ],
    docsMarkdown: `# KYC Service\n\n## POST /kyc/verify\n- Verify identity using document info\n- Compliance: KYC, PII\n\nNotes:\n- Ensure masking of PII in logs\n- Retain only minimal attributes per MAS TRM`,
    driftScenarios: [ { id: "DRIFT-3", title: "Added 'dob' without PII note", diff: `+ field: dob (string)`, alert: "Drift detected: Add PII note for dob", affects: "/kyc/verify", suggestedFix: "Mask dob in logs and restrict usage per policy." } ],
    metrics: { timeSavedX: 4, driftReductionPct: 48, riskSavings: 40000 },
    changelog: [ { ts: "2025-09-06 20:10", msg: "KYC verification endpoint documented" } ],
  };

  const market = {
    repoMeta: { name: "market-data", url: "https://github.com/example/market-data", lastCommit: "1b22a89", authors: ["quantDev"] },
    complianceRules: [ { id: "RULE-030", title: "PII: avoid user identifiers in query logs", appliesTo: ["/quotes"], type: "PII" } ],
    endpoints: [
      { method: "GET", path: "/quotes", summary: "Get quotes for symbols", params: [{ name: "symbols", in: "query", type: "string", required: true }], responses: [{ code: 200, body: [{ symbol: "AAPL", price: 190.21 }] }], compliance: ["PII"], examples: [{ curl: "curl 'https://api.example.com/quotes?symbols=AAPL,TSLA'", response: '[{"symbol":"AAPL","price":190.21},{"symbol":"TSLA","price":251.39}]' }] },
      { method: "GET", path: "/candles", summary: "Historical OHLC candles", params: [{ name: "symbol", in: "query", type: "string", required: true }, { name: "interval", in: "query", type: "string", required: true }], responses: [{ code: 200, body: [{ t: 1693987200, o: 1, h: 2, l: 0.5, c: 1.5 }] }], compliance: [], examples: [{ curl: "curl 'https://api.example.com/candles?symbol=AAPL&interval=1d'", response: '[{"t":1693987200,"o":1,"h":2,"l":0.5,"c":1.5}]' }] },
    ],
    docsMarkdown: `# Market Data API\n\nOverview:\nReal‑time and historical market data endpoints.\n\nUsage:\n- Rate limits: 60 req/min\n- Caching: ETag supported\n- Errors: RFC7807\n\n## GET /quotes\n- Get quotes for symbols (comma‑separated)\n- Compliance: PII (avoid storing user IDs in logs if proxied)\n\n## GET /candles\n- Retrieve historical OHLC candles`,
    driftScenarios: [ { id: "DRIFT-4", title: "symbols param renamed without note", diff: `~ query: symbols -> tickers`, alert: "Drift detected: Update docs for 'tickers' query", affects: "/quotes", suggestedFix: "Document alias and deprecation window." } ],
    metrics: { timeSavedX: 3, driftReductionPct: 40, riskSavings: 30000 },
    changelog: [ { ts: "2025-09-06 18:30", msg: "Market Data endpoints published" } ],
  };

  window.MockDataSets = { wealth, payments, kyc, market };
  // Backward compatibility default
  window.MockData = wealth;
})();
