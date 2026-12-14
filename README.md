# E-Library

A responsive digital library for browsing books, checking partner-library availability, requesting loans, and managing a personal library account. Built for HY-359 at the University of Crete.

## Features

- Browse and search the book collection by title, author, ISBN, genre, year, and page count.
- Open a dedicated book page with publication details, descriptions, reviews, and copy availability by library.
- Request and manage book loans, including librarian approval and returns.
- Student, librarian, administrator, and guest experiences with role-based access.
- Account registration, profile editing, photo uploads, and password recovery.
- English and Greek interface, plus persistent light and dark themes.
- Responsive layouts for desktop, tablet, and mobile screens.

## Technology

- Frontend: HTML, CSS, JavaScript, jQuery, Font Awesome, Google Fonts (DM Sans and Manrope)
- Backend: Node.js and Express REST API
- Data: SQLite with Sequelize
- Authentication: server-side sessions and bcrypt password hashes

## Start locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). In development, the server creates the sample libraries and book collection before it begins listening, so the seeded catalog is ready on first load. The seed operations are idempotent and can also be run directly:

```bash
node seed-libraries.js
node seed-books.js
```

The app stores local data in `db.sqlite` in the project root.

## Test accounts

Create or reset the local test accounts with:

```bash
npm run seed:test-accounts
```

| Role | Username | Password |
| --- | --- | --- |
| Student | `testuser` | `TestUser123!` |
| Administrator | `testadmin` | `TestAdmin123!` |

These accounts are intended for local development and testing. The seed command refuses to run when `NODE_ENV=production`.

## Development

```bash
npm run dev
```

The API and application routes are defined in `router.js`; Sequelize models are in `models/`; the static frontend is in `frontend/`.

## Production configuration

Set a long, unique `SESSION_SECRET` and `NODE_ENV=production`. The app requires HTTPS in production for secure session cookies. Configure a persistent Express session store for deployments that need sessions to survive restarts or run across multiple instances. Sample libraries and books are only seeded automatically outside production.

## Project structure

```text
database/      SQLite and Sequelize setup
frontend/      Static app shell, pages, styles, assets, and browser scripts
helpers/       Authentication helpers
middleware/    Request authentication and authorization
models/        User, book, library, borrowing, and review models
router.js      REST endpoints
server.js      Express app and development data bootstrap
seed-*.js      Idempotent sample data and local test-account seeders
```
