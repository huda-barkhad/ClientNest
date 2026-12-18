import { text, check } from "../core/security.mjs";
import { oneOf } from "../utils/validation.mjs";
export function validate(input) {
  const title = text(input.title);
  const email = text(input.email, 254).toLowerCase();
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 400, "Invalid email");
  return { title, email, company: text(input.company) };
}
