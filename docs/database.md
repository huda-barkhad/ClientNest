# Storage

[SQLite schema](../backend/migrations/001.sql) initializes a new clientnest.sqlite file. Use a fresh DB_FILE for the sample. No legacy data is migrated automatically.

- members maps a SHA-256 key digest to tenant and role.
- contacts stores validated contact metadata.
- deals references the tenant and contact together. The compound index supports tenant lookups.
- seed_log prevents duplicate demo imports.
- history records assistant exchanges by tenant and member.

Back up the database before changing the schema.
