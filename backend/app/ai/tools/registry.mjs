import { check } from "../../core/security.mjs";
import * as service from "../../modules/products/service.mjs";
export const toolName = "get_catalog_and_orders";
export function execute(user, name, args) {
  check(
    name === toolName &&
      args &&
      typeof args === "object" &&
      !Array.isArray(args) &&
      Object.keys(args).length === 0,
    400,
    "Unsupported tool or arguments",
  );
  return (query) => {
    const { metrics, rows, orders } = service.snapshot(user);
    return rows
      .slice(0, 30)
      .map((row) => ({
        ref: String(row.id),
        ...row,
        workspaceMetrics: metrics,
        orders: orders.filter((o) => o.product === row.id).slice(0, 3),
      }));
  };
}
