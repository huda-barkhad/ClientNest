import fixtures from "../../backend/fixtures/deals.json" with { type: "json" };
import { fromFixtures, forParent, summarize } from "../src/index.mjs";
const { groups, rows } = fromFixtures(fixtures);
const reports = groups.map((group) => ({
  contact: group.title,
  ...summarize(forParent(rows, group.id), "2026-12-01"),
}));
console.log(JSON.stringify(reports, null, 2));
