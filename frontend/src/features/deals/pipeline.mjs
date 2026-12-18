export function summarize(rows, asOf) {
  const active = rows.filter((row) => !["Won", "Lost"].includes(row.status));
  const value = (items) => items.reduce((sum, row) => sum + row.cents, 0);
  return {
    open: active.length,
    pipelineCents: value(active),
    wonCents: value(rows.filter((row) => row.status === "Won")),
    due: active
      .filter((row) => row.followUp <= asOf)
      .sort((a, b) => a.followUp.localeCompare(b.followUp))
      .map((row) => row.title),
  };
}
