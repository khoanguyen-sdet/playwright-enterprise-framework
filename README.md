# 🎭 Playwright Enterprise E2E Framework

> Production-ready TypeScript + Playwright test automation architecture engineered for zero-flake CI/CD quality gates.

## ✨ Key Architectural Highlights
- **Page Object Model (POM) + Custom Fixtures**: Strict separation of selectors, actions, and assertions via `test.extend`.
- **CI Sharding & Blob Report Merging**: Parallel matrix execution in GitHub Actions with unified HTML + JUnit reports.
- **Rich Failure Diagnostics**: Automatic Playwright Trace Viewer (`on-first-retry`), screenshots, and video retention.
- **Strict TypeScript**: Path aliases (`@pages/*`, `@fixtures/*`) and pre-test `tsc --noEmit` verification.

## 🚀 Quick Start

```bash
npm install
npx playwright install
npm run test:smoke
```

## 📁 Project Structure
```text
├── .github/workflows/playwright.yml   # Sharded CI pipeline + report merge
├── src/
│   ├── fixtures/testFixtures.ts       # Dependency-injected page fixtures
│   └── pages/                         # Typed Page Objects (BasePage, LoginPage)
├── tests/smoke/                       # Tagged @smoke test suites
├── playwright.config.ts               # Multi-browser & telemetry config
└── tsconfig.json
```
