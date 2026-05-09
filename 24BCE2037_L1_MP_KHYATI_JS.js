/* ╔══════════════════════════════════════════════════════════╗
   ║  NoteCamp – app.js                                       ║
   ║  Student  : KHYATI CHAKRABORTY                           ║
   ║  Reg. No. : 24BCE2037                                    ║
   ║  Course   : BCSE203E – Web Programming                   ║
   ║  Handles  : auth, routing, notes, books, search, ratings ║
   ╚══════════════════════════════════════════════════════════╝ */

'use strict';

// ─────────────────────────────────────────────────────────────────
// STORAGE KEYS  (prefixed with student identifiers)
// ─────────────────────────────────────────────────────────────────
const KHYATI_USERS_KEY   = 'bce2037_users';
const KHYATI_NOTES_KEY   = 'bce2037_notes';
const KHYATI_BOOKS_KEY   = 'bce2037_books';
const KHYATI_SESSION_KEY = 'bce2037_currentUser';
const KHYATI_THEME_KEY   = 'bce2037_theme';

// ─────────────────────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────────────────────
let khyati_currentUser = JSON.parse(localStorage.getItem(KHYATI_SESSION_KEY)) || null;
let bce2037_selectedFile = null;
let khyati_toastTimer;

// ─────────────────────────────────────────────────────────────────
// STORAGE HELPERS
// ─────────────────────────────────────────────────────────────────
function KHYATI_getNotes() {
  return JSON.parse(localStorage.getItem(KHYATI_NOTES_KEY)) || [];
}
function KHYATI_saveNotes(bce2037_notesList) {
  localStorage.setItem(KHYATI_NOTES_KEY, JSON.stringify(bce2037_notesList));
}
function KHYATI_getBooks() {
  return JSON.parse(localStorage.getItem(KHYATI_BOOKS_KEY)) || [];
}
function KHYATI_saveBooks(khyati_booksList) {
  localStorage.setItem(KHYATI_BOOKS_KEY, JSON.stringify(khyati_booksList));
}
function KHYATI_getUsers() {
  return JSON.parse(localStorage.getItem(KHYATI_USERS_KEY)) || [];
}
function KHYATI_saveUsers(bce2037_usersList) {
  localStorage.setItem(KHYATI_USERS_KEY, JSON.stringify(bce2037_usersList));
}

