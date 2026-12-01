# Architecture
- Keep Express and PostgreSQL independently deployable from the React web client for a portable PERN application.
- Use TanStack Router for individually addressable screens and TanStack Query for server-state caching.
- Share resource metadata between standard directory screens; keep attendance, loans and printable documents in dedicated components.
- Enforce permissions on the server and only hide unavailable controls in the client.
- Use database constraints and row locks for stock movement, room capacity and grant balances.
- Define interface colors and shadows in global CSS tokens for consistent theming.
