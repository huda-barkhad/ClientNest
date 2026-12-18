import { list as groups } from "../repositories/contacts.mjs";
import { list as records } from "../repositories/deals.mjs";
import { summarize } from "./analytics.mjs";
export function snapshot(user) {
  const rows = records(user);
  return {
    workspace: user.tenant,
    role: user.role,
    groups: groups(user.tenant).map((g) => ({
      ...g,
      metrics: summarize(rows.filter((r) => r.parentId === g.id)),
    })),
    rows,
  };
}