// ─────────────────────────────────────────────────────────────────
// SEED DEMO DATA  (runs once on first load — 24BCE2037)
// ─────────────────────────────────────────────────────────────────
function KHYATICHAKRABORTY_initData() {
  // Demo notes seeded by KHYATI CHAKRABORTY (24BCE2037)
  if (!localStorage.getItem(KHYATI_NOTES_KEY)) {
    const bce2037_demoNotes = [
      {
        id: 1, subject: 'Data Structures', code: 'CS2001',
        title: 'Complete DS Notes',
        desc: 'Covers arrays, linked lists, trees, graphs and sorting algorithms. Well-structured with diagrams.',
        uploader: 'KHYATI C.', rating: 4.8,
        reviews: [{ user: 'Priya', text: 'Extremely helpful for exams!', stars: 5 }],
        fileName: 'ds_notes.pdf', date: '2025-03-10'
      },
      {
        id: 2, subject: 'DBMS', code: 'CS3002',
        title: 'DBMS Exam Summary',
        desc: 'Concise 8-page summary of SQL, normalization (1NF–BCNF), ER diagrams and transactions.',
        uploader: 'Sneha M.', rating: 4.6,
        reviews: [{ user: 'Karan', text: 'Great quick-revision material.', stars: 4 }],
        fileName: 'dbms_summary.pdf', date: '2025-03-15'
      },
      {
        id: 3, subject: 'OS', code: 'CS3001',
        title: 'Operating Systems – Unit 4',
        desc: 'Covers memory management, paging, segmentation and virtual memory thoroughly.',
        uploader: 'Rahul T.', rating: 4.3,
        reviews: [],
        fileName: 'os_unit4.pdf', date: '2025-03-20'
      },
      {
        id: 4, subject: 'Networks', code: 'CS4001',
        title: 'Computer Networks Notes',
        desc: 'OSI model, TCP/IP, routing protocols, subnetting and application layer concepts.',
        uploader: 'Divya R.', rating: 4.9,
        reviews: [{ user: 'Meera', text: "Best notes I've found for networks!", stars: 5 }],
        fileName: 'cn_notes.pdf', date: '2025-03-22'
      },
      {
        id: 5, subject: 'Maths', code: 'MA2001',
        title: 'Engineering Maths – Transforms',
        desc: 'Laplace, Fourier and Z-transforms with solved examples and past paper questions.',
        uploader: 'Aditya P.', rating: 4.5,
        reviews: [],
        fileName: 'maths_transforms.pdf', date: '2025-04-01'
      },
      {
        id: 6, subject: 'Physics', code: 'PH1001',
        title: 'Quantum Physics Summary',
        desc: "Wave-particle duality, Schrödinger's equation, and uncertainty principle explained simply.",
        uploader: 'Lakshmi N.', rating: 4.7,
        reviews: [],
        fileName: 'quantum.pdf', date: '2025-04-03'
      }
    ];
    KHYATI_saveNotes(bce2037_demoNotes);
    console.log('[24BCE2037 – KHYATI] Demo notes seeded:', bce2037_demoNotes.length, 'entries');
  }

  // Demo books seeded by 24BCE2037
  if (!localStorage.getItem(KHYATI_BOOKS_KEY)) {
    const khyati_demoBooks = [
      { id: 1, title: 'Introduction to Algorithms',  author: 'Cormen et al.',         type: 'Rent', price: 20, owner: 'KHYATI C.',  contact: '24bce2037@campus.edu', date: '2025-03-12' },
      { id: 2, title: 'Database System Concepts',    author: 'Silberschatz',           type: 'Lend', price: 0,  owner: 'Sneha M.',   contact: '9876543210',           date: '2025-03-18' },
      { id: 3, title: 'Operating System Concepts',   author: 'Silberschatz & Galvin',  type: 'Rent', price: 15, owner: 'Rahul T.',   contact: 'rahul@campus.edu',     date: '2025-03-25' },
      { id: 4, title: 'Computer Networks',           author: 'Andrew Tanenbaum',       type: 'Rent', price: 18, owner: 'Divya R.',   contact: '9123456789',           date: '2025-04-02' }
    ];
    KHYATI_saveBooks(khyati_demoBooks);
    console.log('[24BCE2037 – KHYATI] Demo books seeded:', khyati_demoBooks.length, 'entries');
  }

  // Default user account — KHYATICHAKRABORTY
  if (!localStorage.getItem(KHYATI_USERS_KEY)) {
    const bce2037_defaultUsers = [
      { name: 'KHYATI CHAKRABORTY', email: '24bce2037@campus.edu', password: 'khyati2037' },
      { name: 'Demo User',           email: 'demo@campus.edu',      password: 'demo123'    }
    ];
    KHYATI_saveUsers(bce2037_defaultUsers);
    console.log('[24BCE2037] Default users created:', bce2037_defaultUsers.map(u => u.name));
  }
}

// ─────────────────────────────────────────────────────────────────
// PAGE ROUTING  (KHYATI_showPage)
// ─────────────────────────────────────────────────────────────────
function KHYATI_showPage(bce2037_pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(khyati_pg => khyati_pg.classList.remove('active'));
  // Deactivate all nav links
  document.querySelectorAll('.nav-link').forEach(bce2037_lnk => bce2037_lnk.classList.remove('active'));

  const khyati_targetPage = document.getElementById('khyati-page-' + bce2037_pageName);
  if (khyati_targetPage) khyati_targetPage.classList.add('active');

  const bce2037_activeLink = document.querySelector(`.nav-link[data-khyati-page="${bce2037_pageName}"]`);
  if (bce2037_activeLink) bce2037_activeLink.classList.add('active');

  // Render the right content
  if (bce2037_pageName === 'library')   KHYATI_renderNotes();
  if (bce2037_pageName === 'books')     KHYATI_renderBooks();
  if (bce2037_pageName === 'upload')    KHYATICHAKRABORTY_requireAuth(() => {});
  if (bce2037_pageName === 'dashboard') { KHYATICHAKRABORTY_requireAuth(() => {}); KHYATI_renderDashboard(); }

  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Navigated to page: ${bce2037_pageName}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  KHYATI_closeMenu();
}

// ─────────────────────────────────────────────────────────────────
// AUTH  — KHYATICHAKRABORTY
// ─────────────────────────────────────────────────────────────────

// Guard: require login before protected actions
function KHYATICHAKRABORTY_requireAuth(khyati_callback) {
  if (!khyati_currentUser) {
    KHYATI_showToast('Please log in to continue — 24BCE2037');
    KHYATI_openModal('bce2037-loginModal');
    return false;
  }
  khyati_callback && khyati_callback();
  return true;
}

