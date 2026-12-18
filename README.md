# CommerceAI

**Manage stock, compare products and reserve units at the current price.**

![Backend](https://github.com/Hudabark20/CommerceAI/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/Hudabark20/CommerceAI/actions/workflows/frontend-ci.yml/badge.svg)

Next.js · Node.js 24+ · SQLite · OpenRouter · GitHub Actions

## Try it in a minute

Add eight linen totes at $32. Reserve one, then verify seven remain. The order keeps the price at reservation time.

Inventory is checked inside each reservation transaction. Product photos can populate draft titles and categories. Only an administrator can set the price and stock.

## Run locally

Install Node.js 24+ and npm. From the repository root, start the API in one terminal.

```sh
cd backend
npm run provision -- demo admin
npm start
```

Copy the generated key privately. Start the UI in a second terminal from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000), enter your key and choose **Continue**. To test read-only access, run `npm run provision -- demo viewer` in backend. A different workspace name creates an isolated dataset.

## Optional AI

Copy [backend/.env.example](backend/.env.example) to `backend/.env`. Set `OPENROUTER_API_KEY` and `AI_DEFAULT_MODEL` to a JSON-capable model and select an image-capable AI_VISION_MODEL for draft extraction. Restart the API. Keep secrets out of the browser and version control. The core workflow works without a model.

Which products are in stock under $40? Try this question after adding matching records. The model receives selected workspace data. Use synthetic data for testing.

## Verification

```sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
```

Stop local servers before E2E and use a disposable DB_FILE. The test creates a demo record. CI tests both services and packages artifacts on pushes and pull requests.

## MVP boundaries

Orders are reservations. Payment capture, shipping and customer checkout are outside this version. This is a single-server MVP with operator-provisioned access. Production use requires key lifecycle management, rate limits, backups and a data retention policy.

[System spec](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [REST API](docs/api.md) · [License](LICENSE)
