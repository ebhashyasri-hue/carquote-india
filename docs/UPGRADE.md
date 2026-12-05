# Upgrade to version 4.1.0

Stop the previous server and back up its entire `data/` directory. Extract this release into a separate folder. To retain existing activity, copy the backed-up `data/` directory into the new project before starting. Do not copy a live SQLite database. Optional `.env` settings are separate and must remain private. Start with `npm start` (or `npm.cmd start` on Windows PowerShell).

The catalogue now has 26 active models. Hyundai Verna and Tata Nexon EV Max are retired because an eligible exact-model photograph was not available. Their rows in an existing database are marked inactive, not deleted, so historical requests, quotations, messages and bookings retain their identifiers. Unbooked retired appointment slots are removed; historical bookings and existing inventory rows remain stored. Archived inventory and appointment slots no longer appear in the active management lists; bookings remain accessible separately. Existing requests remain accessible. Saved items for retired models may no longer display in active catalogue views. All retained model IDs, colours, variants and prices are unchanged. A fresh database does not seed either retired model. The migration is transactional and checks foreign keys.

The new media files are included with the repository. Each model now has an exterior photograph; colour choices still work as preferences, rather than switching among restricted photographs.

## Earlier version migrations

The database migration retains customer/dealer accounts and activity, sessions, inventory, quotation history, messages and appointments. It adds optional request notes and per-dealership response statuses. Retired privileged accounts and their sessions are removed; previously pending dealer registrations become active. Known seed-offer placeholder notes are cleared. The migration checks foreign-key consistency and rolls back its role conversion if the check fails. Keep the original database backup. Starting without copied data creates a new local dataset.

Older booking preference migrations still run when required. The old phone-only sign-in mechanism is not supported; automatic account linking is not attempted. Five concept or unverified international vehicles remain browse-only. Local fictional accounts must not be exposed to public networks.
