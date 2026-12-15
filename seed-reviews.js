const db = require('./database/db');
const Book = require('./models/book');
const BookReview = require('./models/bookreview');
const BookBorrowing = require('./models/bookborrowing');
const User = require('./models/user');

if (process.env.NODE_ENV === 'production') {
  throw new Error('Sample reviews may only be seeded outside production.');
}

const samples = [
  { content: 'Clear explanations and a useful reference for coursework.', reviewscore: 5 },
  { content: 'A thoughtful book with practical examples I could apply right away.', reviewscore: 5 },
  { content: 'Well organized and helpful, although some chapters take their time.', reviewscore: 4 },
  { content: 'A strong introduction that makes a challenging subject easier to follow.', reviewscore: 5 },
  { content: 'Detailed and reliable. I expect to come back to this reference often.', reviewscore: 4 },
  { content: 'Useful examples and a clear structure from beginning to end.', reviewscore: 5 },
  { content: 'Good coverage of the fundamentals with a few sections that feel dated.', reviewscore: 4 },
  { content: 'A valuable addition to the library for anyone studying this topic.', reviewscore: 5 }
];

async function seedReviews() {
  await db.sync();
  const reader = await User.findOne({ where: { username: 'testuser', role: 'student' } });
  if (!reader) throw new Error('Run npm run seed:test-accounts before seeding sample reviews.');

  const books = await Book.findAll({ order: [['id', 'ASC']] });
  if (!books.length) throw new Error('Seed books before seeding sample reviews.');

  const completedLoans = await BookBorrowing.findAll({
    where: { user_id: reader.id, status: 'successEnd' },
    attributes: ['book_id']
  });
  const eligibleBookIds = new Set(completedLoans.map(loan => Number(loan.book_id)));
  const eligibleBooks = books.filter(book => eligibleBookIds.has(Number(book.id)));
  if (!eligibleBooks.length) throw new Error('Run npm run seed:borrowings before seeding sample reviews.');

  const existingReviews = await BookReview.findAll({ where: { user_id: reader.id }, attributes: ['book_id'] });
  const reviewedBookIds = new Set(existingReviews.map(review => Number(review.book_id)));
  const remainingSlots = Math.max(0, Math.min(samples.length, eligibleBooks.length) - existingReviews.length);
  if (!remainingSlots) {
    console.log(`Sample reviews: ${existingReviews.length} already exist.`);
    return;
  }

  const shuffled = eligibleBooks.filter(book => !reviewedBookIds.has(Number(book.id)));
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  let created = 0;
  for (const [index, book] of shuffled.slice(0, remainingSlots).entries()) {
    const sample = samples[index];
    const [, wasCreated] = await BookReview.findOrCreate({
      where: { user_id: reader.id, book_id: book.id },
      defaults: { ...sample, user_id: reader.id, book_id: book.id }
    });
    if (wasCreated) created++;
  }

  console.log(`Sample reviews: ${created} created; ${existingReviews.length} already existed.`);
}

seedReviews()
  .then(() => db.close())
  .catch(async error => {
    console.error(error.message || error);
    await db.close();
    process.exitCode = 1;
  });
