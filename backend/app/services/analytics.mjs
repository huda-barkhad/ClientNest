export function summarize(rows, today = new Date().toISOString().slice(0, 10)) {
  const open = rows.filter((r) => !["Won", "Lost"].includes(r.status));
  const total = (items) => items.reduce((n, r) => n + r.cents, 0);
  return {
    open: open.length,
    pipeline: total(open),
    won: total(rows.filter((r) => r.status === "Won")),
    due: open.filter((r) => r.followUp <= today).length,
  };
}
