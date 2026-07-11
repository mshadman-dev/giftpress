# Implementation Plan: Supabase Foundation

## Overview

Install `@supabase/supabase-js`, create the singleton client module at `src/lib/supabase/client.js`, add the `.env.example` template, guard `.gitignore` against bare `.env` commits, and install Vitest + fast-check for the property-based test. No existing source file is modified. The build and lint toolchain must remain green throughout.

---

## Tasks

- [x] 1. Install `@supabase/supabase-js` as a runtime dependency
  - Run `npm install @supabase/supabase-js@^2` so the package appears under `dependencies` in `package.json` with a `^2.x.x` version specifier
  - Verify `node_modules/@supabase/supabase-js` is present and importable as an ES module
  - _Requirements: 1.1, 1.2, 1.3_

- [x] 2. Create the Supabase client module
  - [x] 2.1 Create `src/lib/supabase/client.js`
    - Import `createClient` from `@supabase/supabase-js`
    - Read `import.meta.env.VITE_SUPABASE_URL ?? ''` and `import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''`
    - Call `createClient(supabaseUrl, supabaseKey)` at module level and assign the result to `supabase`
    - Export `supabase` as the sole default export — no named exports, no re-export of `createClient`
    - The file MUST NOT contain any `https://*.supabase.co` URL literal, any JWT string starting with `eyJ`, any call to `supabase.auth.*` or `supabase.realtime.*`, or any import referencing `src/components/`, `src/pages/`, `src/hooks/`, `src/features/`, `src/data/`, `src/providers/`, or `src/App.jsx`
    - Follow the module-level singleton style used in `src/lib/lenis.js`
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

  - [ ]* 2.2 Write property test for the client factory (Property 1)
    - Install Vitest and fast-check as devDependencies: `npm install --save-dev vitest@^2 @vitest/coverage-v8@^2 fast-check@^3`
    - Add `"test": "vitest --run"` to the `scripts` section in `package.json`
    - Create `src/lib/supabase/__tests__/client.property.test.js`
    - **Property 1: Client factory always returns a defined object**
    - For any `url: string` and `key: string` (including empty strings and arbitrary content), assert that `createClient(url, key)` does not throw and returns a defined, non-null object; use `fc.assert` with `fc.property(fc.string(), fc.string(), ...)` and `{ numRuns: 100 }`
    - **Validates: Requirements 2.1, 2.6, 4.5**

- [x] 3. Add environment variable template and gitignore guard
  - [x] 3.1 Create `.env.example` at the project root
    - File content must be exactly two lines:
      ```
      VITE_SUPABASE_URL=
      VITE_SUPABASE_ANON_KEY=
      ```
    - No comments, no placeholder values, no non-empty credential strings
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [x] 3.2 Amend `.gitignore` to cover the bare `.env` file
    - Check whether a bare `.env` entry (not `*.local` and not `.env.*`) already exists in `.gitignore`
    - If absent, append a single line `.env` to `.gitignore`
    - Do not remove or alter any existing entries
    - _Requirements: 3.5_

- [x] 4. Checkpoint — verify build and lint are still green
  - Run `npm run build` and confirm it exits with code 0 and `dist/` is non-empty
  - Run `npm run lint` and confirm it exits with code 0 with zero errors
  - Ensure all tests pass, ask the user if questions arise.
  - _Requirements: 4.2, 4.3, 4.4_

---

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Task 2.2 requires Vitest and fast-check to be installed first (included in that sub-task)
- The property test directly exercises `createClient` from the SDK — not the module default export — so `import.meta.env` mocking is not required
- No existing source files (`src/App.jsx`, `src/main.jsx`, `vite.config.js`, any component or page) are modified; Requirement 4.1 is enforced by omission
- The `*.local` entry already in `.gitignore` covers `.env.local` but not a bare `.env`, hence the explicit amendment in task 3.2

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "3.1", "3.2"] },
    { "id": 2, "tasks": ["2.2"] }
  ]
}
```