// Login handler
function KHYATICHAKRABORTY_handleLogin() {
  const bce2037_emailInput = document.getElementById('khyati-loginEmail').value.trim();
  const khyati_passInput   = document.getElementById('bce2037-loginPassword').value;
  const bce2037_errEl      = document.getElementById('khyati-loginError');
  bce2037_errEl.classList.add('hidden');

  const khyati_allUsers  = KHYATI_getUsers();
  const bce2037_matched  = khyati_allUsers.find(
    u => (u.email === bce2037_emailInput || u.name === bce2037_emailInput) && u.password === khyati_passInput
  );

  if (!bce2037_matched) {
    bce2037_errEl.classList.remove('hidden');
    console.warn('[24BCE2037] Login failed for input:', bce2037_emailInput);
    return;
  }

  khyati_currentUser = bce2037_matched;
  localStorage.setItem(KHYATI_SESSION_KEY, JSON.stringify(bce2037_matched));
  KHYATI_closeModal('bce2037-loginModal');
  KHYATI_updateNavUI();
  KHYATI_showToast(`Welcome back, ${bce2037_matched.name}! 👋`);
  console.log('[KHYATICHAKRABORTY – 24BCE2037] Logged in:', bce2037_matched.name);
}

// Register handler
function KHYATICHAKRABORTY_handleRegister() {
  const khyati_fullName   = document.getElementById('khyati-regName').value.trim();
  const bce2037_email     = document.getElementById('bce2037-regEmail').value.trim();
  const khyati_password   = document.getElementById('khyati-regPassword').value;
  const bce2037_errEl     = document.getElementById('bce2037-registerError');
  bce2037_errEl.classList.add('hidden');

  if (!khyati_fullName || !bce2037_email || khyati_password.length < 6) {
    bce2037_errEl.textContent = 'Please fill all fields. Password must be 6+ characters.';
    bce2037_errEl.classList.remove('hidden');
    return;
  }

  const khyati_allUsers = KHYATI_getUsers();
  if (khyati_allUsers.find(u => u.email === bce2037_email)) {
    bce2037_errEl.textContent = 'An account with this email already exists.';
    bce2037_errEl.classList.remove('hidden');
    return;
  }

  const bce2037_newUser = { name: khyati_fullName, email: bce2037_email, password: khyati_password };
  khyati_allUsers.push(bce2037_newUser);
  KHYATI_saveUsers(khyati_allUsers);

  khyati_currentUser = bce2037_newUser;
  localStorage.setItem(KHYATI_SESSION_KEY, JSON.stringify(bce2037_newUser));
  KHYATI_closeModal('bce2037-registerModal');
  KHYATI_updateNavUI();
  KHYATI_showToast(`Welcome to NoteCamp, ${khyati_fullName}! 🎉`);
  console.log('[KHYATICHAKRABORTY – 24BCE2037] New user registered:', khyati_fullName);
}

// Logout
function KHYATICHAKRABORTY_logout() {
  const bce2037_prevName = khyati_currentUser?.name || 'User';
  khyati_currentUser = null;
  localStorage.removeItem(KHYATI_SESSION_KEY);
  KHYATI_updateNavUI();
  KHYATI_showPage('home');
  KHYATI_showToast(`${bce2037_prevName} has been logged out.`);
  console.log('[24BCE2037 – KHYATI] Logged out:', bce2037_prevName);
}

// Update navbar UI after auth state change
function KHYATI_updateNavUI() {
  const khyati_loginBtn    = document.getElementById('khyati-loginBtn');
  const bce2037_regBtn     = document.getElementById('khyati-registerBtn');
  const khyati_pill        = document.getElementById('khyati-userPill');
  const bce2037_avatar     = document.getElementById('bce2037-userAvatar');
  const khyati_nameSpan    = document.getElementById('khyati-userName');

  if (khyati_currentUser) {
    khyati_loginBtn.classList.add('hidden');
    bce2037_regBtn.classList.add('hidden');
    khyati_pill.classList.remove('hidden');
    bce2037_avatar.textContent  = khyati_currentUser.name[0].toUpperCase();
    khyati_nameSpan.textContent = khyati_currentUser.name.split(' ')[0];
    console.log('[24BCE2037] Nav updated — logged in as:', khyati_currentUser.name);
  } else {
    khyati_loginBtn.classList.remove('hidden');
    bce2037_regBtn.classList.remove('hidden');
    khyati_pill.classList.add('hidden');
    console.log('[KHYATICHAKRABORTY] Nav updated — logged out');
  }
}

