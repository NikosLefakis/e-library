# E-Library API

Node.js REST API and static frontend for a library system: user accounts, books, borrowing with an approval flow, and reviews. Coursework for CS-359, Computer Science Department, University of Crete.

## Stack

Express, Sequelize, SQLite, bcrypt, cookie sessions.

## Features

- Registration, login, guest login, password recovery and reset
- Books, libraries, and per-library book availability
- Borrowing: request, approve or reject, return and confirm return
- Book reviews and user profiles

## Run

```bash
npm install
npm start        # http://localhost:3000
```

Seed scripts: `seed-admin.js`, `seed-libraries.js`, `seed-books.js`.

## Structure

`server.js` and `router.js` (routes) · `models/` (Sequelize models) · `middleware/` · `helpers/` · `database/` · `frontend/` (static pages)
