# Study Night — Solution (prepared)

This repository is a complete solution scaffold for the Study Night optimization project (Udacity).
It includes:

- `src/` — simple front-end with `index.html`, module code, and minimal styling.
- `test/` — Mocha unit test for `Shuffle.js`.
- `cypress/e2e/` — Cypress end-to-end specs (navigation & forms).
- `gulpfile.js` — Gulp tasks to run Parcel, unit tests and Cypress.
- `package.json` — scripts and devDependencies.

## Quick start (local)

1. Install Node.js (v20 recommended).
2. From the project root:
```bash
npm install
npm run gulp       # starts Parcel dev server (default gulp task)
# In a separate terminal run tests:
npm run test:unit
npx cypress open   # to run e2e interactively, or npm run test:e2e to run headless
```

## Notes

- Delete `node_modules` before creating a zip for submission (this zip already excludes node_modules).
- ESLint & Prettier configs included.
- The provided front-end is minimal but includes the required routes/elements and `data-cy` attributes used by Cypress tests.