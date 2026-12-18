# ClientNest

**Customer relationship management SaaS**

Organize client contacts, schedule follow-ups and track deals through the sales pipeline.

![Backend](https://github.com/huda-barkhad/ClientNest/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/huda-barkhad/ClientNest/actions/workflows/frontend-ci.yml/badge.svg)

## Explore ClientNest

[Frontend](frontend/src/features/deals/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [Models](backend/app/models/) · [Services](backend/app/services/) · [API reference](docs/api.md)

**Follow a request**

[routes/deals.mjs](backend/app/routes/deals.mjs) → [controllers/deals.mjs](backend/app/controllers/deals.mjs) → [services/deals.mjs](backend/app/services/deals.mjs) → [repositories/deals.mjs](backend/app/repositories/deals.mjs)

## What you can do

- Manage contacts by name, company and email.
- Track opportunities from initial lead through proposal to Won or Lost.
- Review due follow-ups, open pipeline value and closed sales in USD.

## Try it locally

Install Node.js 24+ with npm. In one terminal, run the following from the project root.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Save the generated key privately. The optional seed imports three contacts and twelve deals once per workspace. In a second terminal, start the frontend from the project root.

~~~sh
cd frontend
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the key. Use a fresh workspace name instead of demo for an empty workspace. To add a viewer, run npm run provision -- demo viewer inside backend.

## Walkthrough

Create a contact and add a $1,200 opportunity. Move it to Proposal and then Won. Its value leaves the open pipeline and enters the won total.

## How it works

| Layer | Implementation |
|---|---|
| UI | Next.js App Router, React, feature components |
| API | Node.js REST, controllers, role checks, validation |
| Storage | SQLite, tenant-scoped repositories, migrations |
| Assistant | Optional OpenRouter integration with scoped citations |
| Tests | Node test runner, Playwright, GitHub Actions |

Copy [backend/.env.example](backend/.env.example) to backend/.env for optional AI. Set OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The server sends selected records and questions to OpenRouter only on request. Keep keys private and use fictional data.

## Checks

~~~sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
~~~

Stop local servers before browser tests and use a disposable database. CI builds and tests both layers.

## Sample scope

Each deal has one contact and one next follow-up date. No email is sent and no payment is collected. This learning project uses operator-issued workspace keys. Add rate limits, credential rotation and backups before production use.

**Demo timeline · October – December 2026.** The [sample records](backend/fixtures/deals.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
