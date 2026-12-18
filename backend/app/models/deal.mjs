import { text, check } from "../core/security.mjs";
import { oneOf, money, date } from "../utils/validation.mjs";
export const states = ["Lead", "Qualified", "Proposal", "Won", "Lost"];
export function validate(input) {
  const title = text(input.title);
  return {
    title,
    cents: money(input.amount),
    followUp: date(input.followUp),
    notes: text(input.notes, 2000),
  };
}