// ─────────────────────────────────────────────────────────────────
// NOTES / LIBRARY  (KHYATI_renderNotes)
// ─────────────────────────────────────────────────────────────────
function KHYATI_renderNotes() {
  const bce2037_allNotes  = KHYATI_getNotes();
  const khyati_query      = (document.getElementById('khyati-librarySearch')?.value || '').toLowerCase();
  const bce2037_subFilter = document.getElementById('bce2037-subjectFilter')?.value || '';

  const khyati_filtered = bce2037_allNotes.filter(bce2037_note => {
    const khyati_matchQ =
      !khyati_query ||
      bce2037_note.subject.toLowerCase().includes(khyati_query)  ||
      bce2037_note.code.toLowerCase().includes(khyati_query)     ||
      bce2037_note.title.toLowerCase().includes(khyati_query)    ||
      bce2037_note.desc.toLowerCase().includes(khyati_query)     ||
      bce2037_note.uploader.toLowerCase().includes(khyati_query);
    const bce2037_matchS = !bce2037_subFilter || bce2037_note.subject === bce2037_subFilter;
    return khyati_matchQ && bce2037_matchS;
  });

  const bce2037_grid = document.getElementById('khyati-notesGrid');
  if (!bce2037_grid) return;

  if (khyati_filtered.length === 0) {
    bce2037_grid.innerHTML = `<div class="no-results"><span>🔍</span>No resources found. Try a different search — <em>24BCE2037</em></div>`;
    return;
  }

  bce2037_grid.innerHTML = khyati_filtered.map(khyati_n => `
    <div class="note-card" onclick="KHYATI_openNoteDetail(${khyati_n.id})">
      <div class="card-subject">${khyati_n.subject} • ${khyati_n.code}</div>
      <div class="card-title">${khyati_n.title}</div>
      <div class="card-desc">${khyati_n.desc}</div>
      <div class="card-meta">
        <span>By <strong>${khyati_n.uploader}</strong></span>
        <span style="margin-left:auto">
          <span class="card-stars">${'★'.repeat(Math.round(khyati_n.rating))}</span>
          ${khyati_n.rating.toFixed(1)}
        </span>
      </div>
    </div>
  `).join('');

  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Rendered ${khyati_filtered.length} note(s)`);
}

function KHYATI_filterNotes() {
  KHYATI_renderNotes();
}

// Open note detail modal — KHYATI_openNoteDetail
function KHYATI_openNoteDetail(bce2037_noteId) {
  const khyati_allNotes = KHYATI_getNotes();
  const bce2037_note    = khyati_allNotes.find(n => n.id === bce2037_noteId);
  if (!bce2037_note) return;

  const khyati_starsHTML = [1,2,3,4,5].map(bce2037_s =>
    `<button class="star-btn ${bce2037_s <= Math.round(bce2037_note.rating) ? 'active' : ''}"
             onclick="KHYATI_rateNote(${bce2037_noteId}, ${bce2037_s})">★</button>`
  ).join('');

  const bce2037_reviewsHTML = bce2037_note.reviews.length
    ? bce2037_note.reviews.map(khyati_r =>
        `<div class="review-item">
           <strong>${khyati_r.user}</strong> ${'★'.repeat(khyati_r.stars)}
           <p>${khyati_r.text}</p>
         </div>`
      ).join('')
    : `<p style="color:var(--muted);font-size:0.88rem;">No reviews yet. Be the first! — <em>KHYATICHAKRABORTY</em></p>`;

  const khyati_reviewForm = khyati_currentUser
    ? `<div class="form-group" style="margin-top:1rem;">
         <label>Leave a Review</label>
         <textarea id="bce2037-reviewText" rows="2" placeholder="Your feedback…"
           style="background:var(--navy3);border:1.5px solid var(--border);border-radius:10px;
                  padding:10px 14px;color:var(--chalk);font-family:var(--ff-body);
                  font-size:0.9rem;resize:vertical;width:100%;"></textarea>
         <button class="btn-primary"
                 style="margin-top:8px;padding:8px 18px;font-size:0.88rem;"
                 onclick="KHYATICHAKRABORTY_submitReview(${bce2037_noteId})">Submit Review</button>
       </div>`
    : `<p style="color:var(--muted);font-size:0.85rem;margin-top:0.5rem;">
         <a href="#" onclick="KHYATI_switchModal('bce2037-noteModal','bce2037-loginModal')">Log in</a>
         to leave a review — <em>24BCE2037</em>
       </p>`;

  document.getElementById('khyati-noteModalContent').innerHTML = `
    <div class="note-detail-header">
      <div class="card-subject">${bce2037_note.subject} • ${bce2037_note.code}</div>
      <div class="note-detail-title">${bce2037_note.title}</div>
      <div class="note-detail-meta">
        Uploaded by <strong style="color:var(--amber)">${bce2037_note.uploader}</strong>
        on ${bce2037_note.date}
      </div>
    </div>
    <div class="note-detail-desc">${bce2037_note.desc}</div>
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">
      <div>
        <div style="font-size:0.8rem;color:var(--muted);margin-bottom:4px;
                    text-transform:uppercase;letter-spacing:.06em;">Your Rating — KHYATI</div>
        <div class="rating-row">${khyati_starsHTML}</div>
      </div>
      <button class="btn-primary" onclick="KHYATI_downloadNote(${bce2037_noteId})"
              style="padding:10px 20px;">⬇ Download</button>
    </div>
    <div style="font-size:0.85rem;text-transform:uppercase;letter-spacing:.06em;
                color:var(--muted);margin-bottom:0.5rem;">Reviews</div>
    <div class="review-list">${bce2037_reviewsHTML}</div>
    ${khyati_reviewForm}
  `;

  KHYATI_openModal('bce2037-noteModal');
  console.log(`[24BCE2037 – KHYATI] Opened note detail: ${bce2037_note.title}`);
}

// Rate a note — KHYATI_rateNote
function KHYATI_rateNote(bce2037_id, khyati_stars) {
  if (!KHYATICHAKRABORTY_requireAuth()) return;
  const khyati_notes = KHYATI_getNotes();
  const bce2037_idx  = khyati_notes.findIndex(n => n.id === bce2037_id);
  if (bce2037_idx === -1) return;

  const khyati_prev = khyati_notes[bce2037_idx].rating;
  khyati_notes[bce2037_idx].rating = Math.round(((khyati_prev + khyati_stars) / 2) * 10) / 10;
  KHYATI_saveNotes(khyati_notes);
  KHYATI_openNoteDetail(bce2037_id);
  KHYATI_showToast(`You rated this ${khyati_stars} star${khyati_stars > 1 ? 's' : ''}! — KHYATI`);
  console.log(`[KHYATICHAKRABORTY] Rated note ${bce2037_id}: ${khyati_stars} stars`);
}

// Submit review — KHYATICHAKRABORTY_submitReview
function KHYATICHAKRABORTY_submitReview(bce2037_id) {
  if (!KHYATICHAKRABORTY_requireAuth()) return;
  const khyati_reviewText = document.getElementById('bce2037-reviewText')?.value.trim();
  if (!khyati_reviewText) {
    KHYATI_showToast('Please write something before submitting.');
    return;
  }

  const bce2037_notes = KHYATI_getNotes();
  const khyati_idx    = bce2037_notes.findIndex(n => n.id === bce2037_id);
  if (khyati_idx === -1) return;

  bce2037_notes[khyati_idx].reviews.push({
    user:  khyati_currentUser.name,
    text:  khyati_reviewText,
    stars: Math.round(bce2037_notes[khyati_idx].rating)
  });
  KHYATI_saveNotes(bce2037_notes);
  KHYATI_openNoteDetail(bce2037_id);
  KHYATI_showToast('Review submitted! 🎉 — 24BCE2037');
  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Review added to note ${bce2037_id}`);
}

