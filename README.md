# AutoDoc Wizard

Compliance‑aware API documentation with drift monitoring.

---

## Features
* __Compliance‑aware docs__: Surfaces KYC/AML/PII context alongside each endpoint.
* __Drift monitoring__: Highlights documentation gaps when endpoints evolve (e.g., new fields missing AML notes).
* __Clear guidance__: Inline suggested fixes and changelog view.
* __Responsive UI__: Works across desktop and mobile.
* __Light/Dark mode__: Automatic (system) with manual toggle.

---

## Quick Start
Open `frontend/index.html` in your browser.

Optional: serve as a static site (for nice URLs), e.g.:
```
python -m http.server
# then open http://localhost:8000/frontend/
```

---

## Using AutoDoc Wizard
1. __Input__: Paste your repository URL.
2. __Generate__: Click "Generate Docs" to view endpoints and compliance notes.
3. __Drift Monitor__: Click "Run Drift Check" to analyze recent changes and, if needed, apply the suggested fix.
4. __Metrics__: Review time savings, drift reductions, and risk reductions.

Included examples:
* __GET__ `/portfolio/user/{userId}` — KYC + PII
* __POST__ `/transactions` — AML

---

## Interface Overview
* __Header__: Brand + theme toggle (Light/Dark).
* __Repo Panel__: URL input, Generate Docs, Run Drift Check.
* __Tabs__:
  * __Docs__: Markdown preview + endpoint cards with compliance badges.
  * __Compliance__: Rules mapped to affected endpoints.
  * __Drift Monitor__: Alert banner, diff preview, resolve action, and changelog.
  * __Metrics__: Efficiency and risk KPIs.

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

## License
MIT