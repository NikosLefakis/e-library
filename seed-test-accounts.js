const bcrypt = require('bcrypt');
const db = require('./database/db');
const User = require('./models/user');
const Library = require('./models/library');

if (process.env.NODE_ENV === 'production') {
  throw new Error('Test accounts may only be seeded outside production.');
}

const accounts = [
  {
    username: 'testuser',
    password: 'TestUser123!',
    role: 'student',
    firstname: 'Test',
    lastname: 'Reader',
    email: 'testuser@example.local',
    photo: null
  },
  {
    username: 'testadmin',
    password: 'TestAdmin123!',
    role: 'administrator',
    firstname: 'Test',
    lastname: 'Admin',
    email: 'testadmin@example.local',
    photo: null
  },
  {
    username: 'testlibrarian',
    password: 'TestLibrarian123!',
    role: 'librarian',
    firstname: 'Test',
    lastname: 'Librarian',
    email: 'testlibrarian@example.local',
    photo: null
  }
];

async function seedTestAccounts() {
  await db.sync();
  for (const account of accounts) {
    const { password, ...profile } = account;
    const [user, created] = await User.findOrCreate({
      where: { username: account.username },
      defaults: { ...profile, password: await bcrypt.hash(password, 12) }
    });
    if (!created) {
      await user.update({ ...profile, password: await bcrypt.hash(password, 12) });
    }
    console.log(`${created ? 'Created' : 'Updated'} ${account.role} test account: ${account.username}`);
  }

  const librarian = await User.findOne({ where: { username: 'testlibrarian' } });
  const firstLibrary = await Library.findOne({ order: [['id', 'ASC']] });
  if (librarian && firstLibrary && !firstLibrary.librarian_id) {
    await firstLibrary.update({ librarian_id: librarian.id });
  }
}

module.exports = seedTestAccounts;

if (require.main === module) {
  seedTestAccounts()
    .then(() => db.close())
    .catch(async error => {
      console.error(error);
      await db.close();
      process.exitCode = 1;
    });
}
