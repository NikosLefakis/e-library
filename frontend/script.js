// ─── Page title / icon map for topbar ───────────────────────────────────────
const PAGE_TITLES = {
  books:        { title: 'Browse Books',       icon: 'fas fa-book' },
  bookdetail:   { title: 'Book Details',       icon: 'fas fa-book-open' },
  borrowed:     { title: 'My Borrowings',      icon: 'fas fa-bookmark' },
  addbook:      { title: 'Add Book',           icon: 'fas fa-plus-circle' },
  users:        { title: 'Manage Users',       icon: 'fas fa-users' },
  stats:        { title: 'Statistics',         icon: 'fas fa-chart-pie' },
  libraries:    { title: 'Libraries',          icon: 'fas fa-building-columns' },
  manageborrow: { title: 'Manage Borrowings',  icon: 'fas fa-clipboard-list' },
  libbooks:     { title: 'My Library Books',   icon: 'fas fa-building-columns' },
  profile:      { title: 'My Profile',         icon: 'fas fa-user-circle' },
};

function updateTopbar(page) {
  const info = PAGE_TITLES[page] || { title: 'E-Library', icon: 'fas fa-home' };
  $('#topbar-title').text(info.title);
  $('#topbar-icon').html('<i class="' + info.icon + '"></i>');
}

function startClock() {
  function tick() {
    const now  = new Date();
    const locale = window.getLanguage && window.getLanguage() === 'el' ? 'el-GR' : 'en-GB';
    const time = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' });
    $('#topbar-time').text(date + '  ' + time);
  }
  tick();
  if (window._libraryClock) clearInterval(window._libraryClock);
  window._libraryClock = setInterval(tick, 30000);
  window.refreshLibraryClock = tick;
}
window.addEventListener('library-language-change', () => {
  window.refreshLibraryClock?.();
  updateSidebarControls();
});

const SIDEBAR_MIN_WIDTH = 84;
const SIDEBAR_MAX_WIDTH = 360;
const SIDEBAR_COMPACT_THRESHOLD = 150;
const SIDEBAR_DEFAULT_WIDTH = 268;
let lastExpandedSidebarWidth = SIDEBAR_DEFAULT_WIDTH;

function updateSidebarControls(width = parseInt(getComputedStyle(document.body).getPropertyValue('--sidebar-w'), 10) || SIDEBAR_DEFAULT_WIDTH) {
  const collapsed = width < SIDEBAR_COMPACT_THRESHOLD;
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  const toggle = document.getElementById('sidebar-collapse-toggle');
  if (toggle) {
    const language = window.getLanguage?.() || 'en';
    const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    const icon = toggle.querySelector('i');
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.setAttribute('aria-label', language === 'el' ? (collapsed ? 'Ανάπτυξη πλευρικής γραμμής' : 'Σύμπτυξη πλευρικής γραμμής') : label);
    toggle.title = toggle.getAttribute('aria-label');
    if (icon) icon.className = 'fas ' + (collapsed ? 'fa-angles-right' : 'fa-angles-left');
  }
  const handle = document.getElementById('sidebar-resize-handle');
  if (handle) handle.setAttribute('aria-valuenow', String(Math.round(width)));
}

function setSidebarWidth(width, persist = true) {
  const next = Math.max(SIDEBAR_MIN_WIDTH, Math.min(SIDEBAR_MAX_WIDTH, Math.round(width)));
  document.body.style.setProperty('--sidebar-w', `${next}px`);
  updateSidebarControls(next);
  if (persist) {
    if (next >= SIDEBAR_COMPACT_THRESHOLD) lastExpandedSidebarWidth = next;
    try {
      localStorage.setItem('elibrary-sidebar-width', String(next));
      localStorage.setItem('elibrary-sidebar-expanded-width', String(lastExpandedSidebarWidth));
    } catch (_) {}
  }
  return next;
}

