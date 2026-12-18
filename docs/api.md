# ClientNest REST API

[OpenAPI schema](../backend/openapi.json) · [Local schema](http://localhost:4000/openapi.json)

Send a bearer workspace key in the Authorization header and JSON for writes. GET /health is public.

| Method | Path | Action |
|---|---|---|
| GET | /api/v1/workspace | List records and metrics |
| POST | /api/v1/contacts | Create contact |
| POST | /api/v1/deals | Create deal |
| PATCH | /api/v1/deals | Set status |
| POST | /api/v1/ask | Ask about one contact |

## Create a contact

POST /api/v1/contacts

~~~json
{
  "title": "Amina Ali",
  "company": "Orchid Studio",
  "email": "amina@example.com"
}
~~~

## Create a deal

Use the returned createdId as parentId in POST /api/v1/deals.

~~~json
{
  "title": "Website redesign",
  "amount": "1200.00",
  "followUp": "2026-11-10",
  "notes": "Send a revised proposal.",
  "parentId": 1
}
~~~

## Status values

Lead · Qualified · Proposal · Won · Lost

PATCH /api/v1/deals accepts id and status. Missing credentials return 401, restricted actions 403 and unknown or foreign records 404.
