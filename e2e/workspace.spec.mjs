import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
test("create a contact, save a deal and update its status", async ({
  page,
}) => {
  const key = execFileSync(
    process.execPath,
    ["scripts/provision.mjs", "test-" + Date.now(), "admin"],
    { cwd: "backend" },
  )
    .toString()
    .trim();
  await page.goto("http://localhost:3000");
  await page.getByLabel("Workspace key").fill(key);
  await page.getByRole("button", { name: "Continue" }).click();
  async function fill(label, values) {
    const submit = page.getByRole("button", { name: label });
    const form = page.locator("form").filter({ has: submit });
    for (const [field, value] of Object.entries(values)) {
      const control = form.locator("[name=" + field + "]");
      if (["type", "kind", "priority"].includes(field))
        await control.selectOption(value);
      else await control.fill(value);
    }
    await submit.click();
  }
  await fill("Create contact", {
    title: "Amina Ali",
    company: "Orchid Studio",
    email: "amina@example.com",
  });
  const row = {
    title: "Website redesign",
    amount: "1200.00",
    followUp: "2026-11-10",
    notes: "Send a revised proposal.",
  };
  await fill("Add deal", row);
  const status = page.getByLabel("Status for " + row.title);
  await status.selectOption("Lost");
  await expect(status).toHaveValue("Lost");
  await expect(page.locator("article.row small")).toContainText("· Lost");
  await page.getByLabel("Filter deals").fill("zzzz-missing");
  await expect(status).toHaveCount(0);
});
