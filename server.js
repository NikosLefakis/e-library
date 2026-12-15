const express = require('express');
const app = express();
const db = require('./database/db.js');
const cors = require('cors');
const session = require('express-session');
const seedLibraries = require('./seed-libraries');
const seedBooks = require('./seed-books');
const seedTestAccounts = require('./seed-test-accounts');
const seedDemoBorrowings = require('./seed-demo-borrowings');

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production.');
}

app.use(cors({ origin: true, credentials: true }));
app.use(express.static('frontend'));
app.use(session({
  name: 'elibrary.sid',
  secret: process.env.SESSION_SECRET || 'development-only-change-this-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 24 }
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(require('./router.js'));

const port = process.env.PORT || 3000;
db.sync().then(async () => {
  if (process.env.NODE_ENV !== 'production') {
    await seedLibraries();
    await seedBooks();
    await seedTestAccounts();
    await seedDemoBorrowings();
  }
  app.listen(port, () => console.log(`E-Library server running on port ${port}`));
}).catch(error => {
  console.error('Could not initialize the database:', error);
  process.exitCode = 1;
});
