(function () {
  const pairs = {
    'Digital Library': 'Ψηφιακή Βιβλιοθήκη',
    'Library': 'Βιβλιοθήκη', 'Libraries': 'Βιβλιοθήκες', 'Platform': 'Πλατφόρμα', 'Academic': 'Ακαδημαϊκοί πόροι',
    'Browse Books': 'Περιήγηση βιβλίων', 'My Borrowings': 'Οι δανεισμοί μου', 'Management': 'Διαχείριση',
    'Add Book': 'Προσθήκη βιβλίου', 'My Library Books': 'Τα βιβλία της βιβλιοθήκης μου', 'Manage Borrowings': 'Διαχείριση δανεισμών',
    'Admin': 'Διαχειριστής', 'Manage Users': 'Διαχείριση χρηστών', 'Statistics': 'Στατιστικά', 'Account': 'Λογαριασμός',
    'My Profile': 'Το προφίλ μου', 'Logout': 'Αποσύνδεση', 'Guest': 'Επισκέπτης', 'Student': 'Φοιτητής',
    'Librarian': 'Βιβλιοθηκονόμος', 'Administrator': 'Διαχειριστής', 'Guest account': 'Λογαριασμός επισκέπτη',
    'HY-359 · University of Crete': 'ΗΥ-359 · Πανεπιστήμιο Κρήτης',
    'A digital borrowing platform for libraries across Crete, serving students and researchers at partner universities.': 'Μια ψηφιακή πλατφόρμα δανεισμού για βιβλιοθήκες σε όλη την Κρήτη, για φοιτητές και ερευνητές των συνεργαζόμενων πανεπιστημίων.',
    'UoC — Heraklion': 'ΠΚ — Ηράκλειο', 'TUC — Chania': 'Πολυτεχνείο Κρήτης — Χανιά',
    'HMU — Rethymno': 'ΕΛΜΕΠΑ — Ρέθυμνο', 'UoC — Rethymno': 'ΠΚ — Ρέθυμνο',
    'Open Library': 'Open Library', 'Google Scholar': 'Google Scholar', 'University of Crete': 'Πανεπιστήμιο Κρήτης',
    'Tech. Univ. of Crete': 'Πολυτεχνείο Κρήτης', 'Display settings': 'Ρυθμίσεις εμφάνισης',
    'Switch language to Greek': 'Αλλαγή γλώσσας σε Ελληνικά', 'Switch language to English': 'Αλλαγή γλώσσας σε Αγγλικά',
    'Dark': 'Σκούρο', 'Dark mode': 'Σκούρα εμφάνιση', 'Light': 'Φωτεινό', 'Light mode': 'Φωτεινή εμφάνιση',
    'Switch to dark mode': 'Ενεργοποίηση σκούρας εμφάνισης', 'Switch to light mode': 'Ενεργοποίηση φωτεινής εμφάνισης',
    'Your digital library portal': 'Η ψηφιακή βιβλιοθήκη σου', 'User Login': 'Σύνδεση χρήστη', 'Admin Portal': 'Πύλη διαχειριστή',
    'Username': 'Όνομα χρήστη', 'Password': 'Κωδικός πρόσβασης', 'Sign In': 'Σύνδεση', 'OR': 'Ή',
    'Continue as Guest': 'Συνέχεια ως επισκέπτης', "Don't have an account?": 'Δεν έχεις λογαριασμό;',
    'Sign Up': 'Εγγραφή', 'Forgot password?': 'Ξέχασες τον κωδικό;', 'Admin / Librarian Portal': 'Πύλη διαχειριστή / βιβλιοθηκονόμου',
    '— Sign in with administrator or librarian credentials.': '— Συνδέσου με στοιχεία διαχειριστή ή βιβλιοθηκονόμου.',
    'Enter Admin Portal': 'Είσοδος στην πύλη διαχείρισης', 'Enter your username': 'Πληκτρολόγησε το όνομα χρήστη',
    'Enter your password': 'Πληκτρολόγησε τον κωδικό πρόσβασης', 'Admin username': 'Όνομα χρήστη διαχειριστή',
    'Admin password': 'Κωδικός διαχειριστή', 'Login': 'Σύνδεση', 'Submit': 'Υποβολή',
    'Create Account': 'Δημιουργία λογαριασμού', 'Register as a student to access the library': 'Κάνε εγγραφή ως φοιτητής για πρόσβαση στη βιβλιοθήκη',
    'First Name': 'Όνομα', 'Last Name': 'Επώνυμο', 'Email': 'Email', 'Age': 'Ηλικία', 'Gender': 'Φύλο',
    'Select…': 'Επίλεξε…', 'Male': 'Άνδρας', 'Female': 'Γυναίκα', 'Other': 'Άλλο', 'Address': 'Διεύθυνση',
    'Phone': 'Τηλέφωνο', 'University': 'Πανεπιστήμιο', 'Technical University of Crete': 'Πολυτεχνείο Κρήτης',
    'Hellenic Mediterranean University': 'Ελληνικό Μεσογειακό Πανεπιστήμιο', 'Student Type': 'Ιδιότητα φοιτητή',
    'Undergraduate': 'Προπτυχιακός', 'Postgraduate': 'Μεταπτυχιακός', 'PhD': 'Υποψήφιος διδάκτορας',
    'Already have an account?': 'Έχεις ήδη λογαριασμό;', 'Your email': 'Το email σου', 'Your age': 'Η ηλικία σου',
    'Your address': 'Η διεύθυνσή σου', 'First name': 'Όνομα', 'Last name': 'Επώνυμο', 'your@email.com': 'to-email-sou@example.com',
    'Choose a username': 'Διάλεξε όνομα χρήστη', 'Choose a password': 'Διάλεξε κωδικό πρόσβασης',
    'Your digital library portal': 'Η ψηφιακή βιβλιοθήκη σου',
    'Book Collection': 'Συλλογή βιβλίων', 'View details': 'Λεπτομέρειες', 'Loading…': 'Φόρτωση…', 'All Genres': 'Όλα τα είδη', 'Advanced': 'Σύνθετα φίλτρα',
    'Year From': 'Έτος από', 'Year To': 'Έτος έως', 'Pages From': 'Σελίδες από', 'Pages To': 'Σελίδες έως', 'Clear Filters': 'Καθαρισμός φίλτρων',
    'Search by title, author, ISBN or genre…': 'Αναζήτηση τίτλου, συγγραφέα, ISBN ή είδους…',
    'No books found': 'Δεν βρέθηκαν βιβλία', 'Try adjusting your search or filters.': 'Δοκίμασε να αλλάξεις την αναζήτηση ή τα φίλτρα.',
    'Borrow': 'Δανεισμός', 'Login to borrow': 'Συνδέσου για δανεισμό', 'Libraries': 'Βιβλιοθήκες', 'Reviews': 'Κριτικές',
    'No reviews yet.': 'Δεν υπάρχουν ακόμη κριτικές.', 'Login to write a review.': 'Συνδέσου για να γράψεις κριτική.',
    'Complete a borrowing to write a review.': 'Ολοκλήρωσε έναν δανεισμό για να γράψεις κριτική.', 'Write a Review': 'Γράψε κριτική',
    'Only available after completing a borrowing.': 'Διαθέσιμο μετά την ολοκλήρωση δανεισμού.', 'Share your thoughts…': 'Μοιράσου τη γνώμη σου…',
    'Submit Review': 'Υποβολή κριτικής', 'Available': 'Διαθέσιμο', 'Unavailable': 'Μη διαθέσιμο', 'Address': 'Διεύθυνση',
    'Distance': 'Απόσταση', 'Action': 'Ενέργεια', 'Not in any library yet': 'Δεν υπάρχει ακόμη σε βιβλιοθήκη',
    'No libraries yet': 'Δεν υπάρχουν ακόμη βιβλιοθήκες', 'Add a library to get started.': 'Πρόσθεσε μια βιβλιοθήκη για να ξεκινήσεις.',
    'Advanced search': 'Σύνθετη αναζήτηση', 'My Borrowings': 'Οι δανεισμοί μου', 'Books you have borrowed or requested': 'Βιβλία που έχεις δανειστεί ή ζητήσει',
    'No borrowings yet': 'Δεν έχεις ακόμη δανεισμούς', 'Browse books to get started.': 'Περιηγήσου στα βιβλία για να ξεκινήσεις.',
    'Return': 'Επιστροφή', 'Requested': 'Σε αναμονή', 'Borrowed': 'Δανεισμένο', 'Returned': 'Επιστράφηκε', 'Completed': 'Ολοκληρώθηκε',
    'Add New Book': 'Προσθήκη νέου βιβλίου', 'Add a book to the library collection': 'Πρόσθεσε βιβλίο στη συλλογή της βιβλιοθήκης',
    'Back': 'Πίσω', 'Click to upload cover': 'Πάτησε για μεταφόρτωση εξωφύλλου', '(PNG, JPG)': '(PNG, JPG)', 'Or paste a URL:': 'Ή επικόλλησε σύνδεσμο:',
    'Title *': 'Τίτλος *', 'ISBN': 'ISBN', 'Authors *': 'Συγγραφείς *', 'Genre': 'Είδος', 'Pages': 'Σελίδες',
    'Publication Year': 'Έτος έκδοσης', 'Description': 'Περιγραφή', 'Online URL': 'Ηλεκτρονικός σύνδεσμος', 'Add Book': 'Προσθήκη βιβλίου',
    'Cancel': 'Ακύρωση', 'Book title': 'Τίτλος βιβλίου', 'Author name(s)': 'Όνομα συγγραφέα', 'Number of pages': 'Αριθμός σελίδων',
    'A brief description of the book…': 'Σύντομη περιγραφή του βιβλίου…', 'Search by username, name or email…': 'Αναζήτηση ονόματος χρήστη, ονόματος ή email…',
    'All Roles': 'Όλοι οι ρόλοι', 'Manage Users': 'Διαχείριση χρηστών', 'No users found': 'Δεν βρέθηκαν χρήστες',
    'Could not load users': 'Δεν ήταν δυνατή η φόρτωση χρηστών', 'Access Denied': 'Δεν επιτρέπεται η πρόσβαση',
    'This area is for administrators only.': 'Αυτή η ενότητα είναι μόνο για διαχειριστές.', 'Role updated!': 'Ο ρόλος ενημερώθηκε!',
    'Could not update role': 'Δεν ήταν δυνατή η ενημέρωση ρόλου', 'Server error': 'Σφάλμα διακομιστή', 'Delete user': 'Διαγραφή χρήστη',
    'Delete User': 'Διαγραφή χρήστη', 'Delete this user? This cannot be undone.': 'Να διαγραφεί αυτός ο χρήστης; Η ενέργεια δεν αναιρείται.',
    'Delete': 'Διαγραφή', 'User deleted': 'Ο χρήστης διαγράφηκε', 'Could not delete user': 'Δεν ήταν δυνατή η διαγραφή χρήστη',
    'Libraries': 'Βιβλιοθήκες', 'Manage library locations across Crete': 'Διαχείριση τοποθεσιών βιβλιοθηκών στην Κρήτη',
    'Add Library': 'Προσθήκη βιβλιοθήκης', 'Library Name': 'Όνομα βιβλιοθήκης', 'Save Library': 'Αποθήκευση βιβλιοθήκης',
    'Books': 'Βιβλία', 'Books in': 'Βιβλία στη', 'No books assigned to this library yet.': 'Δεν έχουν προστεθεί ακόμη βιβλία σε αυτή τη βιβλιοθήκη.',
    'Statistics': 'Στατιστικά', 'Library system overview and analytics': 'Επισκόπηση και ανάλυση του συστήματος βιβλιοθήκης', 'Refresh': 'Ανανέωση',
    'Manage Borrowings': 'Διαχείριση δανεισμών', 'Review and manage book borrow requests': 'Έλεγχος και διαχείριση αιτημάτων δανεισμού',
    'Export / Print': 'Εξαγωγή / Εκτύπωση', 'All': 'Όλα', 'Pending': 'Σε αναμονή', 'Active': 'Ενεργά', 'Returned': 'Επιστράφηκαν',
    'Completed': 'Ολοκληρωμένα', 'Search book or student…': 'Αναζήτηση βιβλίου ή φοιτητή…', 'No borrowings': 'Δεν υπάρχουν δανεισμοί',
    'in this category': 'σε αυτή την κατηγορία', 'Approve': 'Έγκριση', 'Reject': 'Απόρριψη', 'Confirm': 'Επιβεβαίωση',
    'No data to print': 'Δεν υπάρχουν δεδομένα για εκτύπωση', 'Could not load data': 'Δεν ήταν δυνατή η φόρτωση δεδομένων',
    'My Library Books': 'Τα βιβλία της βιβλιοθήκης μου', 'Manage the books available in your library': 'Διαχείριση των διαθέσιμων βιβλίων της βιβλιοθήκης σου',
    'No library assigned': 'Δεν έχει ανατεθεί βιβλιοθήκη', 'You don’t have a library assigned yet. Contact an administrator.': 'Δεν σου έχει ανατεθεί ακόμη βιβλιοθήκη. Επικοινώνησε με διαχειριστή.',
    'My Profile': 'Το προφίλ μου', 'View and edit your account information': 'Δες και επεξεργάσου τα στοιχεία του λογαριασμού σου',
    'Could not load profile': 'Δεν ήταν δυνατή η φόρτωση προφίλ', 'Total Borrowings': 'Σύνολο δανεισμών', 'Save Changes': 'Αποθήκευση αλλαγών',
    'Reset': 'Επαναφορά', 'New password…': 'Νέος κωδικός…', 'Profile updated!': 'Το προφίλ ενημερώθηκε!',
    'Could not save changes': 'Δεν ήταν δυνατή η αποθήκευση αλλαγών', 'Profile photo updated!': 'Η φωτογραφία προφίλ ενημερώθηκε!',
    'Could not update photo': 'Δεν ήταν δυνατή η ενημέρωση φωτογραφίας', 'Image too large (max 5MB)': 'Η εικόνα είναι πολύ μεγάλη (μέγιστο 5MB)',
    'Account Recovery': 'Ανάκτηση λογαριασμού', 'Enter your email to recover your account': 'Πληκτρολόγησε το email σου για ανάκτηση λογαριασμού',
    'Email Address': 'Διεύθυνση email', 'Find My Account': 'Εύρεση λογαριασμού', 'Account found!': 'Ο λογαριασμός βρέθηκε!',
    'Your username is:': 'Το όνομα χρήστη σου είναι:', 'New Password': 'Νέος κωδικός', 'Confirm Password': 'Επιβεβαίωση κωδικού',
    'Reset Password': 'Επαναφορά κωδικού', 'Back to Login': 'Επιστροφή στη σύνδεση', 'Choose a new password': 'Διάλεξε νέο κωδικό',
    'Repeat new password': 'Επανάλαβε τον νέο κωδικό', 'No account found with that email.': 'Δεν βρέθηκε λογαριασμός με αυτό το email.',
    'Passwords do not match!': 'Οι κωδικοί δεν ταιριάζουν!', 'Password reset! You can now log in.': 'Ο κωδικός άλλαξε! Μπορείς τώρα να συνδεθείς.',
    'Your Data': 'Τα δεδομένα σου', 'See Books!': 'Δες τα βιβλία!', 'Add a book in Library!': 'Πρόσθεσε βιβλίο στη βιβλιοθήκη!',
    'Show all users in E-Libraries': 'Εμφάνιση χρηστών βιβλιοθηκών', 'See borrowed books': 'Δες τα δανεισμένα βιβλία',
    'Books in this library': 'Βιβλία σε αυτή τη βιβλιοθήκη', 'Book Details': 'Λεπτομέρειες βιβλίου', 'Details': 'Λεπτομέρειες',
    'Book not found': 'Το βιβλίο δεν βρέθηκε', 'About this book': 'Σχετικά με το βιβλίο', 'Publication year': 'Έτος έκδοσης',
    'Book details': 'Λεπτομέρειες βιβλίου', 'Publication and edition information': 'Πληροφορίες έκδοσης',
    'Borrow this book': 'Δανείσου αυτό το βιβλίο', 'Availability at partner libraries': 'Διαθεσιμότητα στις συνεργαζόμενες βιβλιοθήκες',
    'Reader feedback': 'Αξιολογήσεις αναγνωστών', 'Address not provided': 'Δεν έχει καταχωριστεί διεύθυνση',
    'Not in any library yet': 'Δεν υπάρχει ακόμη σε βιβλιοθήκη', 'Could not load book details': 'Δεν ήταν δυνατή η φόρτωση των λεπτομερειών',
    'Available copies': 'Διαθέσιμα αντίτυπα',
    'available copies': 'διαθέσιμα αντίτυπα',
    'Pages': 'Σελίδες', 'ISBN': 'ISBN', 'Find a copy': 'Βρες διαθέσιμο αντίτυπο', 'More about this book': 'Περισσότερα για το βιβλίο',
    'Open book source': 'Άνοιγμα πηγής βιβλίου', 'Back to books': 'Επιστροφή στα βιβλία', 'Read reviews': 'Διάβασε κριτικές',
    'No description available.': 'Δεν υπάρχει διαθέσιμη περιγραφή.', 'Sign in to access your account.': 'Συνδέσου για πρόσβαση στον λογαριασμό σου.',
    'This section is not available for your account.': 'Αυτή η ενότητα δεν είναι διαθέσιμη για τον λογαριασμό σου.',
    'Welcome back!': 'Καλώς επέστρεψες!', 'Account created! Please sign in.': 'Ο λογαριασμός δημιουργήθηκε! Συνδέσου για να συνεχίσεις.',
    'Could not borrow book': 'Δεν ήταν δυνατός ο δανεισμός βιβλίου', 'Borrow request sent!': 'Το αίτημα δανεισμού στάλθηκε!',
    'You already have an active request for this book.': 'Έχεις ήδη ενεργό αίτημα για αυτό το βιβλίο.', 'Not available': 'Μη διαθέσιμο',
    'No libraries found': 'Δεν βρέθηκαν βιβλιοθήκες', 'Close': 'Κλείσιμο', 'Save': 'Αποθήκευση', 'Edit': 'Επεξεργασία',
    'Search': 'Αναζήτηση', 'Status': 'Κατάσταση', 'Title': 'Τίτλος', 'Author': 'Συγγραφέας', 'Student': 'Φοιτητής',
    'Sign in to write a review.': 'Συνδέσου για να γράψεις κριτική.', 'Profile': 'Προφίλ', 'Login to review': 'Συνδέσου για κριτική',
    'Copy link': 'Αντιγραφή συνδέσμου', 'Choose…': 'Επίλεξε…', 'Email Address': 'Διεύθυνση email'
  };

  const elToEn = Object.fromEntries(Object.entries(pairs).map(([en, el]) => [el, en]));
  const dict = { en: elToEn, el: pairs };
  const storage = {
    get(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }
  };
  let language = storage.get('elibrary-language', 'en');
  let theme = storage.get('elibrary-theme', 'light');

  function translated(value, targetLanguage) {
    const trimmed = value.trim();
    const mapped = dict[targetLanguage][trimmed];
    if (!mapped) return value;
    const start = value.match(/^\s*/)[0];
    const end = value.match(/\s*$/)[0];
    return start + mapped + end;
  }

  function applyText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('script,style,noscript,textarea,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const next = translated(node.nodeValue, language);
      if (next !== node.nodeValue) node.nodeValue = next;
    });

    const attributes = ['placeholder', 'title', 'aria-label', 'alt'];
    root.querySelectorAll?.('*').forEach(element => {
      attributes.forEach(attribute => {
        if (element.hasAttribute(attribute)) {
          const current = element.getAttribute(attribute);
          const next = translated(current, language);
          if (current !== next) element.setAttribute(attribute, next);
        }
      });
    });
  }

  function updateControls() {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-language-label]').forEach(label => {
      const next = language === 'en'
        ? (label.closest('.footer-tool-button') ? 'Ελληνικά' : 'ΕΛ')
        : (label.closest('.footer-tool-button') ? 'English' : 'EN');
      if (label.textContent !== next) label.textContent = next;
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const dark = theme === 'dark';
      const icon = button.querySelector('i');
      if (icon) icon.className = 'fas ' + (dark ? 'fa-sun' : 'fa-moon');
      const label = button.querySelector('.theme-switch-label');
      if (label) {
        const next = language === 'el'
          ? (dark ? (label.closest('.footer-tool-button') ? 'Φωτεινή εμφάνιση' : 'Φωτεινό') : (label.closest('.footer-tool-button') ? 'Σκούρα εμφάνιση' : 'Σκούρο'))
          : (dark ? (label.closest('.footer-tool-button') ? 'Light mode' : 'Light') : (label.closest('.footer-tool-button') ? 'Dark mode' : 'Dark'));
        if (label.textContent !== next) label.textContent = next;
      }
      const aria = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', translated(aria, language));
      button.title = translated(aria, language);
    });
    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      const aria = language === 'en' ? 'Switch language to Greek' : 'Switch language to English';
      button.setAttribute('aria-label', translated(aria, language));
      button.title = translated(aria, language);
    });
  }

  function setLanguage(next) {
    language = next;
    storage.set('elibrary-language', language);
    applyText(document.body);
    updateControls();
  }

  function setTheme(next) {
    theme = next;
    storage.set('elibrary-theme', theme);
    updateControls();
  }

  document.addEventListener('click', event => {
    if (event.target.closest('[data-language-toggle]')) setLanguage(language === 'en' ? 'el' : 'en');
    if (event.target.closest('[data-theme-toggle]')) setTheme(theme === 'light' ? 'dark' : 'light');
  });

  function initialize() {
    applyText(document.body);
    updateControls();
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) node.nodeValue = translated(node.nodeValue, language);
          else if (node.nodeType === Node.ELEMENT_NODE) applyText(node);
        });
      });
      updateControls();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.setLanguage = setLanguage;
  window.setTheme = setTheme;
  window.getLanguage = () => language;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
