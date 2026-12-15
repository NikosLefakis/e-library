const express = require('express');
const User = require('./models/user.js');
const Book = require('./models/book.js');
const BookReview = require('./models/bookreview.js');
const BookBorrowing = require('./models/bookborrowing.js');
const Library = require('./models/library.js');
const BooksInLibraries = require('./models/booksinlibraries.js');
const router = express.Router();
const Op = require('sequelize').Op;
const bcrypt = require('bcrypt');

async function librarianOwnsLibrary(userId, libraryId) {
    return !!(await Library.findOne({ where: { id: libraryId, librarian_id: userId } }));
}

async function librarianOwnsBorrowing(userId, borrowing) {
    return !!(borrowing?.library_id && await librarianOwnsLibrary(userId, borrowing.library_id));
}

router.use(async (req, res, next) => {
    req.auth = { id: null, role: req.session?.guest ? 'guest' : null };
    if (!req.session?.userId) return next();
    try {
        const user = await User.findByPk(req.session.userId, { attributes: { exclude: ['password'] } });
        if (!user) {
            req.session.destroy(() => {});
            return next();
        }
        req.auth = { id: user.id, role: user.role, user };
        next();
    } catch (error) {
        next(error);
    }
});

/* ── Auth ── */

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    User.findOne({ where: { username } })
        .then(async user => {
            if (!user || typeof password !== 'string') return res.status(401).json({ success: false, message: 'Invalid username or password.' });
            const isHash = /^\$2[aby]\$/.test(user.password);
            const valid = isHash ? await bcrypt.compare(password, user.password) : password === user.password;
            if (!valid) return res.status(401).json({ success: false, message: 'Invalid username or password.' });
            if (!isHash) await user.update({ password: await bcrypt.hash(password, 12) });
            req.session.regenerate(error => {
                if (error) return res.status(500).json({ success: false, message: 'Could not start session.' });
                req.session.userId = user.id;
                res.json({ user_id: user.id, user_role: user.role, success: true });
            });
        })
        .catch(err => res.status(500).json({ success: false, error: err.message }));
});

router.get('/auth/me', (req, res) => res.json({ authenticated: !!req.auth.id, user_id: req.auth.id, user_role: req.auth.role || null, user: req.auth.user || null }));

router.post('/auth/recover', (req, res) => {
    // Account existence must not be disclosed. Password recovery requires a
    // verified email flow, which this local demo does not configure.
    res.status(501).json({ success: false, message: 'Password recovery is unavailable. Contact a library administrator.' });
});

