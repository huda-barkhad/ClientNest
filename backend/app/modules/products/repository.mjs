import { db } from "../../database/connection.mjs";
const decode = (r) => ({
  ...JSON.parse(r.payload),
  id: r.id,
  created: r.created,
});
export const list = (tenant) =>
  db
    .prepare("SELECT * FROM products WHERE tenant=? ORDER BY id DESC")
    .all(tenant)
    .map(decode);
export function insert(tenant, data) {
  const { lastInsertRowid: id } = db
    .prepare("INSERT INTO products(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data));

  return id;
}

export function update(tenant, row) {
  db.prepare("UPDATE products SET payload=? WHERE id=? AND tenant=?").run(
    JSON.stringify(row),
    row.id,
    tenant,
  );
}
export const orders = (tenant) =>
  db
    .prepare("SELECT * FROM orders WHERE tenant=? ORDER BY id DESC")
    .all(tenant);
export const reserve = (tenant, row) =>
  db
    .prepare("INSERT INTO orders(tenant,product,cents) VALUES(?,?,?)")
    .run(tenant, row.id, row.cents);