function setSidebarCollapsed(collapsed) {
  let width = parseInt(getComputedStyle(document.body).getPropertyValue('--sidebar-w'), 10) || SIDEBAR_DEFAULT_WIDTH;
  if (collapsed) {
    if (width >= SIDEBAR_COMPACT_THRESHOLD) lastExpandedSidebarWidth = width;
    width = SIDEBAR_MIN_WIDTH;
  } else {
    width = Math.max(SIDEBAR_COMPACT_THRESHOLD, lastExpandedSidebarWidth || SIDEBAR_DEFAULT_WIDTH);
  }
  setSidebarWidth(width);
}
window.toggleSidebar = function() {
  setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed'));
};
try {
  lastExpandedSidebarWidth = Number(localStorage.getItem('elibrary-sidebar-expanded-width')) || SIDEBAR_DEFAULT_WIDTH;
  setSidebarWidth(Number(localStorage.getItem('elibrary-sidebar-width')) || SIDEBAR_DEFAULT_WIDTH, false);
} catch (_) { setSidebarWidth(SIDEBAR_DEFAULT_WIDTH, false); }

const sidebarResizeHandle = document.getElementById('sidebar-resize-handle');
if (sidebarResizeHandle) {
  let resizingSidebar = false;
  sidebarResizeHandle.addEventListener('pointerdown', event => {
    if (window.innerWidth <= 760 || event.button !== 0) return;
    resizingSidebar = true;
    sidebarResizeHandle.classList.add('is-dragging');
    document.body.classList.add('sidebar-resizing');
    sidebarResizeHandle.setPointerCapture(event.pointerId);
    setSidebarWidth(event.clientX, false);
    event.preventDefault();
  });
  sidebarResizeHandle.addEventListener('pointermove', event => {
    if (resizingSidebar) setSidebarWidth(event.clientX, false);
  });
  const finishSidebarResize = event => {
    if (!resizingSidebar) return;
    resizingSidebar = false;
    sidebarResizeHandle.classList.remove('is-dragging');
    document.body.classList.remove('sidebar-resizing');
    if (sidebarResizeHandle.hasPointerCapture(event.pointerId)) sidebarResizeHandle.releasePointerCapture(event.pointerId);
    setSidebarWidth(parseInt(getComputedStyle(document.body).getPropertyValue('--sidebar-w'), 10) || SIDEBAR_DEFAULT_WIDTH);
  };
  sidebarResizeHandle.addEventListener('pointerup', finishSidebarResize);
  sidebarResizeHandle.addEventListener('pointercancel', finishSidebarResize);
  sidebarResizeHandle.addEventListener('keydown', event => {
    const current = parseInt(getComputedStyle(document.body).getPropertyValue('--sidebar-w'), 10) || SIDEBAR_DEFAULT_WIDTH;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setSidebarWidth(current + (event.key === 'ArrowRight' ? 16 : -16));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSidebarWidth(SIDEBAR_MIN_WIDTH);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSidebarWidth(SIDEBAR_MAX_WIDTH);
    }
  });
}

// ─── Auth ────────────────────────────────────────────────────────────────────
function showAuth() {
  $('#auth-container').css('display', 'flex');
  $('#app-shell').hide();
  $('#app-footer').hide();
}

