import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../app/services/analytics.mjs";
import { validate } from "../app/models/deal.mjs";
const sample = {
  title: "Website redesign",
  amount: "1200.00",
  followUp: "2026-11-10",
  notes: "Send a revised proposal.",
};
test("reject malformed deal", () => {
  assert.throws(() => validate({ ...sample, followUp: "not-a-date" }));
});
test("compute contact indicators", () => {
  assert.equal(
    summarize([
      { cents: 200, status: "Won" },
      { cents: 300, status: "Lost" },
      { cents: 100, status: "Lead" },
    ]).pipeline,
    100,
  );
});
