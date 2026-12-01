# Tanga Technical School Management System

A complete, independently deployable **PERN application**: PostgreSQL, Express, React and Node.js, with TypeScript throughout and Tailwind CSS blue-neon glass styling.

**Government-school policy:** students do not pay school fees. The system has no student billing, invoices, fee collection or fee balances. Finance covers government grants and institutional expenditure only.

## Included modules

- School overview: live enrolment, six engineering trades, machinery condition, outstanding tool loans, hostel occupancy, government funding and circulars.
- Students: admission numbers, NECTA and PSLE details, Forms 1–6, class and trade assignment, boarding status, guardians, medical alerts and full dossiers.
- Staff and workshop instructors, classes, subjects, technical trades and weekly timetable.
- Exams and marks: CA 0–40, exam 0–60, practical 0–100, teacher remarks and printable academic reports.
- Daily attendance: Present, Absent, Sick Bay and Workshop Permission; mark-all-present and persistent batch saving.
- Workshop inventory and student/instructor tool lending, with issue, return and overdue status.
- Boarding halls, rooms and gender/boarder/capacity-checked bed allocations.
- Technical library catalogue and student/staff book lending.
- Printable student ID cards with CODE128 admission barcode, a photo placeholder and emergency/boarding details.
- School leaving certificate register and printable certificates with signature and stamp lines.
- TAMISEMI/MoEST grants, payment vouchers, approval status, category summaries and remaining balances.
- Government circulars, school announcements and workshop safety notices.
- Nine staff roles, account management, password changes, server-enforced write permissions and immediate inactive-account blocking.
- Search, filters and CSV export for directory records; mobile navigation and desktop layouts.

## Requirements

Install these before starting:

- **Node.js 22 LTS or newer**, including npm.
- **PostgreSQL 17** recommended. PostgreSQL 14 or newer should work, but verification used PostgreSQL 17.
- A PostgreSQL account permitted to create a database and extensions.

## Quick start: local setup

### 1. Extract the project

Extract the ZIP and open a terminal in the extracted `tanga-tech-pern` folder. All commands below start from that folder unless stated otherwise.

### 2. Initialize PostgreSQL

Start the PostgreSQL service, then run:

```bash
psql -U postgres -c "CREATE DATABASE tanga_tech;"
psql -U postgres -d tanga_tech -v ON_ERROR_STOP=1 -f database/schema.sql
psql -U postgres -d tanga_tech -v ON_ERROR_STOP=1 -f database/seed.sql
```

If PostgreSQL asks for a password, enter the password for your local `postgres` account. If you use another database owner, replace `postgres` in these commands and use the same account in `backend/.env`.

**Warning:** `schema.sql` drops existing school tables before creating them. It is an initializer, not a safe incremental migration. Never run it against an existing production database without an approved backup and migration plan.

### 3. Configure and start Express

```bash
cd backend
npm ci
```

Create `backend/.env` from the supplied example:

- Linux/macOS: `cp .env.example .env`
- Windows Command Prompt: `copy .env.example .env`
- Windows PowerShell: `Copy-Item .env.example .env`

Edit `backend/.env`. Set `DB_USER` and `DB_PASSWORD` to the PostgreSQL account used above, then replace `JWT_SECRET` with at least 32 random characters. You can generate a suitable secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the API:

```bash
npm run dev
```

Leave this terminal open. Express runs at **http://localhost:5000**. You can confirm it is ready by opening **http://localhost:5000/api/health**.

### 4. Start React in a second terminal

Open another terminal in the extracted `tanga-tech-pern` folder, then run:

```bash
cd frontend
npm ci
npm run dev
```

Open **http://localhost:5173** and sign in as `admin` / `password123`. Vite forwards `/api` requests to Express on port 5000, so no frontend environment file is required for this setup.

Immediately change every sample account password, deactivate unused sample accounts, and replace the fictional records before entering real school information.

