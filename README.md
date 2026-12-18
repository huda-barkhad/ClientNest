# ClientNest

**Customer relationship management SaaS · JavaScript code samples**

![Client tests](https://github.com/huda-barkhad/ClientNest/actions/workflows/frontend-ci.yml/badge.svg) ![Backend tests](https://github.com/huda-barkhad/ClientNest/actions/workflows/backend-ci.yml/badge.svg)

Maintain a contact list, track sales opportunities and plan the next follow-up. The sample separates active pipeline value from won and lost deals, with one contact per opportunity.

This repository contains a headless JavaScript client and a Node.js REST API. The examples run from the command line. There are no web pages, CSS files or visual components.

[Client source](frontend/src/) · [Examples](frontend/examples/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [OpenAPI](backend/openapi.json)

## Run the sample

Use Node.js 24 or later. Run the following from the repository root. The sample uses only built-in modules and fictional data. It does not require an install step, account, API key or server.

~~~sh
npm run sample --prefix frontend
~~~

The [offline script](frontend/examples/offline.mjs) reads twelve records across three contacts. It validates the data, groups records by parent ID and prints a JSON array. Here is the first object from that output.

~~~json
{
  "contact": "Amina Ali",
  "open": 2,
  "pipelineCents": 125000,
  "wonCents": 62500,
  "due": [
    "Website discovery",
    "Landing page"
  ]
}
~~~

The report uses 1 December 2026 as the follow-up date. A deal due on that date appears in due unless the status is Won or Lost. Monetary values use cents.

## Business rules

1. A contact has a name, company and email. Each deal has an amount, one follow-up date and a note.
2. Lead, Qualified and Proposal count toward the open pipeline. Won and Lost are closed states.
3. The report returns active value, closed wins and a date-ordered list of follow-ups due today or earlier. It does not send messages.

> Example: two open opportunities for $1,200 and $800 total $2,000. Mark the first Won and the second Lost. The open value falls to zero and the won total becomes $1,200.

Allowed deal states are **Lead**, **Qualified**, **Proposal**, **Won**, **Lost**. The sample accepts any listed destination. The server validates each change and checks the caller’s workspace.

## Follow a complete example

A salesperson records a contact, opens a new opportunity and marks it won. The recorded amount moves from the open pipeline to the won total.

The [client-to-API test](tests/client-api.test.mjs) runs this sequence against an in-memory database. It opens a temporary port and closes it when the test ends.

~~~sh
node --test tests/client-api.test.mjs
~~~

To issue real writes against a local test workspace, start the backend as described below. Set WORKSPACE_KEY in your process environment and save this snippet as a local .mjs file in the repository root. Every execution creates new records.

~~~js
import { connect } from "./frontend/src/index.mjs";

const api = connect({ key: process.env.WORKSPACE_KEY });
const parent = await api.createContact({
  "title": "Amina Ali",
  "company": "Orchid Studio",
  "email": "amina@example.com"
});
const record = await api.addDeal({
  parentId: parent.createdId,
  ...{
    "title": "Website discovery",
    "followUp": "2026-10-02",
    "amount": "250",
    "notes": "Schedule a discovery call."
  }
});
const result = await api.changeStatus({
  id: record.createdId,
  status: "Won"
});
console.log(result.groups.find(g => g.id === parent.createdId).metrics);
~~~

## Where to read the code

| Question | Start here |
| --- | --- |
| How is a contact validated? | [Client validator](frontend/src/features/contacts/validate.mjs) and [API model](backend/app/models/contact.mjs) |
| How are deals selected? | [Selectors](frontend/src/features/deals/selectors.mjs) |
| Where is the pipeline report calculated? | [Client report](frontend/src/features/deals/pipeline.mjs) and [server metrics](backend/app/services/analytics.mjs) |
| What happens after an API call? | [Client service](frontend/src/services/deals.mjs) and [workspace store](frontend/src/stores/workspace.mjs) |
| How are database reads scoped? | [Repository](backend/app/repositories/deals.mjs) and [schema](backend/migrations/001.sql) |

### Request path

[Deal service](frontend/src/services/deals.mjs) → [router](backend/app/routes/index.mjs) → [controller](backend/app/controllers/deals.mjs) → [business service](backend/app/services/deals.mjs) → [SQLite repository](backend/app/repositories/deals.mjs)

The API derives the workspace from the bearer key. A request body cannot select another workspace. Successful writes return a new snapshot. A failed write leaves the previous client snapshot untouched.

## Run the API locally

From the repository root, use a terminal to provision a disposable administrator key, seed the workspace and start the server.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the generated key private. The seed runs once per workspace and can be skipped to start empty. The default database is clientnest.sqlite in the backend working directory. The server binds to 127.0.0.1 on port 4000.

In another terminal at the repository root, supply the key as WORKSPACE_KEY and run the read-only example.

~~~sh
npm run live --prefix frontend
~~~

| Role | Permissions |
| --- | --- |
| Admin | Create contacts, add deals and change deal status. |
| Viewer | Read workspace data and reports without changing records. |

Create a second key with npm run provision -- demo viewer from the backend directory. Use it to verify that a write returns HTTP 403.

## REST endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Check the server without credentials. |
| GET | /api/v1/workspace | Read the current workspace and calculated metrics. |
| POST | /api/v1/contacts | Create a contact and return its ID. |
| POST | /api/v1/deals | Add a deal using parentId. |
| PATCH | /api/v1/deals | Change a status using id and status. |
| POST | /api/v1/ask | Ask a question about one contact. |

### Optional assistant

The ordinary report, state transitions and tests require no model. For an assistant request, copy [backend/.env.example](backend/.env.example) to backend/.env and configure OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The backend sends selected workspace records and a question to OpenRouter. It validates returned reference IDs and stores the exchange locally. Use fictional records and never commit credentials.

## Verify the project

~~~sh
npm test --prefix frontend
npm test --prefix backend
node --test tests/client-api.test.mjs
~~~

The client suite covers validation, reporting, denied requests and snapshot isolation. The API suite checks role boundaries, malformed inputs and workspace isolation. The integration test uses a real local HTTP server. [Client CI](.github/workflows/frontend-ci.yml) and [backend CI](.github/workflows/backend-ci.yml) run on pushes and pull requests.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing workspace key | Run the offline sample, or provide WORKSPACE_KEY to the live script. |
| Connection refused | Start the API and check API_URL and PORT. |
| HTTP 401 or 403 | Verify the key belongs to this database and has the required role. |
| HTTP 404 on a record | Check the ID against the current workspace snapshot. |
| Empty report | Seed the same workspace that issued the key, or add deals manually. |

## Scope and sample data

Each deal has one contact and one next follow-up date. No email is sent and no payment is collected. The sample uses operator-issued keys. Production use would require key rotation, rate limiting, backups and a retention policy.

**Demo timeline · October – December 2026.** The [sample records](backend/fixtures/deals.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
