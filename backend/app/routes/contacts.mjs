import * as controller from "../controllers/contacts.mjs";
export const routes = { "POST /api/v1/contacts": [controller.create, true] };