// Download note (simulated) — KHYATI_downloadNote
function KHYATI_downloadNote(bce2037_id) {
  if (!KHYATICHAKRABORTY_requireAuth()) return;
  const khyati_note = KHYATI_getNotes().find(n => n.id === bce2037_id);
  KHYATI_showToast(`Downloading "${khyati_note.fileName}"… — KHYATI CHAKRABORTY`);
  console.log(`[24BCE2037] Download triggered: ${khyati_note.fileName}`);
}

// ─────────────────────────────────────────────────────────────────
// BOOKS  (KHYATI_renderBooks)
// ─────────────────────────────────────────────────────────────────
function KHYATI_renderBooks() {
  const bce2037_allBooks  = KHYATI_getBooks();
  const khyati_query      = (document.getElementById('khyati-bookSearch')?.value || '').toLowerCase();
  const bce2037_typeFilter = document.getElementById('bce2037-bookTypeFilter')?.value || '';

  const khyati_filtered = bce2037_allBooks.filter(bce2037_b => {
    const khyati_matchQ =
      !khyati_query ||
      bce2037_b.title.toLowerCase().includes(khyati_query)  ||
      bce2037_b.author.toLowerCase().includes(khyati_query) ||
      bce2037_b.owner.toLowerCase().includes(khyati_query);
    const bce2037_matchT = !bce2037_typeFilter || bce2037_b.type === bce2037_typeFilter;
    return khyati_matchQ && bce2037_matchT;
  });

  const khyati_grid = document.getElementById('khyati-booksGrid');
  if (!khyati_grid) return;

  if (khyati_filtered.length === 0) {
    khyati_grid.innerHTML = `<div class="no-results"><span>📦</span>No books found — <em>24BCE2037</em></div>`;
    return;
  }

  khyati_grid.innerHTML = khyati_filtered.map(bce2037_b => `
    <div class="book-card">
      <span class="card-badge ${bce2037_b.type === 'Rent' ? 'badge-rent' : 'badge-lend'}">${bce2037_b.type}</span>
      <div class="card-title">${bce2037_b.title}</div>
      <div class="card-desc">by <em>${bce2037_b.author}</em></div>
      <div class="card-price">${bce2037_b.price > 0 ? '₹' + bce2037_b.price + '/week' : 'Free Lending'}</div>
      <div class="card-meta">
        <span>Listed by <strong>${bce2037_b.owner}</strong></span>
        <button class="btn-outline btn-sm" style="margin-top:0;"
                onclick="KHYATI_contactOwner('${bce2037_b.contact}','${bce2037_b.title}')">Contact</button>
      </div>
    </div>
  `).join('');

  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Rendered ${khyati_filtered.length} book(s)`);
}

function KHYATI_filterBooks() {
  KHYATI_renderBooks();
}

// Contact owner — KHYATI_contactOwner
function KHYATI_contactOwner(bce2037_contact, khyati_bookTitle) {
  if (!KHYATICHAKRABORTY_requireAuth()) return;
  KHYATI_showToast(`Contact: ${bce2037_contact} for "${khyati_bookTitle}"`);
  console.log(`[24BCE2037 – KHYATI] Contact requested: ${bce2037_contact} for book "${khyati_bookTitle}"`);
}

// Add book — KHYATICHAKRABORTY_handleAddBook
function KHYATICHAKRABORTY_handleAddBook() {
  if (!KHYATICHAKRABORTY_requireAuth()) return;

  const khyati_title    = document.getElementById('khyati-bookTitle').value.trim();
  const bce2037_author  = document.getElementById('bce2037-bookAuthor').value.trim();
  const khyati_type     = document.getElementById('khyati-bookType').value;
  const bce2037_price   = parseInt(document.getElementById('bce2037-bookPrice').value) || 0;
  const khyati_contact  = document.getElementById('khyati-bookContact').value.trim();
  const bce2037_errEl   = document.getElementById('bce2037-bookError');
  bce2037_errEl.classList.add('hidden');

  if (!khyati_title || !bce2037_author || !khyati_contact) {
    bce2037_errEl.textContent = 'Please fill in all required fields.';
    bce2037_errEl.classList.remove('hidden');
    return;
  }

  const khyati_books = KHYATI_getBooks();
  const bce2037_newBook = {
    id:      Date.now(),
    title:   khyati_title,
    author:  bce2037_author,
    type:    khyati_type,
    price:   bce2037_price,
    owner:   khyati_currentUser.name,
    contact: khyati_contact,
    date:    new Date().toISOString().split('T')[0]
  };
  khyati_books.push(bce2037_newBook);
  KHYATI_saveBooks(khyati_books);
  KHYATI_closeModal('bce2037-addBookModal');
  KHYATI_renderBooks();
  KHYATI_showToast(`"${khyati_title}" listed by ${khyati_currentUser.name} — 24BCE2037 📚`);

  // Clear the form
  document.getElementById('khyati-bookTitle').value   = '';
  document.getElementById('bce2037-bookAuthor').value = '';
  document.getElementById('bce2037-bookPrice').value  = '';
  document.getElementById('khyati-bookContact').value = '';
  console.log('[24BCE2037 – KHYATI] Book listed:', bce2037_newBook.title);
}

// ─────────────────────────────────────────────────────────────────
// UPLOAD  (KHYATI_handleUpload)
// ─────────────────────────────────────────────────────────────────

// Handle file selection — KHYATI_handleFileSelect
function KHYATI_handleFileSelect(bce2037_evt) {
  const khyati_file = bce2037_evt.target.files[0];
  if (!khyati_file) return;
  bce2037_selectedFile = khyati_file;
  const khyati_selEl = document.getElementById('bce2037-fileSelected');
  khyati_selEl.textContent = `✓ ${khyati_file.name} (${(khyati_file.size / 1024).toFixed(1)} KB) — KHYATI`;
  khyati_selEl.classList.remove('hidden');
  console.log(`[24BCE2037 – KHYATI] File selected: ${khyati_file.name}`);
}

// Handle upload form submit — KHYATI_handleUpload
function KHYATI_handleUpload(bce2037_evt) {
  bce2037_evt.preventDefault();
  if (!KHYATICHAKRABORTY_requireAuth()) return;

  const khyati_subject = document.getElementById('khyati-upSubject').value.trim();
  const bce2037_code   = document.getElementById('khyati-upCode').value.trim();
  const khyati_desc    = document.getElementById('khyati-upDesc').value.trim();

  if (!khyati_subject || !bce2037_code || !khyati_desc) {
    KHYATI_showToast('Please fill in all fields — KHYATICHAKRABORTY');
    return;
  }

  const bce2037_notes  = KHYATI_getNotes();
  const khyati_newNote = {
    id:       Date.now(),
    subject:  khyati_subject,
    code:     bce2037_code,
    title:    khyati_subject + ' – ' + bce2037_code,
    desc:     khyati_desc,
    uploader: khyati_currentUser.name,
    rating:   0,
    reviews:  [],
    fileName: bce2037_selectedFile ? bce2037_selectedFile.name : 'notes.pdf',
    date:     new Date().toISOString().split('T')[0]
  };
  bce2037_notes.unshift(khyati_newNote);
  KHYATI_saveNotes(bce2037_notes);
  bce2037_selectedFile = null;

  // Reset form
  document.getElementById('khyati-upSubject').value = '';
  document.getElementById('khyati-upCode').value    = '';
  document.getElementById('khyati-upDesc').value    = '';
  document.getElementById('khyati-fileInput').value = '';
  document.getElementById('bce2037-fileSelected').classList.add('hidden');

  KHYATI_showToast(`"${khyati_newNote.title}" published by ${khyati_currentUser.name} 🚀`);
  KHYATI_showPage('library');
  console.log('[KHYATICHAKRABORTY – 24BCE2037] Note uploaded:', khyati_newNote.title);
}

// ─────────────────────────────────────────────────────────────────
// DASHBOARD  (KHYATI_renderDashboard)
// ─────────────────────────────────────────────────────────────────
function KHYATI_renderDashboard() {
  if (!khyati_currentUser) return;

  const bce2037_myNotes = KHYATI_getNotes().filter(khyati_n => khyati_n.uploader === khyati_currentUser.name);
  const khyati_myBooks  = KHYATI_getBooks().filter(bce2037_b => bce2037_b.owner === khyati_currentUser.name);

  const bce2037_notesList = document.getElementById('bce2037-myNotesList');
  bce2037_notesList.innerHTML = bce2037_myNotes.length
    ? bce2037_myNotes.map(khyati_n =>
        `<div class="mini-item">
           ${khyati_n.subject} – ${khyati_n.code}
           <span>${khyati_n.date}</span>
         </div>`
      ).join('')
    : `<p class="mini-empty">No uploads yet — <em>KHYATI 24BCE2037</em></p>`;

  const khyati_booksList = document.getElementById('bce2037-myBooksList');
  khyati_booksList.innerHTML = khyati_myBooks.length
    ? khyati_myBooks.map(bce2037_b =>
        `<div class="mini-item">
           ${bce2037_b.title}
           <span>${bce2037_b.type}</span>
         </div>`
      ).join('')
    : `<p class="mini-empty">No book listings yet — <em>KHYATICHAKRABORTY</em></p>`;

  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Dashboard loaded. Notes: ${bce2037_myNotes.length}, Books: ${khyati_myBooks.length}`);
}

