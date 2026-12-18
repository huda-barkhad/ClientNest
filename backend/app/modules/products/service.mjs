import { authorize, check, text } from "../../core/security.mjs";
import { transaction } from "../../database/connection.mjs";
import * as repo from "./repository.mjs";
export function money(value) {
  check(
    typeof value === "string" && /^\d{1,8}(\.\d{1,2})?$/.test(value),
    400,
    "Enter a positive USD amount with at most two decimals",
  );
  const [a, b = ""] = value.split(".");
  const cents = Number(a) * 100 + Number(b.padEnd(2, "0"));
  check(cents > 0);
  return cents;
}
export function validate(input) {
  const title = text(input.title);
  check(/^\d{1,6}$/.test(input.stock));
  return {
    title,
    category: text(input.category),
    stock: Number(input.stock),
    cents: money(input.price),
  };
}
export function add(user, input) {
  authorize(user);
  return transaction(() => repo.insert(user.tenant, validate(input)));
}
export function change(user, input) {
  authorize(user);
  return transaction(() => {
    const row = repo.list(user.tenant).find((r) => r.id === input.id);
    check(row, 404, "Record not found");
    check(row.stock > 0, 409, "Sold out");
    repo.reserve(user.tenant, row);
    row.stock--;
    repo.update(user.tenant, row);
  });
}

export function snapshot(user) {
  const rows = repo.list(user.tenant);
  const orders = repo.orders(user.tenant);
  const metrics = {
    products: rows.length,
    units: rows.reduce((n, r) => n + r.stock, 0),
    reserved: orders.length,
    value: orders.reduce((n, r) => n + r.cents, 0),
  };
  return { rows, metrics, role: user.role, workspace: user.tenant, orders };
}
