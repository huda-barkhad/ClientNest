# REST v1

[OpenAPI contract](../backend/openapi.json) · Also available at /openapi.json

Send Authorization with Bearer and a provisioned workspace key. Writes use JSON.

| Method | Endpoint         | Purpose                           |
| ------ | ---------------- | --------------------------------- |
| GET    | /api/v1/products | Read workspace records and totals |
| POST   | /api/v1/products | Add product                       |
| POST   | /api/v1/ask      | Ask with scoped sources           |
| PATCH  | /api/v1/products | Reserve one unit                  |
| POST   | /api/v1/vision   | Preview an image draft            |

## Create example

```json
{
  "title": "Linen tote",
  "price": "32.00",
  "stock": "8",
  "category": "Accessories"
}
```

Invalid data returns 400, missing keys 401, restricted operations 403 and missing records 404. An unconfigured model returns 503. Health checks use GET /health.