function showApp() {
  $('#auth-container').hide();
  $('#app-shell').css('display', 'flex');
  $('#app-footer').show();

  // Footer year
  $('#footer-year').text(new Date().getFullYear());

  // Reset all role-specific nav items first
  $('#nav-borrowed, #nav-profile').hide();
  $('#mgmt-label, #nav-addbook, #nav-libbooks, #nav-manageborrow').hide();
  $('#admin-label, #nav-users, #nav-libraries, #nav-stats').hide();
  $('#footer-borrowed, #footer-profile, #footer-libraries').hide();
  $('#badge-pending').hide();

  const role   = getCookie('user_role') || 'guest';
  const userId = getCookie('user_id');
  $('#sidebar-profile-button').prop('disabled', !userId).attr('aria-disabled', String(!userId));

  $('#sb-role').text(role.charAt(0).toUpperCase() + role.slice(1));

  // Reset topbar user state
  $('#topbar-user-name').text('Guest');
  $('#topbar-avatar').text('G');
  $('#topbar-account-toggle').prop('disabled', true).attr({
    'aria-disabled': 'true',
    title: 'Guest account'
  }).addClass('guest-user-pill');

  if (userId) {
    $('#footer-borrowed, #footer-profile').show();
    $('#topbar-account-toggle').prop('disabled', false).attr({
      'aria-disabled': 'false',
      title: 'My Profile'
    }).removeClass('guest-user-pill');
    getProfileInfo().then(info => {
      if (!info) return;
      const name = [info.firstname, info.lastname].filter(Boolean).join(' ') || info.username || 'User';
      $('#sb-username').text(name);

      // Sidebar avatar
      if (info.photo) {
        $('#sb-avatar').html('<img src="' + info.photo + '" alt="' + name.replace(/[&<>"']/g, '') + '" style="width:38px;height:38px;border-radius:50%;object-fit:cover;display:block">');
      } else {
        $('#sb-avatar').text(name.charAt(0).toUpperCase());
      }

      // Topbar user pill
      $('#topbar-user-name').text(info.firstname || info.username || 'User');
      if (info.photo) {
        $('#topbar-avatar').html('<img src="' + info.photo + '" alt="' + name.replace(/[&<>"']/g, '') + '">');
      } else {
        $('#topbar-avatar').text(name.charAt(0).toUpperCase());
      }
    }).catch(() => {});

    $('#nav-borrowed, #nav-profile').css('display', 'flex');
  } else {
    $('#sb-username').text('Guest');
    $('#sb-avatar').text('G');
  }

  if (role === 'librarian') {
    $('#mgmt-label').css('display', 'block');
    $('#nav-libbooks, #nav-manageborrow').css('display', 'flex');
  }
  if (role === 'administrator') {
    $('#footer-libraries').show();
    $('#mgmt-label').css('display', 'block');
    $('#nav-addbook, #nav-libbooks, #nav-manageborrow').css('display', 'flex');
    $('#admin-label').css('display', 'block');
    $('#nav-users, #nav-libraries, #nav-stats').css('display', 'flex');
    loadPendingBadge();
  }

  startClock();
}

// ─── Routes & navigation ─────────────────────────────────────────────────────
const routes = {
  books:        'pages/book/list/list_book.html',
  bookdetail:   'pages/book/list/book_detail.html',
  borrowed:     'pages/book/list/list_borrowed_books.html',
  addbook:      'pages/book/forms/create_book_form.html',
  users:        'pages/administrator/list_users.html',
  stats:        'pages/administrator/statistics.html',
  libraries:    'pages/administrator/list_libraries.html',
  manageborrow: 'pages/librarian/manage_borrowings.html',
  libbooks:     'pages/librarian/manage_books.html',
  profile:      'pages/user/profile.html',
};

const PAGE_ROLES = {
  addbook: ['administrator', 'librarian'],
  users: ['administrator'],
  stats: ['administrator'],
  libraries: ['administrator'],
  manageborrow: ['administrator', 'librarian'],
  libbooks: ['administrator', 'librarian'],
};

function navigate(page) {
  if (!routes[page]) return;
  window.dispatchEvent(new Event('app:route-changing'));
  closeAccountMenu();
  const role = getCookie('user_role') || 'guest';
  const needsAccount = page === 'profile' || page === 'borrowed';
  const allowed = (!needsAccount || !!getCookie('user_id')) &&
    (!PAGE_ROLES[page] || PAGE_ROLES[page].includes(role));
  if (!allowed) {
    if (page === 'profile' || page === 'borrowed') {
      toast('Sign in to access your account.', 'warning');
    } else {
      toast('This section is not available for your account.', 'warning');
    }
    page = 'books';
  }
  window.location.hash = page;
  $('.nav-item').removeClass('active');
  $('#nav-' + page).addClass('active');
  $('#app-load').html('<div class="spinner"></div>');
  $('#app-load').load(routes[page], function(_response, status) {
    if (status === 'success' && page === 'bookdetail') initializeBookDetail(Number(sessionStorage.getItem('selected-book-id')));
  });
  document.body.classList.remove('nav-open');
  updateTopbar(page);
}

window.toggleAccountMenu = function(event) {
  event?.stopPropagation();
  const toggle = document.getElementById('topbar-account-toggle');
  const menu = document.getElementById('topbar-account-menu');
  if (!toggle || !menu || toggle.disabled) return;
  const open = menu.hidden;
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
};

window.closeAccountMenu = function() {
  const toggle = document.getElementById('topbar-account-toggle');
  const menu = document.getElementById('topbar-account-menu');
  if (menu) menu.hidden = true;
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
};

document.addEventListener('click', event => {
  if (!event.target.closest('#topbar-account')) closeAccountMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeAccountMenu();
});

window.openBookDetail = function(bookId) {
  sessionStorage.setItem('selected-book-id', String(bookId));
  navigate('bookdetail');
  window.location.hash = 'book-' + Number(bookId);
};

window.submitDetailBorrow = async function(bookId, libraryId, button) {
  if (!getCookie('user_id')) { toast('Sign in to access your account.', 'warning'); return; }
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  try {
    const result = await borrowBook(bookId, libraryId || undefined);
    if (result && result.success) toast('Borrow request sent!', 'success');
    else toast(result.message || 'Could not borrow book', 'error');
  } catch (_) { toast('Could not borrow book', 'error'); }
  button.innerHTML = original;
  button.disabled = false;
};

function escapeBookText(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

async function initializeBookDetail(bookId) {
  const root = document.getElementById('book-detail-content');
  if (!root || !bookId) { if (root) root.innerHTML = '<div class="empty-state"><h3>Book not found</h3></div>'; return; }
  try {
    const [books, libraries, reviews] = await Promise.all([listBooks(), getLibrariesForBook(bookId), getBookReviews(bookId)]);
    const book = Array.isArray(books) ? books.find(item => Number(item.id) === Number(bookId)) : null;
    if (!book) { root.innerHTML = '<div class="empty-state"><h3>Book not found</h3><button class="btn btn-primary" onclick="navigate(\'books\')">Back to books</button></div>'; return; }
    const copies = Array.isArray(libraries) ? libraries : [];
    const reviewRows = Array.isArray(reviews) ? reviews : (reviews && Array.isArray(reviews.reviews) ? reviews.reviews : []);
    const loggedIn = !!getCookie('user_id');
    const availableCount = copies.filter(copy => copy.available).length;
    const availableCountLabel = window.getLanguage && window.getLanguage() === 'el'
      ? `${availableCount} διαθέσιμα αντίτυπα`
      : `${availableCount} available copies`;
    const image = book.photo ? `<img src="${escapeBookText(book.photo)}" alt="${escapeBookText(book.title)}" data-no-translate onerror="this.remove()">` : '<div class="detail-cover-fallback"><i class="fas fa-book-open"></i></div>';
    root.innerHTML = `
      <section class="book-detail-hero">
        <div class="detail-cover">${image}<span class="detail-cover-shade"></span></div>
        <div class="detail-summary">
          <div class="detail-eyebrow"><i class="fas fa-book-open"></i> Book details</div>
          <h2 data-no-translate>${escapeBookText(book.title || 'Untitled')}</h2>
          <p class="detail-authors"><i class="fas fa-pen-nib"></i> <span data-no-translate>${escapeBookText(book.authors || 'Unknown Author')}</span></p>
          ${book.genre ? `<span class="detail-genre">${escapeBookText(book.genre)}</span>` : ''}
          <p class="detail-description">${escapeBookText(book.description || 'No description available.')}</p>
          <div class="detail-actions">
            ${loggedIn ? `<button class="btn btn-primary" onclick="submitDetailBorrow(${Number(book.id)},null,this)"><i class="fas fa-hand-holding-open"></i> Borrow this book</button>` : '<span class="detail-login-note"><i class="fas fa-lock"></i> Login to borrow</span>'}
            ${book.url ? `<a class="btn btn-outline" href="${escapeBookText(book.url)}" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> Open book source</a>` : ''}
          </div>
        </div>
      </section>
      <div class="detail-columns">
        <section class="detail-panel">
          <div class="detail-section-heading"><span class="detail-section-icon"><i class="fas fa-circle-info"></i></span><div><h3>About this book</h3><p>Publication and edition information</p></div></div>
          <dl class="book-facts">
            <div><dt>Publication year</dt><dd>${escapeBookText(book.publicationyear || '—')}</dd></div>
            <div><dt>Pages</dt><dd>${escapeBookText(book.pages || '—')}</dd></div>
            <div><dt>ISBN</dt><dd>${escapeBookText(book.isbn || '—')}</dd></div>
            <div><dt>Genre</dt><dd>${escapeBookText(book.genre || '—')}</dd></div>
            <div><dt>Availability</dt><dd><span class="detail-availability ${availableCount ? 'is-available' : ''}"><i class="fas fa-circle"></i> ${availableCount ? availableCountLabel : 'Unavailable'}</span></dd></div>
          </dl>
        </section>
        <section class="detail-panel" id="detail-copies">
          <div class="detail-section-heading"><span class="detail-section-icon"><i class="fas fa-map-location-dot"></i></span><div><h3>Find a copy</h3><p>Availability at partner libraries</p></div></div>
          ${copies.length ? `<div class="detail-library-list">${copies.map(copy => { const lib=copy.library||{}; return `<article class="detail-library-row"><span class="library-pin"><i class="fas fa-location-dot"></i></span><div class="detail-library-info"><strong>${escapeBookText(lib.name || 'Library')}</strong><span>${escapeBookText(lib.address || 'Address not provided')}</span></div><span class="detail-availability ${copy.available?'is-available':''}"><i class="fas fa-circle"></i>${copy.available?'Available':'Unavailable'}</span>${loggedIn&&copy.available?`<button class="btn btn-primary btn-sm" onclick="submitDetailBorrow(${Number(book.id)},${Number(lib.id)},this)">Borrow</button>`:''}</article>`; }).join('')}</div>` : '<p class="detail-empty">Not in any library yet</p>'}
        </section>
        <section class="detail-panel detail-reviews-panel">
          <div class="detail-section-heading"><span class="detail-section-icon"><i class="fas fa-star"></i></span><div><h3>Reviews</h3><p>Reader feedback</p></div></div>
          ${reviewRows.length ? `<div class="detail-review-list">${reviewRows.slice(0,3).map(review=>`<article><div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(Math.max(0,Math.min(5,Number(review.reviewscore)||0)))}</div><p>${escapeBookText(review.content || review.review || '')}</p><small>${escapeBookText(review.username || review.user?.username || 'Reader')}</small></article>`).join('')}</div>` : '<p class="detail-empty">No reviews yet.</p>'}
        </section>
      </div>`;
  } catch (error) {
    root.innerHTML = '<div class="empty-state"><h3>Could not load book details</h3><button class="btn btn-primary" onclick="initializeBookDetail('+Number(bookId)+')">Retry</button></div>';
  }
}

function registerPageLoad() {
  $('#load').load('pages/authentication/register.html');
}

// ─── Modals & toasts ─────────────────────────────────────────────────────────
function confirmDialog({ title, message, type = 'warning', okText = 'Confirm', cancelText = 'Cancel', onOk }) {
  const colors = { warning: '#f59e0b', danger: '#ef4444', info: '#3b82f6' };
  const icons  = { warning: 'fa-exclamation-triangle', danger: 'fa-trash-alt', info: 'fa-question-circle' };
  const color  = colors[type] || colors.warning;
  $('#confirm-icon').css({ background: color + '18', color }).html('<i class="fas ' + (icons[type] || icons.warning) + '"></i>');
  $('#confirm-title').text(title || 'Are you sure?');
  $('#confirm-msg').text(message || '');
  $('#confirm-ok').text(okText).css({ background: color });
  $('#confirm-cancel').text(cancelText);
  $('#confirm-overlay').css('display', 'flex');
  $('#confirm-ok').off('click').on('click', function() {
    $('#confirm-overlay').hide();
    if (onOk) onOk();
  });
  $('#confirm-cancel').off('click').on('click', function() {
    $('#confirm-overlay').hide();
  });
}

function openModal(title, html) {
  $('#modal-title').text(title);
  $('#modal-body').html(html);
  $('#modal-overlay').css('display', 'flex');
}
function closeModal() {
  $('#modal-overlay').hide();
  $('#modal-box').removeClass('modal-libraries');
  $('#modal-body').html('');
}
$('#modal-overlay').on('click', function(event) {
  if (event.target === this) closeModal();
});

function toast(msg, type) {
  type = type || 'success';
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-circle' };
  const el = $('<div class="toast t-' + type + '"><i class="fas ' + icons[type] + ' t-icon"></i><span>' + msg + '</span></div>');
  $('#toast-box').append(el);
  setTimeout(() => el.fadeOut(300, function(){ $(this).remove(); }), 3500);
}

function loadPendingBadge() {
  getAllBorrowings().then(data => {
    if (!data || data.error) return;
    const count = data.filter(b => b.status === 'requested').length;
    const badge = document.getElementById('badge-pending');
    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : count;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }).catch(() => {});
}

function logout() {
  fetch('/logout').finally(() => {
    sessionStorage.removeItem('auth_user_id');
    sessionStorage.removeItem('auth_user_role');
    showAuth();
    $('#load').load('pages/authentication/login.html');
  });
}

function showLogin() {
  closeAccountMenu();
  closeModal();
  sessionStorage.removeItem('auth_user_id');
  sessionStorage.removeItem('auth_user_role');
  showAuth();
  $('#load').load('pages/authentication/login.html');
}
window.showLogin = showLogin;

function toggleMobileNav() { document.body.classList.toggle('nav-open'); }
$(document).on('click', function(event) {
  if (document.body.classList.contains('nav-open') && !$(event.target).closest('.sidebar, .mobile-nav-toggle').length) {
    document.body.classList.remove('nav-open');
  }
});

// ─── Boot ────────────────────────────────────────────────────────────────────
$(document).ready(function() {
  fetch('/auth/me').then(response => response.json()).then(session => {
    if (session.authenticated || session.user_role === 'guest') {
      sessionStorage.setItem('auth_user_role', session.user_role);
      if (session.user_id) sessionStorage.setItem('auth_user_id', String(session.user_id));
      else sessionStorage.removeItem('auth_user_id');
      showApp();
      const hash = window.location.hash.replace('#', '');
      const detailMatch = hash.match(/^book-(\d+)$/);
      if (detailMatch) {
        sessionStorage.setItem('selected-book-id', detailMatch[1]);
        navigate('bookdetail');
        window.location.hash = hash;
      } else navigate(routes[hash] ? hash : 'books');
    } else {
      sessionStorage.removeItem('auth_user_id');
      sessionStorage.removeItem('auth_user_role');
      showAuth();
      $('#load').load('pages/authentication/login.html');
    }
  }).catch(() => {
    showAuth();
    $('#load').load('pages/authentication/login.html');
  });
});