// ─────────────────────────────────────────────────────────────────
// MODALS  (KHYATI_openModal / KHYATI_closeModal)
// ─────────────────────────────────────────────────────────────────
function KHYATI_openModal(bce2037_modalId) {
  const khyati_el = document.getElementById(bce2037_modalId);
  if (khyati_el) {
    khyati_el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}
function KHYATI_closeModal(khyati_modalId) {
  const bce2037_el = document.getElementById(khyati_modalId);
  if (bce2037_el) {
    bce2037_el.classList.add('hidden');
    document.body.style.overflow = '';
  }
}
function KHYATI_closeModalOnBg(bce2037_evt, khyati_id) {
  if (bce2037_evt.target.classList.contains('modal-overlay')) {
    KHYATI_closeModal(khyati_id);
  }
}
function KHYATI_switchModal(bce2037_from, khyati_to) {
  KHYATI_closeModal(bce2037_from);
  KHYATI_openModal(khyati_to);
}

// ─────────────────────────────────────────────────────────────────
// TOAST  (KHYATI_showToast)
// ─────────────────────────────────────────────────────────────────
function KHYATI_showToast(bce2037_message) {
  const khyati_toastEl = document.getElementById('bce2037-toast');
  khyati_toastEl.textContent = bce2037_message;
  khyati_toastEl.classList.remove('hidden');
  clearTimeout(khyati_toastTimer);
  khyati_toastTimer = setTimeout(() => khyati_toastEl.classList.add('hidden'), 3200);
}

// ─────────────────────────────────────────────────────────────────
// THEME TOGGLE  (KHYATI_toggleTheme)
// ─────────────────────────────────────────────────────────────────
function KHYATI_applyTheme(bce2037_theme) {
  const khyati_sheet  = document.getElementById('khyati-themeStylesheet');
  const bce2037_btn   = document.getElementById('khyati-themeToggle');

  if (bce2037_theme === 'light') {
    khyati_sheet.href       = '24BCE2037_L1_MP_KHYATI_LIGHTSTYLE_CSS.css';
    bce2037_btn.textContent = '☀️';
    bce2037_btn.title       = 'Switch to Dark Mode';
  } else {
    khyati_sheet.href       = '24BCE2037_L1_MP_KHYATI_DARKSTYLE_CSS.css';
    bce2037_btn.textContent = '🌙';
    bce2037_btn.title       = 'Switch to Light Mode';
  }
  localStorage.setItem(KHYATI_THEME_KEY, bce2037_theme);
  console.log(`[KHYATICHAKRABORTY – 24BCE2037] Theme set to: ${bce2037_theme}`);
}

function KHYATI_toggleTheme() {
  const khyati_current = localStorage.getItem(KHYATI_THEME_KEY) || 'dark';
  KHYATI_applyTheme(khyati_current === 'dark' ? 'light' : 'dark');
}

// ─────────────────────────────────────────────────────────────────
// NAVBAR — scroll shadow + hamburger  (KHYATI_toggleMenu)
// ─────────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const bce2037_nav = document.getElementById('khyati-navbar');
  bce2037_nav.classList.toggle('scrolled', window.scrollY > 10);
});

