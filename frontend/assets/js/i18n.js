(function () {
  const pairs = {
    'Digital Library': 'Ψηφιακή Βιβλιοθήκη',
    'Digital Library System': 'Ψηφιακό Σύστημα Βιβλιοθήκης',
    'Dept. of Computer Science, University of Crete': 'Τμήμα Επιστήμης Υπολογιστών, Πανεπιστήμιο Κρήτης',
    'Built by': 'Δημιουργήθηκε από',
    'Library': 'Βιβλιοθήκη', 'Libraries': 'Βιβλιοθήκες', 'Platform': 'Πλατφόρμα', 'Academic': 'Ακαδημαϊκοί πόροι',
    'Browse Books': 'Περιήγηση βιβλίων', 'My Borrowings': 'Οι δανεισμοί μου', 'Management': 'Διαχείριση',
    'Add Book': 'Προσθήκη βιβλίου', 'My Library Books': 'Τα βιβλία της βιβλιοθήκης μου', 'Manage Borrowings': 'Διαχείριση δανεισμών',
    'Admin': 'Διαχειριστής', 'Manage Users': 'Διαχείριση χρηστών', 'Statistics': 'Στατιστικά', 'Account': 'Λογαριασμός',
    'My Profile': 'Το προφίλ μου', 'Logout': 'Αποσύνδεση', 'Guest': 'Επισκέπτης', 'Student': 'Φοιτητής',
    'student': 'Φοιτητής', 'librarian': 'Βιβλιοθηκονόμος', 'administrator': 'Διαχειριστής', 'Role': 'Ρόλος',
    'Librarian': 'Βιβλιοθηκονόμος', 'Administrator': 'Διαχειριστής', 'Guest account': 'Λογαριασμός επισκέπτη',
    'HY-359 · University of Crete': 'ΗΥ-359 · Πανεπιστήμιο Κρήτης',
    'A digital borrowing platform for libraries across Crete, serving students and researchers at partner universities.': 'Μια ψηφιακή πλατφόρμα δανεισμού για βιβλιοθήκες σε όλη την Κρήτη, για φοιτητές και ερευνητές των συνεργαζόμενων πανεπιστημίων.',
    'UoC — Heraklion': 'ΠΚ — Ηράκλειο', 'TUC — Chania': 'Πολυτεχνείο Κρήτης — Χανιά',
    'HMU — Rethymno': 'ΕΛΜΕΠΑ — Ρέθυμνο', 'UoC — Rethymno': 'ΠΚ — Ρέθυμνο',
    'Open Library': 'Open Library', 'Google Scholar': 'Google Scholar', 'University of Crete': 'Πανεπιστήμιο Κρήτης',
    'Tech. Univ. of Crete': 'Πολυτεχνείο Κρήτης', 'Display settings': 'Ρυθμίσεις εμφάνισης',
    'Collapse sidebar': 'Σύμπτυξη πλευρικής γραμμής', 'Expand sidebar': 'Ανάπτυξη πλευρικής γραμμής',
    'Resize sidebar': 'Αλλαγή πλάτους πλευρικής γραμμής',
    'Open navigation': 'Άνοιγμα πλοήγησης',
    'Change Photo': 'Αλλαγή φωτογραφίας', 'Click to change photo': 'Πάτησε για αλλαγή φωτογραφίας',
    'Profile photo': 'Φωτογραφία προφίλ',
    'Switch language to Greek': 'Αλλαγή γλώσσας σε Ελληνικά', 'Switch language to English': 'Αλλαγή γλώσσας σε Αγγλικά',
    'Dark': 'Σκούρο', 'Dark mode': 'Σκούρα εμφάνιση', 'Light': 'Φωτεινό', 'Light mode': 'Φωτεινή εμφάνιση',
    'Switch to dark mode': 'Ενεργοποίηση σκούρας εμφάνισης', 'Switch to light mode': 'Ενεργοποίηση φωτεινής εμφάνισης',
    'Your digital library portal': 'Η ψηφιακή βιβλιοθήκη σου', 'User Login': 'Σύνδεση χρήστη', 'Admin Portal': 'Πύλη διαχειριστή',
    'Try a demo account': 'Δοκίμασε έναν λογαριασμό επίδειξης', 'Local sample accounts for exploring the app': 'Τοπικοί δοκιμαστικοί λογαριασμοί για περιήγηση στην εφαρμογή',
    'Student': 'Φοιτητής', 'Admin': 'Διαχειριστής', 'Librarian': 'Βιβλιοθηκονόμος', 'Guest': 'Επισκέπτης',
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
    'Explore': 'Εξερεύνηση', 'Map': 'Χάρτης', 'Directions': 'Οδηγίες', 'straight-line': 'ευθεία απόσταση',
    'Find libraries near you': 'Βρες βιβλιοθήκες κοντά σου', 'Allow location access to calculate distance and plan a route.': 'Επίτρεψε την πρόσβαση στην τοποθεσία για υπολογισμό απόστασης και διαδρομής.',
    'Use my location': 'Χρήση της τοποθεσίας μου', 'Update location': 'Ενημέρωση τοποθεσίας', 'Finding location…': 'Εντοπισμός τοποθεσίας…',
    'Sorted by distance': 'Ταξινόμηση βάσει απόστασης', 'Distances are approximate and measured in a straight line.': 'Οι αποστάσεις είναι κατά προσέγγιση και υπολογίζονται σε ευθεία γραμμή.',
    'Distances are straight-line estimates; OpenStreetMap provides road directions.': 'Οι αποστάσεις είναι εκτιμήσεις σε ευθεία γραμμή· το OpenStreetMap παρέχει οδικές διαδρομές.',
    'Location is not available in this browser.': 'Η τοποθεσία δεν είναι διαθέσιμη σε αυτό το πρόγραμμα περιήγησης.',
    'Location permission was not granted.': 'Δεν δόθηκε άδεια πρόσβασης στην τοποθεσία.', 'Could not determine your location.': 'Δεν ήταν δυνατός ο εντοπισμός της τοποθεσίας σου.',
    'Location access was blocked. Allow it in your browser settings, or open a library map below.': 'Η πρόσβαση στην τοποθεσία αποκλείστηκε. Επίτρεψέ την από τις ρυθμίσεις του προγράμματος περιήγησης ή άνοιξε τον χάρτη μιας βιβλιοθήκης παρακάτω.',
    'Your location could not be found. You can still open each library map below.': 'Δεν ήταν δυνατός ο εντοπισμός σου. Μπορείς να ανοίξεις τον χάρτη κάθε βιβλιοθήκης παρακάτω.',
    'Distance unavailable until location is selected.': 'Η απόσταση θα εμφανιστεί μόλις επιλεγεί τοποθεσία.',
    'Join the conversation': 'Πάρε μέρος στη συζήτηση', 'Sign in to share your review of this book.': 'Συνδέσου για να γράψεις την κριτική σου για αυτό το βιβλίο.',
    'Sign in': 'Σύνδεση', 'After returning a book, you can leave a review here.': 'Αφού επιστρέψεις ένα βιβλίο, μπορείς να γράψεις εδώ την κριτική σου.',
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
    'leave blank to keep current': 'άφησέ το κενό για να διατηρήσεις τον τρέχοντα κωδικό',
    '(leave blank to keep current)': '(άφησέ το κενό για να διατηρήσεις τον τρέχοντα κωδικό)',
    'Could not save changes': 'Δεν ήταν δυνατή η αποθήκευση αλλαγών', 'Profile photo updated!': 'Η φωτογραφία προφίλ ενημερώθηκε!',
    'Could not update photo': 'Δεν ήταν δυνατή η ενημέρωση φωτογραφίας', 'Image too large (max 5MB)': 'Η εικόνα είναι πολύ μεγάλη (μέγιστο 5MB)',
    'Account Recovery': 'Ανάκτηση λογαριασμού', 'Enter your email to recover your account': 'Πληκτρολόγησε το email σου για ανάκτηση λογαριασμού',
    'Password recovery': 'Ανάκτηση κωδικού', 'Secure email recovery is not configured for this demo.': 'Η ασφαλής ανάκτηση μέσω email δεν είναι ρυθμισμένη σε αυτή την επίδειξη.',
    'Contact a library administrator to reset your password.': 'Επικοινώνησε με διαχειριστή βιβλιοθήκης για επαναφορά του κωδικού σου.', 'Back to login': 'Επιστροφή στη σύνδεση',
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
    'Available copies': 'Διαθέσιμα αντίτυπα', 'Availability': 'Διαθεσιμότητα',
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
    'Copy link': 'Αντιγραφή συνδέσμου', 'Choose…': 'Επίλεξε…', 'Email Address': 'Διεύθυνση email',
    'Active loans': 'Ενεργοί δανεισμοί', 'Awaiting approval': 'Σε αναμονή έγκρισης',
    'Returned or completed': 'Επιστραφέντα ή ολοκληρωμένα', 'Filter borrowings': 'Φίλτρα δανεισμών',
    'All': 'Όλα', 'Requested': 'Σε αναμονή', 'Active': 'Ενεργός', 'Returned': 'Επιστραμμένο',
    'Completed': 'Ολοκληρωμένο', 'No borrowings yet': 'Δεν υπάρχουν δανεισμοί ακόμη',
    'Could not load data': 'Δεν ήταν δυνατή η φόρτωση των στοιχείων',
    'No borrowings in this category': 'Δεν υπάρχουν δανεισμοί σε αυτή την κατηγορία',
    'Retry': 'Επανάληψη', 'Return Book': 'Επιστροφή βιβλίου',
    'Yes, Return': 'Ναι, επιστροφή', 'Are you sure you want to mark this book as returned?': 'Θέλεις σίγουρα να δηλώσεις το βιβλίο ως επιστραμμένο;',
    'Book marked as returned!': 'Το βιβλίο δηλώθηκε ως επιστραμμένο!', 'Could not update': 'Δεν ήταν δυνατή η ενημέρωση',
    'Server error': 'Σφάλμα διακομιστή', 'Awaiting librarian approval': 'Αναμονή έγκρισης από βιβλιοθηκονόμο',
    'Awaiting return confirmation': 'Αναμονή επιβεβαίωσης επιστροφής', 'Write Review': 'Γράψε κριτική',
    'Browse the catalog to find your next read.': 'Περιηγήσου στον κατάλογο για το επόμενο βιβλίο σου.',
    'No borrowings in this category': 'Δεν υπάρχουν δανεισμοί σε αυτή την κατηγορία',
    'Choose another filter to see more of your borrowing history.': 'Επίλεξε άλλο φίλτρο για να δεις περισσότερους δανεισμούς.',
    'Please try again in a moment.': 'Δοκίμασε ξανά σε λίγο.', 'Retry': 'Επανάληψη',
    'Due': 'Προθεσμία', 'OVERDUE': 'ΕΚΠΡΟΘΕΣΜΟ', 'Return Book': 'Επιστροφή βιβλίου', 'Yes, Return': 'Ναι, επιστροφή',
    'Are you sure you want to mark this book as returned?': 'Θέλεις σίγουρα να δηλώσεις το βιβλίο ως επιστραμμένο;',
    'Book marked as returned!': 'Το βιβλίο δηλώθηκε ως επιστραμμένο!', 'Could not update': 'Δεν ήταν δυνατή η ενημέρωση',
    'Awaiting librarian approval': 'Αναμονή έγκρισης από βιβλιοθηκονόμο',
    'Awaiting return confirmation': 'Αναμονή επιβεβαίωσης επιστροφής', 'Write Review': 'Γράψε κριτική',
    'Books you have borrowed or requested': 'Βιβλία που έχεις δανειστεί ή ζητήσει',
    'is due in': 'λήγει σε', 'Please return it soon!': 'Παρακαλούμε επέστρεψέ το σύντομα!',
    'day': 'ημέρα', 'days': 'ημέρες',
    'Guest account': 'Λογαριασμός επισκέπτη',
    '1 stars': '1 αστέρι', '2 stars': '2 αστέρια', '3 stars': '3 αστέρια', '4 stars': '4 αστέρια', '5 stars': '5 αστέρια'
    , 'Unknown Author': 'Άγνωστος συγγραφέας', 'Untitled': 'Χωρίς τίτλο',
    'Programming': 'Προγραμματισμός', 'Computer Science': 'Επιστήμη Υπολογιστών', 'Artificial Intelligence': 'Τεχνητή νοημοσύνη',
    'Software Engineering': 'Τεχνολογία λογισμικού', 'Databases': 'Βάσεις δεδομένων', 'Mathematics': 'Μαθηματικά',
    'Networking': 'Δίκτυα', 'Systems': 'Συστήματα',
    'Your loan requests and borrowed books will appear here. Browse the catalog to find your next read.': 'Τα αιτήματα και οι δανεισμοί σου θα εμφανίζονται εδώ. Περιηγήσου στον κατάλογο για το επόμενο βιβλίο σου.',
    'A handbook of agile software craftsmanship.': 'Ένας οδηγός για την τέχνη της ευέλικτης ανάπτυξης λογισμικού.',
    'From journeyman to master.': 'Από τεχνίτης σε μάστορα.',
    'The classic algorithms textbook.': 'Το κλασικό σύγγραμμα αλγορίθμων.',
    'Elements of reusable object-oriented software.': 'Στοιχεία επαναχρησιμοποιήσιμου αντικειμενοστρεφούς λογισμικού.',
    'Fundamental algorithms by Knuth.': 'Θεμελιώδεις αλγόριθμοι από τον Knuth.',
    'Deep dive into JavaScript.': 'Μια εις βάθος εξερεύνηση της JavaScript.',
    'A modern introduction to programming with JavaScript.': 'Μια σύγχρονη εισαγωγή στον προγραμματισμό με JavaScript.',
    'Classic MIT intro to CS.': 'Κλασική εισαγωγή στην επιστήμη υπολογιστών από το MIT.',
    'The dinosaur book on operating systems.': 'Το κλασικό σύγγραμμα λειτουργικών συστημάτων.',
    'A top-down approach to networking.': 'Μια προσέγγιση από πάνω προς τα κάτω στα δίκτυα.',
    'The standard database textbook.': 'Το καθιερωμένο σύγγραμμα βάσεων δεδομένων.',
    'The most widely used AI textbook.': 'Το πιο διαδεδομένο σύγγραμμα τεχνητής νοημοσύνης.',
    'Comprehensive deep learning textbook.': 'Ένα πλήρες σύγγραμμα βαθιάς μάθησης.',
    'Essays on software engineering.': 'Δοκίμια για την τεχνολογία λογισμικού.',
    'Improving the design of existing code.': 'Βελτίωση της σχεδίασης υπάρχοντος κώδικα.',
    'A practical handbook of software construction.': 'Ένας πρακτικός οδηγός κατασκευής λογισμικού.',
    'The Dragon Book on compilers.': 'Το γνωστό σύγγραμμα μεταγλωττιστών «The Dragon Book».',
    'Discrete math for computer science students.': 'Διακριτά μαθηματικά για φοιτητές επιστήμης υπολογιστών.',
    'A modern introduction to linear algebra.': 'Μια σύγχρονη εισαγωγή στη γραμμική άλγεβρα.',
    'A hands-on, project-based introduction to Python.': 'Μια πρακτική, βασισμένη σε έργα εισαγωγή στην Python.'
  };

  Object.assign(pairs, {
    'Awaiting return': 'Αναμονή επιβεβαίωσης επιστροφής', 'Done': 'Ολοκληρώθηκε',
    'Request approved!': 'Το αίτημα εγκρίθηκε!', 'Request rejected.': 'Το αίτημα απορρίφθηκε.',
    'Return confirmed!': 'Η επιστροφή επιβεβαιώθηκε!', 'Reject Request': 'Απόρριψη αιτήματος',
    'Reject and delete this borrow request?': 'Να απορριφθεί και να διαγραφεί αυτό το αίτημα δανεισμού;',
    'Reject': 'Απόρριψη', 'Confirm': 'Επιβεβαίωση', 'No data to print': 'Δεν υπάρχουν δεδομένα για εκτύπωση',
    'Books in Library': 'Βιβλία στη βιβλιοθήκη', 'Books in Library (': 'Βιβλία στη βιβλιοθήκη (',
    'Actions': 'Ενέργειες', 'Title': 'Τίτλος', 'Authors': 'Συγγραφείς', 'Availability': 'Διαθεσιμότητα',
    'Available': 'Διαθέσιμο', 'Unavailable': 'Μη διαθέσιμο', 'Add': 'Προσθήκη',
    'No books yet': 'Δεν υπάρχουν ακόμη βιβλία', 'Add books to this library.': 'Πρόσθεσε βιβλία σε αυτή τη βιβλιοθήκη.',
    'Access Denied': 'Δεν επιτρέπεται η πρόσβαση', 'Only librarians and administrators can add books.': 'Μόνο βιβλιοθηκονόμοι και διαχειριστές μπορούν να προσθέτουν βιβλία.',
    'Total Books': 'Σύνολο βιβλίων', 'Students': 'Φοιτητές', 'Total Borrowings': 'Σύνολο δανεισμών',
    'Books by Genre': 'Βιβλία ανά είδος', 'Books per Library': 'Βιβλία ανά βιβλιοθήκη',
    'Students by Type': 'Φοιτητές ανά ιδιότητα', 'No data yet': 'Δεν υπάρχουν ακόμη δεδομένα',
    'Genre': 'Είδος', 'Type': 'Ιδιότητα', 'Undergrad': 'Προπτυχιακοί', 'Postgrad': 'Μεταπτυχιακοί',
    'Other': 'Άλλο', 'Borrowing Report': 'Αναφορά δανεισμών', 'Generated:': 'Δημιουργήθηκε:',
    'Role': 'Ρόλος', 'Change role': 'Αλλαγή ρόλου', 'Delete user': 'Διαγραφή χρήστη',
    'Mark Unavailable': 'Σήμανση ως μη διαθέσιμο', 'Mark Available': 'Σήμανση ως διαθέσιμο',
    'Already in library or error': 'Υπάρχει ήδη στη βιβλιοθήκη ή παρουσιάστηκε σφάλμα',
    'Book added to library!': 'Το βιβλίο προστέθηκε στη βιβλιοθήκη!'
  });

  const elToEn = Object.fromEntries(Object.entries(pairs).map(([en, el]) => [el, en]));
  Object.assign(elToEn, {
    'Φοιτητής': 'Student', 'Βιβλιοθηκονόμος': 'Librarian',
    'Διαχειριστής': 'Administrator', 'Επισκέπτης': 'Guest'
  });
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
    if (!mapped) {
      const dynamic = translateDynamic(trimmed, targetLanguage);
      if (dynamic === null) return value;
      return value.match(/^\s*/)[0] + dynamic + value.match(/\s*$/)[0];
    }
    const start = value.match(/^\s*/)[0];
    const end = value.match(/\s*$/)[0];
    return start + mapped + end;
  }

  function translateDynamic(value, targetLanguage) {
    let match;
    if (targetLanguage === 'el') {
      if ((match = value.match(/^(\d+) books? in the collection$/i))) return `${match[1]} βιβλία στη συλλογή`;
      if ((match = value.match(/^(\d+) available copies$/i))) return `${match[1]} διαθέσιμα αντίτυπα`;
      if ((match = value.match(/^Due in (\d+) days?$/i))) return `Λήγει σε ${match[1]} ημέρες`;
      if ((match = value.match(/^Overdue by (\d+) days?$/i))) return `Εκπρόθεσμο κατά ${match[1]} ημέρες`;
    } else {
      if ((match = value.match(/^(\d+) βιβλία στη συλλογή$/i))) return `${match[1]} books in the collection`;
      if ((match = value.match(/^(\d+) διαθέσιμα αντίτυπα$/i))) return `${match[1]} available copies`;
      if ((match = value.match(/^Λήγει σε (\d+) ημέρες$/i))) return `Due in ${match[1]} days`;
      if ((match = value.match(/^Εκπρόθεσμο κατά (\d+) ημέρες$/i))) return `Overdue by ${match[1]} days`;
    }
    return null;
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
    const elements = root.nodeType === Node.ELEMENT_NODE
      ? [root, ...root.querySelectorAll('*')]
      : [...(root.querySelectorAll?.('*') || [])];
    elements.forEach(element => {
      if (element.hasAttribute('data-translate-value')) {
        const currentValue = element.value;
        const nextValue = translated(currentValue, language);
        if (nextValue !== currentValue) element.value = nextValue;
      }
      attributes.forEach(attribute => {
        if (element.hasAttribute(attribute)) {
          if (element.closest('[data-no-translate]')) return;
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
    window.dispatchEvent(new Event('library-language-change'));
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