If using a separate API domain, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` to the API base URL without `/api`. Include the browser origin in the backend `CORS_ORIGIN` comma-separated list. Restart or rebuild the frontend after changing `VITE_API_URL`.

### Everyday development commands

From `backend/`, run `npm run dev`. From `frontend/`, run `npm run dev` in a second terminal. Stop either process with **Ctrl+C**. School records remain in PostgreSQL when either application process stops.

To reinitialize demonstration data, stop the applications and repeat the three PostgreSQL initialization commands. This permanently replaces the existing school tables and must never be used as a routine production operation.

## Production build and hosting

Build and start Express:

```bash
cd backend
npm ci
npm run typecheck
npm run build
npm start
```

In a separate terminal, build React from the `frontend/` folder:

```bash
npm ci
npm run typecheck
npm run build
```

Serve `frontend/dist` through nginx or another web server. `frontend/nginx.conf` is a same-origin proxy example for an API listening on `127.0.0.1:5000`; adjust the document root and API address for your server. Configure SPA fallback to `index.html` so direct page URLs work.

The ZIP deliberately contains source only: no `node_modules`, generated `dist`, `.env`, database dumps, private session data or repository metadata. Install dependencies and build after extracting.

## Sample staff accounts

All sample accounts use **`password123`**. Names, contacts, records, certificates and balances are demonstration data, not verified school information.

| Username | Role | Main write permissions |
|---|---|---|
| `admin` | System administrator | All records; account administration |
| `headmaster` | Headmaster | School directories, operations, certificates and funding |
| `academic` | Academic master | Students, classes, subjects, timetable, exams, results, attendance and notices |
| `mech_hod` | Head of department | Trades, inventory, tool loans, results, attendance and notices |
| `instructor_elec` | Instructor | Results and attendance |
| `storekeeper` | Storekeeper | Workshop inventory and tool loans |
| `librarian` | Librarian | Books and book loans |
| `matron` | Matron/patron | Halls, rooms, bed allocation and attendance |
| `bursar` | Bursar | Grants and expenditures |

All signed-in staff can read the school directories; permissions restrict writes. Roles are school-wide, not department-scoped. Student/parent portals are not included. Account creation and editing are reserved to the system administrator.

The client stores its session token in **sessionStorage**, scoped to the app’s origin and browser tab. Sign out clears the token and cached records. The server verifies both the token and the current account’s active status and role for each authenticated request.

## Day-to-day workflows

- **Admission:** Students → Add record → fill required identity fields → choose class/trade and boarding status → Save. Use the eye icon for the dossier.
- **Roll call:** Daily attendance → choose class/date → mark individual statuses or all present → Save attendance. Reopening the date reads saved records.
- **Tool lending:** Tool loans → Issue tools → choose item, borrower type, student or instructor, quantity and days → Save. Return adjusts available stock once.
- **Library:** Book loans → Issue book → select a book and either a student or staff borrower → Save. Return restores one copy.
- **Boarding:** Create hall/rooms first → Bed allocations → Allocate bed. Only boarders matching the hall gender can be allocated, and room capacity and duplicate bed/student constraints apply.
- **Marks/report:** Create examination → Marks register → Add record for student/subject/exam → Academic reports → choose student/exam → Print report. Edit an existing marks row rather than creating a duplicate.
- **ID:** Student ID cards → choose student → Print ID card. Photo area is intentionally a placeholder; photo upload/storage is not included.
- **Leaving certificate:** Certificate register → create certificate with student, division, competence and date → Print certificates → choose issued certificate → Print.
- **Funding:** Grant ledger → record government receipt → Expenditures → record voucher and approve/reject. Approved amounts cannot exceed a grant’s available balance.
- **Printing:** Browser print dialog → A4 / 100% scale; disable browser headers/footers. ID front/back print side by side for cutting. Signatures/stamps are applied by school officials, not automatically generated.

## Academic calculation scope

The supplied reporting calculation follows the inherited **O-Level-style school reporting model**: A ≥75, B ≥65, C ≥45, D ≥30, F below 30; grade points 1–5. It selects the best seven subject points: Division I ≤17, II ≤21, III ≤25, IV ≤33, otherwise 0. Fewer than seven subjects produces `INC`. GPA is the mean of those grade points, lower being better. Practical scores are displayed separately; the academic total is CA + exam.

Forms 5–6 can be managed, but **a separate A-Level NECTA grading/ranking engine is not implemented**. These are school-generated reports, not official NECTA certificates or verified regulatory submissions. Confirm current grading policies with the school before operational use. Attendance on reports is the student’s all-time recorded attendance, not an exam-term date window.

## Tests and verification

Backend integration tests require a running API and the **sample database**. They create and delete `TEST-*` records; do not run them on production.

```bash
cd backend
npm test
```

Tests default to API `http://localhost:5000/api` and database settings from `backend/.env`. `TEST_API_URL` and `DB_*` can override them.