router.post('/auth/reset-password', (req, res) => {
    if (req.auth.role !== 'administrator') return res.status(403).json({ success: false, message: 'Administrator access required.' });
    const { email, password } = req.body;
    if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || password.length < 8) return res.status(400).json({ success: false, message: 'A valid email and password of at least 8 characters are required.' });
    bcrypt.hash(password, 12).then(hash => User.update({ password: hash }, { where: { email: email.trim() } }))
        .then(([n]) => res.json({ success: n > 0 }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.post('/login/guest', (req, res) => {
    req.session.regenerate(error => {
        if (error) return res.status(500).json({ success: false });
        req.session.guest = true;
        res.json({ success: true, user_role: 'guest' });
    });
});

router.post('/register', (req, res) => {
    const { username, password, firstname, lastname, email, age, gender, address, phone, university, student_type } = req.body;
    bcrypt.hash(password, 12).then(hash => User.create({ username, password: hash, firstname, lastname, email, age, gender, address, phone, university, student_type, role: 'student' }))
        .then(user => res.json({ success: true, user_id: user.id }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('elibrary.sid');
        res.json({ success: true });
    });
});

/* ── Users ── */

router.get('/user/list', (req, res) => {
    if (req.auth.role !== 'administrator') return res.status(403).json({ success: false, message: 'Administrator access required.' });
    User.findAll({ attributes: { exclude: ['password'] } })
        .then(users => res.json(users));
});

router.delete('/user/delete', (req, res) => {
    if (req.auth.role !== 'administrator') return res.status(403).json({ success: false, message: 'Administrator access required.' });
    const { user_id } = req.body;
    User.destroy({ where: { id: user_id } })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.put('/user/:id/update', (req, res) => {
    if (req.auth.role !== 'administrator') return res.status(403).json({ success: false, message: 'Administrator access required.' });
    const { id } = req.params;
    const allowed = ['role', 'firstname', 'lastname', 'email'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });
    User.update(updates, { where: { id } })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.get('/profile/info', (req, res) => {
    const user_id = req.auth.id;
    if (!user_id) return res.status(401).json({ success: false, message: 'Sign in to view your profile.' });
    User.findOne({ where: { id: user_id }, attributes: { exclude: ['password'] } })
        .then(user => res.json(user))
        .catch(err => res.json({ error: err.message }));
});

router.put('/profile/settings/:user_id', (req, res) => {
    const { user_id } = req.params;
    if (!req.auth.id || (String(req.auth.id) !== String(user_id) && req.auth.role !== 'administrator')) return res.status(403).json({ success: false, message: 'You can only update your own profile.' });
    const allowed = ['firstname','lastname','email','password','age','gender','address','phone','university','student_type','photo'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined && (f === 'photo' || req.body[f] !== '')) updates[f] = req.body[f]; });
    if (updates.password) updates.password = bcrypt.hash(updates.password, 12);
    Promise.resolve(updates.password).then(hashed => {
        if (hashed) updates.password = hashed;
        return User.update(updates, { where: { id: user_id } });
    })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

/* ── Books ── */

router.get('/library/books', (req, res) => {
    const { title, authors, genre, fromYear, toYear, fromPages, toPages } = req.query;
    const where = {};
    if (title) where.title = { [Op.like]: '%' + title + '%' };
    if (authors) where.authors = { [Op.like]: '%' + authors + '%' };
    if (genre) where.genre = genre;
    if (fromYear || toYear) {
        where.publicationyear = {};
        if (fromYear) where.publicationyear[Op.gte] = parseInt(fromYear);
        if (toYear)   where.publicationyear[Op.lte] = parseInt(toYear);
    }
    if (fromPages || toPages) {
        where.pages = {};
        if (fromPages) where.pages[Op.gte] = parseInt(fromPages);
        if (toPages)   where.pages[Op.lte] = parseInt(toPages);
    }
    Book.findAll({ where })
        .then(books => res.json(books))
        .catch(err => res.json({ error: err.message }));
});

router.post('/library/books/create', (req, res) => {
    if (!['administrator', 'librarian'].includes(req.auth.role)) return res.status(403).json({ success: false, message: 'Staff access required.' });
    const { title, description, isbn, authors, genre, pages, publicationyear, url, photo } = req.body;
    Book.create({ title, description, isbn, authors, genre, pages, publicationyear, url, photo })
        .then(book => res.json({ success: true, book }))
        .catch(err => res.json({ success: false, error: err.message }));
});

/* ── Reviews ── */

router.post('/library/books/review/create', (req, res) => {
    if (req.auth.role === 'guest' || !req.auth.id) {
        return res.json({ message: 'Guests cannot review books!', success: false });
    }
    const { book_id, content, reviewscore } = req.body;
    const user_id = req.auth.id;
    BookBorrowing.findOne({ where: { user_id, book_id, status: 'successEnd' } })
        .then(borrowing => {
            if (!borrowing) {
                return res.json({ success: false, message: 'You can only review a book after completing a borrowing.' });
            }
            BookReview.create({ user_id, book_id, content, reviewscore })
                .then(review => res.json({ success: true, review }))
                .catch(err => res.json({ success: false, error: err.message }));
        })
        .catch(err => res.json({ success: false, error: err.message }));
});

router.get('/library/books/review/book/:book_id', (req, res) => {
    const book_id = req.params.book_id;
    BookReview.findAll({
        where: { book_id },
        include: [{ model: User, as: 'user', attributes: ['username'] }]
    })
    .then(reviews => res.json(reviews))
    .catch(() => BookReview.findAll({ where: { book_id } }).then(r => res.json(r)));
});

/* ── Borrowings (student) ── */

router.get('/library/books/borrowed', (req, res) => {
    const user_id = req.auth.id;
    if (!user_id) return res.json([]);
    BookBorrowing.findAll({
        where: { user_id },
        include: [{ model: Book, as: 'book', attributes: ['title','authors','isbn','photo'] }],
        order: [['createdAt', 'DESC']]
    })
    .then(borrowings => {
        const result = borrowings.map(b => ({
            id: b.id,
            status: b.status,
            fromDate: b.fromDate,
            toDate: b.toDate,
            library_id: b.library_id,
            createdAt: b.createdAt,
            title: b.book ? b.book.title : '—',
            authors: b.book ? b.book.authors : '—',
            isbn: b.book ? b.book.isbn : '—',
            photo: b.book ? b.book.photo : null,
            book_id: b.book_id
        }));
        res.json(result);
    })
    .catch(err => res.json({ error: err.message }));
});

router.post('/library/books/borrow/:book_id', (req, res) => {
    const { book_id } = req.params;
    const user_id = req.auth.id;
    const { library_id } = req.body;

    if (!user_id) return res.json({ success: false, message: 'Not logged in' });

    BookBorrowing.findOne({
        where: { user_id, book_id, status: { [Op.in]: ['requested', 'borrowed'] } }
    }).then(existing => {
        if (existing) return res.json({ success: false, message: 'You already have an active request for this book.' });

        const fromDate = new Date();
        const toDate = new Date(fromDate);
        toDate.setMonth(toDate.getMonth() + 1);

        const borrowData = { book_id, user_id, status: 'requested', fromDate, toDate };
        if (library_id) borrowData.library_id = library_id;

        BookBorrowing.create(borrowData)
            .then(bb => {
                if (library_id) {
                    BooksInLibraries.update(
                        { available: false },
                        { where: { book_id, library_id, available: true } }
                    ).catch(() => {});
                }
                res.json({ success: true, borrowing: bb });
            })
            .catch(err => res.json({ success: false, error: err.message }));
    });
});

router.put('/library/books/borrow/:id/return', (req, res) => {
    const { id } = req.params;
    const user_id = req.auth.id;
    BookBorrowing.findOne({ where: { id, user_id, status: 'borrowed' } })
        .then(bb => {
            if (!bb) return res.json({ success: false, message: 'Borrowing not found or not in borrowed state' });
            bb.status = 'returned';
            bb.save().then(() => res.json({ success: true }));
        })
        .catch(err => res.json({ success: false, error: err.message }));
});

/* ── Borrowings (librarian/admin management) ── */

router.get('/borrowings/all', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const user_id = req.auth.id;

    if (role === 'librarian') {
        Library.findOne({ where: { librarian_id: user_id } })
            .then(lib => {
                if (!lib) return res.json([]);
                BookBorrowing.findAll({
                    where: { library_id: lib.id },
                    include: [
                        { model: Book, as: 'book', attributes: ['title','authors','isbn'] },
                        { model: User, as: 'user', attributes: ['username','firstname','lastname','email'] }
                    ],
                    order: [['createdAt', 'DESC']]
                }).then(borrowings => res.json(borrowings));
            });
    } else {
        BookBorrowing.findAll({
            include: [
                { model: Book, as: 'book', attributes: ['title','authors','isbn'] },
                { model: User, as: 'user', attributes: ['username','firstname','lastname','email'] }
            ],
            order: [['createdAt', 'DESC']]
        }).then(borrowings => res.json(borrowings));
    }
});

router.put('/borrowings/:id/approve', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { id } = req.params;
    BookBorrowing.findByPk(id)
        .then(async bb => {
            if (!bb) return res.json({ success: false, message: 'Not found' });
            if (role === 'librarian' && !(await librarianOwnsBorrowing(req.auth.id, bb))) return res.status(403).json({ success: false, message: 'This borrowing belongs to another library.' });
            if (bb.status !== 'requested') return res.json({ success: false, message: 'Can only approve requested borrowings' });
            bb.status = 'borrowed';
            bb.save().then(() => res.json({ success: true }));
        })
        .catch(err => res.json({ success: false, error: err.message }));
});

router.put('/borrowings/:id/confirm-return', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { id } = req.params;
    BookBorrowing.findByPk(id)
        .then(async bb => {
            if (!bb) return res.json({ success: false, message: 'Not found' });
            if (role === 'librarian' && !(await librarianOwnsBorrowing(req.auth.id, bb))) return res.status(403).json({ success: false, message: 'This borrowing belongs to another library.' });
            if (bb.status !== 'returned') return res.json({ success: false, message: 'Can only confirm returned borrowings' });
            bb.status = 'successEnd';
            bb.save().then(() => {
                if (bb.library_id) {
                    BooksInLibraries.update(
                        { available: true },
                        { where: { book_id: bb.book_id, library_id: bb.library_id, available: false } }
                    ).catch(() => {});
                }
                res.json({ success: true });
            });
        })
        .catch(err => res.json({ success: false, error: err.message }));
});

router.put('/borrowings/:id/reject', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { id } = req.params;
    BookBorrowing.findByPk(id)
        .then(async bb => {
            if (!bb) return res.json({ success: false, message: 'Not found' });
            if (role === 'librarian' && !(await librarianOwnsBorrowing(req.auth.id, bb))) return res.status(403).json({ success: false, message: 'This borrowing belongs to another library.' });
            if (bb.status !== 'requested') return res.json({ success: false, message: 'Can only reject requested borrowings' });
            bb.destroy().then(() => res.json({ success: true }));
        })
        .catch(err => res.json({ success: false, error: err.message }));
});

/* ── Libraries ── */

router.get('/libraries', (req, res) => {
    Library.findAll()
        .then(libs => res.json(libs))
        .catch(err => res.json({ error: err.message }));
});

router.post('/libraries/create', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator') return res.json({ success: false, message: 'Admin only' });
    const { name, address, lat, lon, librarian_id } = req.body;
    Library.create({ name, address, lat, lon, librarian_id })
        .then(lib => res.json({ success: true, library: lib }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.put('/libraries/:id', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator') return res.json({ success: false, message: 'Admin only' });
    const { id } = req.params;
    const { name, address, lat, lon, librarian_id } = req.body;
    Library.update({ name, address, lat, lon, librarian_id }, { where: { id } })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

/* ── Books in Libraries ── */

router.get('/libraries/book/:book_id', (req, res) => {
    const { book_id } = req.params;
    BooksInLibraries.findAll({
        where: { book_id },
        include: [{ model: Library, as: 'library' }]
    })
    .then(rows => res.json(rows))
    .catch(err => res.json({ error: err.message }));
});

router.get('/libraries/:library_id/books', (req, res) => {
    const { library_id } = req.params;
    BooksInLibraries.findAll({
        where: { library_id },
        include: [{ model: Book, as: 'book' }]
    })
    .then(rows => res.json(rows))
    .catch(err => res.json({ error: err.message }));
});

router.post('/libraries/:library_id/books/add', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { library_id } = req.params;
    if (role === 'librarian') {
        return librarianOwnsLibrary(req.auth.id, library_id).then(owns => {
            if (!owns) return res.status(403).json({ success: false, message: 'This library is managed by another librarian.' });
            return addBookToLibrary(library_id, req.body.book_id, res);
        });
    }
    const { book_id } = req.body;
    BooksInLibraries.findOrCreate({
        where: { book_id, library_id },
        defaults: { available: true }
    })
    .then(([row, created]) => res.json({ success: true, created }))
    .catch(err => res.json({ success: false, error: err.message }));
});

router.delete('/libraries/:library_id/books/:book_id', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { library_id, book_id } = req.params;
    if (role === 'librarian') {
        return librarianOwnsLibrary(req.auth.id, library_id).then(owns => {
            if (!owns) return res.status(403).json({ success: false, message: 'This library is managed by another librarian.' });
            return BooksInLibraries.destroy({ where: { library_id, book_id } }).then(() => res.json({ success: true }));
        }).catch(err => res.status(500).json({ success: false, error: err.message }));
    }
    BooksInLibraries.destroy({ where: { library_id, book_id } })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

router.put('/libraries/:library_id/books/:book_id/availability', (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator' && role !== 'librarian') {
        return res.json({ success: false, message: 'Access denied' });
    }
    const { library_id, book_id } = req.params;
    const { available } = req.body;
    if (typeof available !== 'boolean') return res.status(400).json({ success: false, message: 'Availability must be true or false.' });
    if (role === 'librarian') {
        return librarianOwnsLibrary(req.auth.id, library_id).then(owns => {
            if (!owns) return res.status(403).json({ success: false, message: 'This library is managed by another librarian.' });
            return BooksInLibraries.update({ available }, { where: { library_id, book_id } }).then(() => res.json({ success: true }));
        }).catch(err => res.status(500).json({ success: false, error: err.message }));
    }
    BooksInLibraries.update({ available }, { where: { library_id, book_id } })
        .then(() => res.json({ success: true }))
        .catch(err => res.json({ success: false, error: err.message }));
});

function addBookToLibrary(library_id, book_id, res) {
    return BooksInLibraries.findOrCreate({ where: { book_id, library_id }, defaults: { available: true } })
        .then(([, created]) => res.json({ success: true, created }))
        .catch(err => res.status(500).json({ success: false, error: err.message }));
}

/* ── Statistics ── */

router.get('/stats/overview', async (req, res) => {
    const role = req.auth.role;
    if (role !== 'administrator') return res.json({ success: false, message: 'Admin only' });

    try {
        const totalBooks     = await Book.count();
        const totalUsers     = await User.count({ where: { role: 'student' } });
        const totalLibraries = await Library.count();
        const totalBorrowings = await BookBorrowing.count();

        const books = await Book.findAll({ attributes: ['genre'] });
        const genreMap = {};
        books.forEach(b => {
            const g = b.genre || 'Unknown';
            genreMap[g] = (genreMap[g] || 0) + 1;
        });
        const booksPerGenre = Object.entries(genreMap).map(([genre, count]) => ({ genre, count }));

        const bil = await BooksInLibraries.findAll({ include: [{ model: Library, as: 'library' }] });
        const libMap = {};
        bil.forEach(row => {
            const name = row.library ? row.library.name : 'Unknown';
            libMap[name] = (libMap[name] || 0) + 1;
        });
        const booksPerLibrary = Object.entries(libMap).map(([name, count]) => ({ name, count }));

        const studentTypes = await User.findAll({ where: { role: 'student' }, attributes: ['student_type'] });
        const typeMap = {};
        studentTypes.forEach(u => {
            const t = u.student_type || 'unspecified';
            typeMap[t] = (typeMap[t] || 0) + 1;
        });
        const studentsByType = Object.entries(typeMap).map(([type, count]) => ({ type, count }));

        res.json({ totalBooks, totalUsers, totalLibraries, totalBorrowings, booksPerGenre, booksPerLibrary, studentsByType });
    } catch (err) {
        res.json({ error: err.message });
    }
});

module.exports = router;
