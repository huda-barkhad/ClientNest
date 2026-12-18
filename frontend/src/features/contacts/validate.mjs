import { text } from "../../validators/fields.mjs";
export function validateParent(input) {
  const title = text(input.title);
  const email = text(input.email, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new TypeError("Invalid email");
  return { title, company: text(input.company), email };
}