The preserved tests cover no student billing tables, authentication, grants permissions, school lists, admission/readback, the four attendance statuses, class membership checks, stock-safe loan issue/return, staff borrower names, bed restrictions, grant balances, marks bounds, reports, certificates, inactive-account blocking and administrator self-protection.

Browser workflow checks are included under `tests/`. Optional prerequisites: Python 3 plus Playwright and Chromium (`python -m pip install playwright`, `python -m playwright install chromium`). They default to the local app at port 5173; set `TTS_WEB_URL` for another base URL. Run against demo data only:

```bash
python tests/browser_workflows.py
python tests/browser_marks_accounts.py
```

Verification performed during delivery:
- 17 real PostgreSQL/API integration tests passed.
- Sign-in, student create/edit/dossier, attendance save/reload, tool/book issue/return and bed allocation passed through the browser.
- Certificate creation, every school screen, marks-to-report readback, user account creation, role-restricted grant controls and password re-login passed.
- Desktop (1440 px) and mobile (390 px) layouts were inspected; no runtime errors observed.
- Actual single-page PDF output for a full ten-subject report, ID front/back and leaving certificate was inspected for clipping and overlaps.
- Frontend/backend TypeScript checks and frontend production build passed.

## Security, data protection and rollout

Before accepting real school records:
1. Replace sample credentials, data and the provisional school emblem; confirm the postal/contact details and certificate wording.
2. Use HTTPS, restrict network access, keep Node/PostgreSQL dependencies updated, and run a security review.
3. Establish least-privilege database credentials and authorize staff access. This version has no department-row isolation or detailed audit trail.
4. Take scheduled backups and test restores. Keep backups encrypted and off the server.
5. Confirm school reporting/retention policies and any Tanzania data-protection requirements.

Email/SMS, external payments, payroll, transport and student fees from the uploaded reference are intentionally not copied. There are no external integrations or paid services configured. The scope is the school-specific modules described above, not every feature of the uploaded general-purpose system.

### Backup and restore

Create a backup with the PostgreSQL account that owns the school database:

```bash
pg_dump -U postgres -d tanga_tech > school-backup.sql
```

To restore to an empty, initialized target database, review the dump and run:

```bash
psql -U postgres -d tanga_tech -v ON_ERROR_STOP=1 < school-backup.sql
```

A plain dump may conflict with existing tables. Restore to a separate clean database first and verify it before switching production.

## Troubleshooting

- **Cannot sign in:** confirm PostgreSQL and Express are running, the sample data was loaded, and the credentials are correct. Check the API terminal for errors.
- **Database connection refused:** confirm the PostgreSQL service is running and `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in `backend/.env` match your installation. Local setup normally uses host `localhost` and port `5432`.
- **Missing JWT secret:** configure a random `JWT_SECRET` at least 32 characters long and restart Express.
- **Port 5000 or 5173 is in use:** stop the other process using that port. For an API port change, update `PORT` in `backend/.env` and the frontend development proxy in `frontend/vite.config.ts`.
- **Browser reports a network/CORS error:** confirm `CORS_ORIGIN` includes the exact website origin, such as `http://localhost:5173`, then restart Express.
- **No copies/tools available:** check quantities and active loans; return items before lending again.
- **Room full or gender mismatch:** choose a suitable hall/room and confirm boarder status.
- **Expenditure rejected:** reduce the approved amount or select a grant with enough remaining balance.
- **Direct URL returns 404 in production:** ensure your static host uses the SPA fallback shown in `frontend/nginx.conf`.

## Structure

```text
tanga-tech-pern/
  README.md
  database/                  SQL schema and literal sample data
  backend/                   Express/Node TypeScript source and tests
  frontend/                  React/Tailwind TypeScript source, routes and nginx example
  tests/                     Optional Python browser verification
  AGENTS.md                  Architecture conventions
  roadmap.md                 Completion checklist
```
