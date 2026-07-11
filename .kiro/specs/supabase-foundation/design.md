# Design Document

## Overview

This design establishes the Supabase client foundation for The Gift Press — a React 19 + Vite 8
application. The scope is intentionally minimal: install `@supabase/supabase-js`, create a single
client module that reads credentials from Vite's environment system, provide an `.env.example`
template, and ensure `.gitignore` covers `.env`. No existing source file is modified.

The central design goal is a zero-footprint integration: future features import the client; the
foundation itself does nothing at runtime beyond initialising the SDK singleton.

---

## Architecture

The new code lives entirely in a single new file plus two project-root artifacts:

```
project root
├── .env.example          ← new: documents required env vars with empty values
├── .gitignore            ← existing: gains one entry for .env (bare, no suffix)
└── src/
    └── lib/
        └── supabase/
            └── client.js ← new: singleton Supabase client
```

Vite exposes environment variables prefixed with `VITE_` to client-side code through
`import.meta.env`. The client module reads those variables at module-load time and passes them to
`createClient()` from `@supabase/supabase-js`. The resulting singleton is the default export,
matching the pattern used in `src/lib/lenis.js` where module-level state is initialised once and
re-used.

```mermaid
flowchart LR
    ENV[.env / Vite env system]
    CLIENT[src/lib/supabase/client.js]
    FUTURE[Future feature modules]

    ENV -->|import.meta.env.VITE_SUPABASE_URL\nimport.meta.env.VITE_SUPABASE_ANON_KEY| CLIENT
    CLIENT -->|default export: supabase| FUTURE
```

There are no circular dependencies, no side-effects other than the `createClient()` call, and no
coupling to React's component tree.

---

## Components and Interfaces

### `src/lib/supabase/client.js`

**Responsibility:** Initialise and export the Supabase client singleton.

**Public interface:**

```js
// Default export — the initialised SupabaseClient instance
export default supabase;
```

**Internal structure (pseudocode):**

```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL  ?? ''
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase
```

Design decisions:
- **Nullish coalescing to empty string** — `createClient` accepts empty strings without throwing;
  this satisfies requirement 2.6 / 4.5 (importable even when env vars are absent).
- **No validation guard / error throw at module load** — a thrown error during module evaluation
  would break any route that lazy-imports this module, even routes that never touch Supabase.
  Validation and user-facing error handling is deferred to the call site.
- **No re-export of `createClient`** — consumers should use the singleton, not create additional
  instances.
- **Style follows `src/lib/lenis.js`** — module-level variable declaration, single default export,
  no class wrappers.

### `.env.example`

Documents the two required keys with empty values:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

No comments, no placeholders, no real credentials. Matches the minimal pattern common in Vite
projects.

### `.gitignore` amendment

A single line `.env` is appended to the existing `.gitignore`. The file currently contains
`*.local` which covers `.env.local` but not the bare `.env` file that a developer copies from
`.env.example`.

---

## Data Models

This feature introduces no database tables, no TypeScript types, and no runtime data structures
beyond the `SupabaseClient` instance produced by the SDK. The shape of that object is owned and
documented by `@supabase/supabase-js`.

The environment variables consumed by this module are:

| Variable              | Type   | Source                | Description                       |
|-----------------------|--------|-----------------------|-----------------------------------|
| `VITE_SUPABASE_URL`   | string | `.env` / CI env       | Supabase project REST endpoint URL |
| `VITE_SUPABASE_ANON_KEY` | string | `.env` / CI env   | Supabase anonymous public key (JWT) |

Both are treated as opaque strings by the client module; no parsing or validation is performed
at this layer.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a
system — essentially, a formal statement about what the system should do. Properties serve as the
bridge between human-readable specifications and machine-verifiable correctness guarantees.*

**PBT applicability assessment:** The client module contains one meaningful function-like
behaviour: a factory that maps two string arguments (URL, key) to a client object. That mapping
should satisfy one universal invariant regardless of input values, making it a suitable candidate
for property-based testing. All other acceptance criteria in this feature are static configuration
checks (SMOKE / EXAMPLE / INTEGRATION) that do not benefit from randomised iteration.

---

### Property 1: Client factory always returns a defined object

*For any* combination of `supabaseUrl` and `supabaseKey` string values — including empty strings,
strings that are not valid Supabase credentials, and strings of arbitrary length — calling
`createClient(supabaseUrl, supabaseKey)` SHALL return a defined, non-null object and SHALL NOT
throw a synchronous exception.

**Validates: Requirements 2.1, 2.6, 4.5**

---

## Error Handling

