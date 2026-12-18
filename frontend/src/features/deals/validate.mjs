import { text, id, choice, date, amount } from "../../validators/fields.mjs";
import { statuses } from "../../constants/statuses.mjs";
export function validateUpdate(input) {
  return { id: id(input.id), status: choice(input.status, statuses) };
}
export function validateRecord(input) {
  const title = text(input.title),
    parentId = id(input.parentId);
  return {
    parentId,
    title,
    notes: text(input.notes, 2000),
    followUp: date(input.followUp),
    amount: amount(input.amount),
  };
}
