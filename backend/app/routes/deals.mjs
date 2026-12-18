import * as controller from "../controllers/deals.mjs";
export const routes = {
  "POST /api/v1/deals": [controller.create, true],
  "PATCH /api/v1/deals": [controller.change, true],
};