| Scenario | Behaviour | Rationale |
|---|---|---|
| `VITE_SUPABASE_URL` absent from env | Module still loads; `createClient` receives `''` | Prevents hard build failures in CI environments that have not yet configured Supabase |
| `VITE_SUPABASE_ANON_KEY` absent from env | Module still loads; `createClient` receives `''` | Same as above |
| Both vars absent | Module still loads; client object is defined but will return auth/API errors on use | Errors are surfaced at the call site, not at module evaluation |
| Invalid URL format | `@supabase/supabase-js` handles internally; no special handling at this layer | Out of scope for the foundation — handled by Supabase SDK |
| Network unavailable | No runtime effect at module load; errors surface when methods are called | Deferred to call site |

No `try/catch` blocks are needed in the client module. The `createClient` call is synchronous and
does not throw for empty-string arguments.

---

## Testing Strategy

### PBT applicability

Property-based testing applies **only** to Property 1 above — the invariant that `createClient`
always returns a defined object for any string inputs. All other acceptance criteria are verified
with smoke tests, example-based unit tests, or integration checks.

### Test framework recommendation

No test framework is currently installed. The recommended setup for this project:

- **[Vitest](https://vitest.dev/)** — zero-config with Vite, same `import.meta.env` mocking
  primitives, ESM-native.
- **[fast-check](https://fast-check.io/)** — property-based testing library for JavaScript/TypeScript,
  pairs cleanly with Vitest.

Install commands (when ready to add tests):

```bash
npm install --save-dev vitest@^2 @vitest/coverage-v8@^2 fast-check@^3
```

Add to `package.json` scripts:

```json
"test": "vitest --run"
```

### Smoke tests (no framework needed beyond Node assert or Vitest)

| Test | Assertion | Requirement |
|---|---|---|
| `package.json` has `@supabase/supabase-js` in `dependencies` | JSON parse + key existence | 1.1 |
| Version string matches `^X.Y.Z` semver range pattern | Regex match | 1.2 |
| `@supabase/supabase-js` is importable as an ES module | Dynamic import resolves | 1.3 |
| `src/lib/supabase/client.js` source contains no Supabase URL literal | Source regex scan | 2.3 |
| `src/lib/supabase/client.js` source contains no JWT literal (`eyJ…`) | Source regex scan | 2.3 |
| `src/lib/supabase/client.js` source contains no forbidden imports | Source regex scan | 2.4 |
| `src/lib/supabase/client.js` source contains no `supabase.auth` / `supabase.realtime` calls | Source regex scan | 2.5 |
| `.env.example` exists at project root | `fs.existsSync` | 3.1 |
| `.gitignore` contains a bare `.env` entry | Source scan | 3.5 |
| No existing source file imports `src/lib/supabase/client.js` | Source scan across `src/` | 4.1 |

### Example-based unit tests

| Test | Assertion | Requirement |
|---|---|---|
| `.env.example` contains `VITE_SUPABASE_URL=` (empty value) | String includes | 3.2 |
| `.env.example` contains `VITE_SUPABASE_ANON_KEY=` (empty value) | String includes | 3.3 |
| `.env.example` contains no credential-pattern values | Regex scan | 3.4 |
| `client.js` reads from `import.meta.env.VITE_SUPABASE_URL` | Source text check | 2.2 |
| `client.js` reads from `import.meta.env.VITE_SUPABASE_ANON_KEY` | Source text check | 2.2 |

### Property-based test

```
Feature: supabase-foundation, Property 1: client factory always returns a defined object

For any url: string and key: string (including empty strings and arbitrary content),
  createClient(url, key) should not throw and should return a defined, non-null object.

Minimum iterations: 100
PBT library: fast-check
```

Implementation sketch (Vitest + fast-check):

```js
// src/lib/supabase/__tests__/client.property.test.js
import { describe, it } from 'vitest'
import * as fc from 'fast-check'
import { createClient } from '@supabase/supabase-js'

describe('supabase-foundation', () => {
  // Feature: supabase-foundation, Property 1: client factory always returns a defined object
  it('createClient returns a defined object for any string inputs', () => {
    fc.assert(
      fc.property(fc.string(), fc.string(), (url, key) => {
        let result
        expect(() => { result = createClient(url, key) }).not.toThrow()
        expect(result).toBeDefined()
        expect(result).not.toBeNull()
      }),
      { numRuns: 100 }
    )
  })
})
```

### Integration tests

| Test | How | Requirement |
|---|---|---|
| `npm run build` exits 0 and `dist/` is non-empty | CI step / shell assertion | 4.3 |
| `npm run lint` exits 0 with zero errors | CI step | 4.4 |
| `npm run dev` starts without error output | CI step (vite build --mode development) | 4.2 |

Integration tests are run as CI pipeline steps rather than in-process unit tests; they verify
the full toolchain behaviour and are not repeated beyond 1–2 executions.
