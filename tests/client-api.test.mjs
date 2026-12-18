import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../frontend/src/index.mjs";
process.env.DB_FILE = ":memory:";
const { server } = await import("../backend/app/server.mjs");
const { provision } = await import("../backend/app/core/security.mjs");
test("run a ClientNest workflow against an isolated API", async (t) => {
  const http = server();
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => http.close());
  const client = connect({
    baseUrl: "http://127.0.0.1:" + http.address().port,
    key: provision("test", "admin"),
  });
  const group = await client.createContact({
    title: "Amina Ali",
    company: "Orchid Studio",
    email: "amina@example.com",
  });
  const result = await client.addDeal({
    ...{
      title: "Website discovery",
      followUp: "2026-10-02",
      amount: "250",
      notes: "Schedule a discovery call.",
    },
    parentId: group.createdId,
  });
  const changed = await client.changeStatus({
    id: result.createdId,
    status: "Lost",
  });
  assert.equal(changed.rows[0].status, "Lost");
  assert.equal((await client.refresh()).rows.length, 1);
});
