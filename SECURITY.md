# Security

CarQuote is a local portfolio simulation, not a production marketplace. The default server binds to localhost and seeds fictional test accounts. Never expose the demo database or shared demo credentials on a public server. Use a fresh non-demo database and an appropriate deployment security review for any real deployment.

Do not commit `.env`, provider credential downloads, private keys, SQLite databases or backups. The repository contains example configuration only. Before publishing, review `git status`, staged changes and existing commit history. Report suspected vulnerabilities privately to the repository maintainer; do not publish secrets or personal data in an issue.

See [README](README.md) and [testing notes](TESTING.md) for scope and limitations.
