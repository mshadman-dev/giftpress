# Requirements Document

## Introduction

This feature initializes the Supabase client library for The Gift Press project — a React + Vite application. The goal is to install the `@supabase/supabase-js` package, create a configured Supabase client module, and provide an environment variable template, without integrating Supabase into any existing React components, without connecting authentication, and without creating any database tables. This establishes a clean, importable foundation for future Supabase-powered features.

## Glossary

- **Supabase_Client**: The singleton instance of the Supabase JS client, created once and exported from `src/lib/supabase/client.js`.
- **Client_Module**: The file `src/lib/supabase/client.js` that initializes and exports the Supabase_Client.
- **Env_Template**: The `.env.example` file at the project root that documents required environment variable keys without values.
- **Vite_Env**: Vite's built-in mechanism for exposing environment variables prefixed with `VITE_` to client-side code via `import.meta.env`.
- **VITE_SUPABASE_URL**: The environment variable holding the Supabase project URL.
- **VITE_SUPABASE_ANON_KEY**: The environment variable holding the Supabase anonymous public key.
- **Build_Toolchain**: The set of scripts defined in `package.json` — `npm run dev`, `npm run build`, and `npm run lint`.

---

## Requirements

### Requirement 1: Install Supabase JS Dependency

**User Story:** As a developer, I want the Supabase JS client library installed as a project dependency, so that I can import and use it in the codebase.

#### Acceptance Criteria

1. THE project `package.json` SHALL list `@supabase/supabase-js` under the `dependencies` field (not `devDependencies` or `peerDependencies`).
2. THE version specifier for `@supabase/supabase-js` in `package.json` SHALL pin to a specific major version (e.g. `^2.x.x`) and SHALL NOT use a wildcard (`*`) or an open range with no upper bound.
3. WHEN `npm install` is run in the project root, THE package manager SHALL exit with code 0 and `@supabase/supabase-js` SHALL be resolvable as an importable ES module from within `src/`.

---

### Requirement 2: Create the Supabase Client Module

**User Story:** As a developer, I want a dedicated Supabase client file at `src/lib/supabase/client.js`, so that any future feature can import a ready-to-use client without re-initialising it.

#### Acceptance Criteria

1. THE Client_Module SHALL export a single Supabase_Client instance as its default export, and that export SHALL resolve to a defined (non-undefined) value at module-load time when both env vars are present.
2. THE Client_Module SHALL initialize the Supabase_Client using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` read exclusively from `import.meta.env`; both values SHALL be non-empty strings when the module is used in a configured environment.
3. THE Client_Module SHALL NOT contain any string literal, template literal, or constant that matches the pattern of a Supabase URL (`https://*.supabase.co`) or an anon key (a JWT string beginning with `eyJ`).
4. THE Client_Module SHALL NOT contain any `import` or `require` statement that references a path inside `src/components/`, `src/pages/`, `src/hooks/`, `src/features/`, `src/data/`, `src/providers/`, or `src/App.jsx`.
5. THE Client_Module SHALL NOT call `supabase.auth.*`, `supabase.realtime.*`, or any schema-migration API at module initialization time.
6. IF `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is absent or empty in the environment, THEN THE Client_Module SHALL still be importable without throwing a module-load error; the exported client MAY be initialized with an undefined or empty-string argument in that case.

---

### Requirement 3: Provide an Environment Variable Template

**User Story:** As a developer onboarding to the project, I want an `.env.example` file at the project root, so that I know exactly which environment variables to set before running the application.

#### Acceptance Criteria

1. THE Env_Template SHALL exist at the project root path `.env.example`.
2. THE Env_Template SHALL contain the key `VITE_SUPABASE_URL` assigned to an empty string (i.e. `VITE_SUPABASE_URL=` with nothing after the `=`).
3. THE Env_Template SHALL contain the key `VITE_SUPABASE_ANON_KEY` assigned to an empty string (i.e. `VITE_SUPABASE_ANON_KEY=` with nothing after the `=`).
4. THE Env_Template SHALL NOT contain any value that is a non-empty, non-placeholder string matching a known credential pattern (e.g. a Supabase URL matching `https://*.supabase.co` or a JWT string beginning with `eyJ`).
5. THE project `.gitignore` SHALL include an entry that prevents a `.env` file (without a suffix) from being committed to version control, so that a developer who copies `.env.example` to `.env` does not accidentally expose real credentials.

---

### Requirement 4: Preserve Existing Application Behaviour

**User Story:** As a developer, I want the Supabase foundation added without touching existing React components, so that the current UI and functionality remain unchanged.

#### Acceptance Criteria

1. THE Client_Module SHALL be a standalone file; no existing source or config file (including but not limited to `src/App.jsx`, `src/main.jsx`, files under `src/components/`, `src/pages/`, `src/features/`, `src/hooks/`, `src/data/`, `src/lib/` (except the new client file itself), `vite.config.js`, and `package.json` scripts) SHALL be modified to import it.
2. WHEN `npm run dev` is executed, THE Build_Toolchain SHALL start the Vite development server and exit the startup phase with no error output and a process that is accepting connections (observable by exit code 0 on a `vite build --mode development` check, or by server readiness output).
3. WHEN `npm run build` is executed, THE Build_Toolchain SHALL complete with exit code 0 and produce a non-empty `dist/` directory.
4. WHEN `npm run lint` is executed, THE Build_Toolchain SHALL complete with exit code 0 and report zero lint errors; lint warnings are permitted.
5. IF `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` are absent from the environment, THEN THE Client_Module SHALL still be importable without throwing a module-load error, and the exported value SHALL be a defined object (not `undefined`).
