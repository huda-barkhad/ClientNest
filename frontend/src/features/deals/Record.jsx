import { dollars } from "../../lib/display.mjs";
export default function Record({ row: r, update, busy, canEdit }) {
  return (
    <article className="row">
      <small>
        #{r.id} · {r.status}
      </small>
      <h3>{r.title}</h3>
      <p>
        {dollars(r.cents)} · Follow up {r.followUp}
      </p>
      <p>{r.notes}</p>
      {canEdit && (
        <select
          aria-label={"Status for " + r.title}
          value={r.status}
          disabled={busy}
          onChange={(e) => update({ id: r.id, status: e.target.value })}
        >
          {["Lead", "Qualified", "Proposal", "Won", "Lost"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      )}
    </article>
  );
}
