const db = require('./database/db');
const User = require('./models/user');
const Book = require('./models/book');
const Library = require('./models/library');
const BookReview = require('./models/bookreview');
const BookBorrowing = require('./models/bookborrowing');
const BooksInLibraries = require('./models/booksinlibraries');

if (process.env.NODE_ENV === 'production') {
  throw new Error('Demo borrowings may only be seeded outside production.');
}

const daysFromNow = days => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

const scenarios = [
  { isbn: '9780735619678', status: 'requested', from: 0, to: 30 },
  { isbn: '9781593279288', status: 'requested', from: 0, to: 30 },
  { isbn: '9780132126953', status: 'borrowed', from: -5, to: 25 },
  { isbn: '9781118063330', status: 'returned', from: -8, to: 22 },
  { isbn: '9781491904244', status: 'successEnd', from: -60, to: -30 }
];

async function seedDemoBorrowings() {
  await db.sync();
  const reader = await User.findOne({ where: { username: 'testuser', role: 'student' } });
  const library = await Library.findOne({ order: [['id', 'ASC']] });
  if (!reader) throw new Error('Run npm run seed:test-accounts before seeding demo borrowings.');
  if (!library) throw new Error('Run npm start or seed libraries before seeding demo borrowings.');

  const existingReviews = await BookReview.findAll({ where: { user_id: reader.id }, attributes: ['book_id'] });
  const completedBooks = await Book.findAll({ where: { id: [...new Set(existingReviews.map(review => review.book_id))] } });
  const entries = [...scenarios];
  for (const book of completedBooks) {
    if (!entries.some(entry => entry.isbn === book.isbn)) {
      entries.push({ isbn: book.isbn, status: 'successEnd', from: -60, to: -30 });
    }
  }

  let updated = 0;
  for (const entry of entries) {
    const book = await Book.findOne({ where: { isbn: entry.isbn } });
    if (!book) throw new Error(`Seed book not found: ${entry.isbn}`);

    const loanValues = {
      status: entry.status,
      library_id: library.id,
      fromDate: daysFromNow(entry.from),
      toDate: daysFromNow(entry.to)
    };
    const [borrowing, created] = await BookBorrowing.findOrCreate({
      where: { user_id: reader.id, book_id: book.id },
      defaults: { ...loanValues, user_id: reader.id, book_id: book.id }
    });
    if (!created) await borrowing.update(loanValues);
    updated++;

    await BooksInLibraries.findOrCreate({
      where: { book_id: book.id, library_id: library.id },
      defaults: { available: true }
    });
    await BooksInLibraries.update(
      { available: entry.status === 'successEnd' },
      { where: { book_id: book.id, library_id: library.id } }
    );
  }

  console.log(`Demo borrowing scenarios ready: ${updated} for ${reader.username} at ${library.name}.`);
}

module.exports = seedDemoBorrowings;

if (require.main === module) {
  seedDemoBorrowings()
    .then(() => db.close())
    .catch(async error => {
      console.error(error.message || error);
      await db.close();
      process.exitCode = 1;
    });
}
