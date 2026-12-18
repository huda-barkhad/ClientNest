import test from "node:test";
import assert from "node:assert/strict";
import fixtures from "../../backend/fixtures/deals.json" with { type: "json" };
import { fromFixtures, forParent, search, summarize } from "../src/index.mjs";
import { validateRecord } from "../src/features/deals/validate.mjs";
test("group and search the twelve sample deals", () => {
  const { groups, rows } = fromFixtures(fixtures);
  assert.equal(groups.length, 3);
  assert.equal(rows.length, 12);
  assert.ok(forParent(rows, 1).every((r) => r.parentId === 1));
  assert.equal(search(rows, rows[0].title.toUpperCase())[0].id, 1);
});
test("reject invalid deal data", () =>
  assert.throws(() =>
    validateRecord({
      ...fixtures[0].record,
      parentId: 1,
      followUp: "2026-04-31",
    }),
  ));
test("verify pipeline business rules", () => {
  const result = summarize(
    [
      { title: "A", status: "Lead", cents: 100, followUp: "2026-10-01" },
      { status: "Won", cents: 800 },
      { status: "Lost", cents: 700 },
    ],
    "2026-10-01",
  );
  assert.deepEqual(result, {
    open: 1,
    wonCents: 800,
    pipelineCents: 100,
    due: ["A"],
  });
});
