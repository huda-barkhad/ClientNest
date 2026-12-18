# ClientNest client samples

Plain JavaScript modules for working with contacts and deals. The folder contains source code, executable examples and tests. There is no browser entry point, rendering framework or build step.

## Start with a report

From this directory, run these commands with Node.js 24 or later.

~~~sh
npm run sample
npm test
~~~

[offline.mjs](examples/offline.mjs) reads fictional [deals](../backend/fixtures/deals.json) and returns a JSON report for each contact. It does not need credentials, a database or a network connection.

## Read the source

~~~text
frontend/
├── examples/                  Offline report and read-only API script
├── src/
│   ├── config/                Versioned API resource names
│   ├── constants/             Accepted deal states
│   ├── features/
│   │   ├── contacts/        Contact validation
│   │   └── deals/           Filters, input checks and pipeline calculations
│   ├── services/              HTTP transport and domain operations
│   ├── stores/                In-memory workspace snapshots
│   ├── utils/                 Fixture conversion
│   ├── validators/            Shared input constraints
│   └── index.mjs              Public module exports
└── tests/                     Client and business-rule tests
~~~

| File | Responsibility |
| --- | --- |
| [Public exports](src/index.mjs) | Import the client, selectors, statuses and summary functions. |
| [Contact checks](src/features/contacts/validate.mjs) | Validate the parent fields before a request. |
| [Deal checks](src/features/deals/validate.mjs) | Check input and allowed state changes. |
| [Selectors](src/features/deals/selectors.mjs) | Select one contact by ID and search by text. |
| [Pipeline calculation](src/features/deals/pipeline.mjs) | Derive the report from the selected records. |
| [Service](src/services/deals.mjs) | Run REST operations and update local state after success. |
| [Store](src/stores/workspace.mjs) | Copy snapshots and unsubscribe listeners when no longer needed. |

## How the calculation works

- A contact has a name, company and email. Each deal has an amount, one follow-up date and a note.
- Lead, Qualified and Proposal count toward the open pipeline. Won and Lost are closed states.
- The report returns active value, closed wins and a date-ordered list of follow-ups due today or earlier. It does not send messages.
- Example: two open opportunities for $1,200 and $800 total $2,000. Mark the first Won and the second Lost. The open value falls to zero and the won total becomes $1,200.

## Read a running API

Start the [backend](../backend/README.md). Set WORKSPACE_KEY in the process environment and run npm run live. The script reads one workspace and prints reports. API_URL defaults to http://127.0.0.1:4000. Use HTTPS for remote endpoints. The client refuses redirects.

See the [main guide](../README.md) for a write example and the [integration test](../tests/client-api.test.mjs) for an isolated run.