function KHYATI_toggleMenu() {
  document.getElementById('khyati-navLinks').classList.toggle('open');
}
function KHYATI_closeMenu() {
  document.getElementById('khyati-navLinks').classList.remove('open');
}

// Esc key closes any open modal
document.addEventListener('keydown', bce2037_kEvt => {
  if (bce2037_kEvt.key === 'Escape') {
    document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(khyati_m => {
      khyati_m.classList.add('hidden');
    });
    document.body.style.overflow = '';
  }
});

// ─────────────────────────────────────────────────────────────────
// INIT  —  DOMContentLoaded  (24BCE2037 / KHYATICHAKRABORTY)
// ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  console.log('╔══════════════════════════════════════════╗');
  console.log('║  NoteCamp – Initialising                 ║');
  console.log('║  Student  : KHYATI CHAKRABORTY           ║');
  console.log('║  Reg. No. : 24BCE2037                    ║');
  console.log('║  Course   : BCSE203E – Web Programming   ║');
  console.log('╚══════════════════════════════════════════╝');

  // Apply saved or default theme (dark)
  KHYATI_applyTheme(localStorage.getItem(KHYATI_THEME_KEY) || 'dark');

  // Seed data
  KHYATICHAKRABORTY_initData();

  // Restore session
  KHYATI_updateNavUI();

  // Show home page
  KHYATI_showPage('home');

  // Drag-and-drop on upload page — bce2037-fileDrop
  const khyati_dropZone = document.getElementById('bce2037-fileDrop');
  if (khyati_dropZone) {
    khyati_dropZone.addEventListener('dragover', bce2037_dEvt => {
      bce2037_dEvt.preventDefault();
      khyati_dropZone.style.borderColor = 'var(--amber)';
    });
    khyati_dropZone.addEventListener('dragleave', () => {
      khyati_dropZone.style.borderColor = '';
    });
    khyati_dropZone.addEventListener('drop', bce2037_dEvt => {
      bce2037_dEvt.preventDefault();
      khyati_dropZone.style.borderColor = '';
      const khyati_droppedFile = bce2037_dEvt.dataTransfer.files[0];
      if (khyati_droppedFile) {
        bce2037_selectedFile = khyati_droppedFile;
        const bce2037_selEl  = document.getElementById('bce2037-fileSelected');
        bce2037_selEl.textContent = `✓ ${khyati_droppedFile.name} (${(khyati_droppedFile.size / 1024).toFixed(1)} KB) — KHYATI 24BCE2037`;
        bce2037_selEl.classList.remove('hidden');
        console.log(`[KHYATICHAKRABORTY] Dropped file: ${khyati_droppedFile.name}`);
      }
    });
  }
});
