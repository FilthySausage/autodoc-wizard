# AutoDoc Wizard (Prototype)

Docs that think compliance. Fintech-focused documentation generator and drift monitor prototype for the CodeNection 2025 "Fix the Docs" challenge by iFAST.

This prototype is FRONTEND-ONLY and HARD-CODED. It simulates the end-to-end experience without any backend integration yet. Perfect for a 5‑min demo.

---

## Track & Problem Statement
- Track: Industry Collaboration
- Problem: Fix the Docs by iFAST

---

## What You’ll See in the Demo
- Enter a GitHub repo URL (any URL works in prototype)
- Click "Generate Docs" to reveal compliance-aware API docs for:
  - GET `/portfolio/user/{userId}` (KYC + PII)
  - POST `/transactions` (AML)
- Click "Simulate Commit" to trigger a regulatory drift scenario:
  - Adds `transactionAmount` without AML note → Alert shown
  - Suggested fix displayed; Mark as Resolved toggles state

---

## Why It Matters (Impact)
- 5x faster doc generation
- 50% fewer documentation drifts
- ~$50,000 annual risk reduction for compliance incidents avoided

---

## How to Run (No Build Required)
1) Open the following file in your browser:
   - `frontend/index.html`
2) That’s it. React and Babel are loaded from CDN; all data is hardcoded in the frontend.

If you prefer a local server (optional), any static server works, e.g.:
- `python -m http.server` (then open `http://localhost:8000/frontend/`)

---

## Prototype Scope (hardcoded)
- Input form: Accepts any GitHub repo URL
- Docs: 2 endpoints with compliance badges (KYC, AML, PII)
- Drift: 1 scenario with alert + suggested fix + resolve flow
- Metrics: Time saved, drifts reduced, risk savings
- Context: Repo meta, authors, last commit, compliance rules

Out of scope for this prototype:
- Real parsing, webhooks, AI calls, backend

---

## UI Walkthrough
1) Hero card: Repo URL + Generate Docs + Simulate Commit
2) Tabs:
   - Docs: Generated markdown + endpoint cards with compliance badges
   - Compliance: 3 rules mapped to endpoints
   - Drift Monitor: Simulate, see alert, view diff, mark resolved, changelog
   - Metrics: 5x faster, 50% fewer drifts, $50K savings
3) Status pill: "Prototype mode (hardcoded)"
4) Toasts for actions, loaders simulated

---

## Hardcoded Data Model
- Repo meta: name, url, lastCommit, authors
- Endpoints:
  - GET `/portfolio/user/{userId}` → Compliance: KYC, PII
  - POST `/transactions` → Compliance: AML
- Compliance Rules (3):
  - RULE-001 KYC required for `userId` (MAS)
  - RULE-002 AML screening for `transactionAmount` > SGD 5,000
  - RULE-003 Mask PII (`userId`) in logs
- Drift Scenario (1):
  - DRIFT-1: `transactionAmount` added without AML note → Alert + suggested fix

---

## File Structure
```
autodoc-wizard/
├─ README.md
├─ .gitignore
└─ frontend/
   ├─ index.html
   ├─ styles/
   │  ├─ globals.css
   │  └─ theme.css
   └─ src/
      ├─ assets/
      │  └─ logo.svg
      ├─ mock/
      │  └─ mockData.js
      ├─ utils/
      │  └─ formatters.js
      ├─ state/
      │  └─ useWizardState.js
      ├─ components/
      │  ├─ Header.jsx
      │  ├─ RepoForm.jsx
      │  ├─ Tabs.jsx
      │  ├─ ComplianceBadge.jsx
      │  ├─ EndpointCard.jsx
      │  ├─ DocsPanel.jsx
      │  ├─ CompliancePanel.jsx
      │  ├─ DriftPanel.jsx
      │  ├─ MetricsBar.jsx
      │  └─ Toast.jsx
      ├─ App.jsx
      └─ index.jsx
```

---

## Rubric Alignment
- Creativity (25%): Compliance badges, drift simulation inside docs UX, suggested fix
- Feasibility (25%): Frontend-only demo; clear path to Flask + webhooks + AI later
- Impact (25%): Shows time saved, drift reduction, risk savings in UI
- Pitching (25%): Clean, focused 5‑min narrative with demo-first flow

---

## 5-Min Pitch Script (Outline)
1) Problem (0:00–0:45): Doc drift in a fast-moving fintech + compliance risk
2) Solution (0:45–2:15): Input repo → Generate docs → Compliance-aware
3) Demo (2:15–3:45): Simulate commit → Alert → Suggested fix → Resolve
4) Impact (3:45–4:30): 10 hours/week saved; $50K risk reduction
5) Close (4:30–5:00): Partner with us to scale with real hooks + AI parsing

---

## Roadmap (Post-Prototype)
- Backend (Flask): GitHub webhook, JavaParser/LangChain/OpenAI formatting
- Parser: PortfolioController.java → endpoints extraction
- Drift engine: Diff checker + mapping to compliance rules
- Deployment: Simple static hosting + backend on a PaaS

---

## License
MIT