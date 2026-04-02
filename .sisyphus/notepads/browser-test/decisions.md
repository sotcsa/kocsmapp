## Architectural decisions and rationale (orchestration)

- Decision: Use a lightweight static HTTP server to host the app during Playwright tests (serve.js in tests/browser/). Rationale: avoids backend dependencies and mirrors real browser environment.
- Decision: Scope tests to core UI paths (load, map render, markers, sidebar, filter, theme, responsiveness) and avoid modifying application code.
- Decision: Execute tests in two viewports via Playwright employees; Desktop and Mobile profiles for coverage.
