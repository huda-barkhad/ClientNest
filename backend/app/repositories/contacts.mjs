import { db } from "../database/connection.mjs";
export function list(tenant) {
  return db
    .prepare("SELECT id,payload FROM contacts WHERE tenant=? ORDER BY id")
    .all(tenant)
    .map((r) => ({ ...JSON.parse(r.payload), id: r.id }));
}
export function insert(tenant, data) {
  return db
    .prepare("INSERT INTO contacts(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data)).lastInsertRowid;
}
