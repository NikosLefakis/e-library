# E-Library

E-Library is a digital borrowing platform for partner libraries across Crete. It was built for the HY-359 course at the University of Crete and supports students, librarians, administrators, and guests.

## Features

- Search and filter a shared book catalogue, then open a full page of publication, review, and library availability details.
- Let guests explore book details, library locations, reviews, and OpenStreetMap maps before signing in to borrow or review.
- Request and manage book loans, librarian approvals, and returns.
- Manage account profiles, photos, and passwords with role-based access.
- Switch the interface between Greek and English, and between light and dark themes.
- Resize the desktop sidebar by dragging its edge, or collapse it to a compact navigation rail.
- Use responsive layouts on desktop, tablet, and mobile screens.
- Calculate approximate library distance after explicitly sharing browser location; open library maps and road directions in OpenStreetMap.

## Technology

- Frontend: HTML, CSS, JavaScript, jQuery, Font Awesome, Google Fonts (DM Sans and Manrope)
- Backend: Node.js and Express REST API
- Data: SQLite with Sequelize
- Authentication: Express sessions and bcrypt password hashes
- Maps: OpenStreetMap links for library maps and road directions

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). In development, the server prepares the sample libraries, book collection, and Student/Admin demo accounts before listening, so the app is ready to explore on first load. The seed operations are safe to run again:

```bash
node seed-libraries.js
node seed-books.js
npm run seed:test-accounts
npm run seed:borrowings
npm run seed:reviews
```

### How to view the app

The repository does not currently have a hosted live demo. To view it on your computer, clone this repository, install dependencies, and start the development server:

```bash
git clone https://github.com/NikosLefakis/e-library.git
cd e-library
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000). The login screen includes one-click **Student**, **Librarian**, **Admin**, and **Guest** demo access. The catalogue, sample libraries, demo accounts, and borrowing scenarios are seeded automatically when the app starts outside production. The guest preview does not need an account.

The sample-review seeder adds up to eight reviews to randomly selected books using the local student test account. It is idempotent and refuses to run in production. Run the test-account seed before it if `testuser` does not exist.

The database is stored in `db.sqlite` in the project root and is ignored by Git.

## Local test accounts

The accounts are created or reset automatically at local development startup. You can also create or reset them directly with `npm run seed:test-accounts`.

| Role | Username | Password |
| --- | --- | --- |
| Student | `testuser` | `TestUser123!` |
| Librarian | `testlibrarian` | `TestLibrarian123!` |
| Administrator | `testadmin` | `TestAdmin123!` |

These accounts are for local testing only. The seed command refuses to run when `NODE_ENV=production`.

The **Student**, **Librarian**, and **Admin** demo buttons on the login screen use these local seed accounts. Choose **Guest** to browse the catalogue without signing in; guest sessions cannot borrow books or submit reviews. The seeded student has pending, borrowed, returned, and completed borrowing examples for exercising the reader and staff workflows.

## Project layout

```text
database/      SQLite and Sequelize setup
frontend/      App shell, pages, styles, translations, and browser scripts
helpers/       Shared authentication helpers
middleware/    Request authentication and authorization
models/        User, book, library, borrowing, and review models
router.js      REST endpoints
server.js      Express app and development data bootstrap
seed-*.js      Sample catalogue, test account, and review seeders
```

## Production notes

Set a long, unique `SESSION_SECRET` and `NODE_ENV=production`. The app requires HTTPS in production for secure session cookies. Configure a persistent Express session store for deployments that need sessions to survive restarts or run across instances. Sample libraries and books are only seeded automatically outside production; the test-account and sample-review seeders also block production.

Browser location is requested only when the user selects **Use my location**. Distances are straight-line estimates; OpenStreetMap provides road directions.
