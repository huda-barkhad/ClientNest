# Storage

The server applies [001.sql](../backend/migrations/001.sql) on startup. Members store only key digests. Each products row has a workspace, ordered ID, UTC timestamp and validated JSON payload. A reservation and its stock decrement share a single immediate transaction.

History includes questions and answers. Plan retention before storing sensitive data. To revoke a member, remove the matching digest from members. The development configuration uses a single local SQLite file.
