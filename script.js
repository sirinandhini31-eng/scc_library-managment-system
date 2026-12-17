(function() {
  'use strict';

  // ---------- data ----------
  const BOOKS = [
    { id: 'B101', title: 'The Midnight Library', author: 'Matt Haig', copies: 4, total: 5 },
    { id: 'B102', title: 'Klara and the Sun', author: 'Kazuo Ishiguro', copies: 2, total: 3 },
    { id: 'B103', title: 'The Song of Achilles', author: 'Madeline Miller', copies: 5, total: 5 },
    { id: 'B104', title: 'Project Hail Mary', author: 'Andy Weir', copies: 1, total: 4 },
    { id: 'B105', title: 'The Vanishing Half', author: 'Brit Bennett', copies: 3, total: 3 },
    { id: 'B106', title: 'Educated', author: 'Tara Westover', copies: 0, total: 2 },
    { id: 'B107', title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', copies: 4, total: 6 },
    { id: 'B108', title: 'Circe', author: 'Madeline Miller', copies: 2, total: 3 },
    { id: 'B109', title: 'Dune', author: 'Frank Herbert', copies: 3, total: 5 },
    { id: 'B110', title: 'The Thursday Murder Club', author: 'Richard Osman', copies: 5, total: 5 }
  ];

  let issued = [
    { bookId: 'B104', member: 'Aarav Mehta', issueDate: '2025-02-10', dueDate: '2025-02-24', returnDate: null, fine: null },
    { bookId: 'B102', member: 'Priya Nair', issueDate: '2025-02-15', dueDate: '2025-03-01', returnDate: null, fine: null },
    { bookId: 'B106', member: 'Rohan Gupta', issueDate: '2025-01-20', dueDate: '2025-02-03', returnDate: null, fine: null }
  ];

  let history = [
    { bookId: 'B101', member: 'Sneha Kapoor', returnDate: '2025-02-18', daysLate: 0, fine: 0 },
    { bookId: 'B105', member: 'Vikram Singh', returnDate: '2025-02-20', daysLate: 3, fine: 15 },
    { bookId: 'B109', member: 'Ananya Reddy', returnDate: '2025-02-22', daysLate: 1, fine: 5 }
  ];

  const FINE_PER_DAY = 5;
  const TODAY = new Date().toISOString().slice(0, 10);

  // ---------- helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function daysBetween(a, b) {
    const d1 = new Date(a + 'T00:00:00');
    const d2 = new Date(b + 'T00:00:00');
    return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function getBook(id) {
    return BOOKS.find(b => b.id === id);
  }

  function totalCopiesOnShelf() {
    return BOOKS.reduce((sum, b) => sum + b.copies, 0);
  }

  function totalIssued() {
    return issued.filter(r => !r.returnDate).length;
  }

  function overdueCount() {
    return issued.filter(r => !r.returnDate && r.dueDate < TODAY).length;
  }

  // ---------- toast ----------
  let toastTimer;
  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // ---------- render stats ----------
  function renderStats() {
    $('#sTitles').textContent = BOOKS.length;
    $('#sAvail').textContent = totalCopiesOnShelf();
    $('#sIssued').textContent = totalIssued();
    const over = overdueCount();
    $('#sOver').textContent = over;
    const badge = $('#dueBadge');
    if (over > 0) {
      badge.hidden = false;
      badge.textContent = over;
    } else {
      badge.hidden = true;
    }
  }

  // ---------- render shelf decoration ----------
  function renderShelf() {
    const shelf = $('#shelf');
    if (!shelf) return;
    shelf.innerHTML = '';
    for (let i = 0; i < 18; i++) {
      const h = 30 + Math.floor(Math.random() * 70);
      const div = document.createElement('div');
      div.className = 'book-spine';
      div.style.height = h + 'px';
      div.style.opacity = 0.4 + Math.random() * 0.5;
      shelf.appendChild(div);
    }
  }

  // ---------- card builder ----------
  function createBookCard(book, showActions = true) {
    const card = document.createElement('div');
    card.className = 'card';
    const available = book.copies > 0;
    card.innerHTML = `
      <span class="tag">${book.id}</span>
      <h4>${book.title}</h4>
      <div class="author">${book.author}</div>
      <div class="meta">
        <span class="id">${book.copies} / ${book.total} copies</span>
        <span class="status ${available ? 'available' : 'unavailable'}">${available ? 'Available' : 'All issued'}</span>
      </div>
    `;
    if (showActions) {
      const actions = document.createElement('div');
      actions.className = 'actions';
      const issueBtn = document.createElement('button');
      issueBtn.className = 'btn primary small';
      issueBtn.textContent = 'Issue';
      issueBtn.disabled = !available;
      issueBtn.addEventListener('click', () => openIssueModal(book.id));
      actions.appendChild(issueBtn);
      card.appendChild(actions);
    }
    return card;
  }

  // ---------- render featured ----------
  function renderFeatured() {
    const el = $('#featured');
    if (!el) return;
    el.innerHTML = '';
    BOOKS.slice(0, 4).forEach(b => el.appendChild(createBookCard(b)));
  }

  // ---------- render search ----------
  let currentFilter = 'all';

  function renderChips() {
    const chips = $('#chips');
    if (!chips) return;
    const filters = [
      { key: 'all', label: 'All' },
      { key: 'available', label: 'Available' },
      { key: 'issued', label: 'Issued out' }
    ];
    chips.innerHTML = '';
    filters.forEach(f => {
      const btn = document.createElement('button');
      btn.textContent = f.label;
      btn.className = currentFilter === f.key ? 'active' : '';
      btn.addEventListener('click', () => {
        currentFilter = f.key;
        renderChips();
        renderResults();
      });
      chips.appendChild(btn);
    });
  }

  function matchesQuery(book, q) {
    if (!q) return true;
    const query = q.toLowerCase().trim();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.id.toLowerCase().includes(query)
    );
  }

  function renderResults() {
    const q = $('#q') ? $('#q').value : '';
    const grid = $('#results');
    const countEl = $('#resultCount');
    if (!grid) return;

    let list = BOOKS.filter(b => matchesQuery(b, q));
    if (currentFilter === 'available') list = list.filter(b => b.copies > 0);
    if (currentFilter === 'issued') list = list.filter(b => b.copies === 0);

    grid.innerHTML = '';
    if (list.length === 0) {
      grid.innerHTML = '<p class="muted" style="grid-column:1/-1;">No books match your search.</p>';
    } else {
      list.forEach(b => grid.appendChild(createBookCard(b)));
    }

    if (countEl) {
      countEl.textContent = list.length + ' book' + (list.length === 1 ? '' : 's') + ' found';
    }
  }

  // ---------- render availability ----------
  function renderAvailability() {
    const q = $('#aq') ? $('#aq').value.trim().toLowerCase() : '';
    const aResult = $('#aResult');
    const tbody = $('#aBody');
    if (!tbody) return;

    if (aResult) {
      aResult.innerHTML = '';
      if (q) {
        const match = BOOKS.find(
          b => b.id.toLowerCase() === q || b.title.toLowerCase().includes(q)
        );
        if (match) {
          const available = match.copies > 0;
          aResult.innerHTML = `
            <div class="a-card">
              <div>
                <h4>${match.title}</h4>
                <div class="a-meta">${match.author} · ${match.id}</div>
              </div>
              <div class="a-status">
                <span class="copies">${match.copies}</span>
                <span class="badge-status ${available ? 'available' : ''}">
                  ${available ? 'On shelf' : 'All issued'}
                </span>
              </div>
            </div>
          `;
        }
      }
    }

    const list = q ? BOOKS.filter(b => matchesQuery(b, q)) : BOOKS;
    tbody.innerHTML = '';
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">No matching titles.</td></tr>';
    } else {
      list.forEach(b => {
        const tr = document.createElement('tr');
        const available = b.copies > 0;
        tr.innerHTML = `
          <td><strong>${b.id}</strong></td>
          <td>${b.title}</td>
          <td>${b.author}</td>
          <td>${b.copies} / ${b.total}</td>
          <td><span class="status ${available ? 'available' : 'unavailable'}">${available ? 'Available' : 'Issued out'}</span></td>
          <td></td>
        `;
        const actionTd = tr.querySelector('td:last-child');
        const btn = document.createElement('button');
        btn.className = 'btn primary small';
        btn.textContent = 'Issue';
        btn.disabled = !available;
        btn.addEventListener('click', () => openIssueModal(b.id));
        actionTd.appendChild(btn);
        tbody.appendChild(tr);
      });
    }
  }

  // ---------- issue modal ----------
  let pendingBookId = null;

  function openIssueModal(bookId) {
    const book = getBook(bookId);
    if (!book) return;
    if (book.copies < 1) {
      showToast('No copies available for this title.');
      return;
    }
    pendingBookId = bookId;
    $('#mTitle').textContent = 'Issue: ' + book.title;
    $('#mSub').textContent = book.author + ' · ' + book.id + ' · ' + book.copies + ' available';
    $('#mName').value = '';
    $('#issueModal').classList.add('open');
    setTimeout(() => $('#mName').focus(), 50);
  }

  function closeIssueModal() {
    $('#issueModal').classList.remove('open');
    pendingBookId = null;
  }

  function handleIssueSubmit(e) {
    e.preventDefault();
    if (!pendingBookId) return;

    const book = getBook(pendingBookId);
    if (!book || book.copies < 1) {
      showToast('Sorry, no copies left.');
      closeIssueModal();
      return;
    }

    const member = $('#mName').value.trim();
    const days = parseInt($('#mDays').value, 10) || 14;

    if (!member) {
      showToast('Please enter a member name.');
      return;
    }

    book.copies -= 1;

    const issueDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);
    const dueISO = dueDate.toISOString().slice(0, 10);

    issued.push({
      bookId: book.id,
      member: member,
      issueDate: issueDate.toISOString().slice(0, 10),
      dueDate: dueISO,
      returnDate: null,
      fine: null
    });

    closeIssueModal();
    renderStats();
    renderResults();
    renderAvailability();
    renderFeatured();
    renderIssuedList();
    showToast('Issued "' + book.title + '" to ' + member + '. Due ' + formatDate(dueISO) + '.');
  }

  // ---------- issued list / returns ----------
  function renderIssuedList() {
    const container = $('#issuedList');
    if (!container) return;
    container.innerHTML = '';

    const active = issued.filter(r => !r.returnDate);

    if (active.length === 0) {
      container.innerHTML = '<p class="muted">No books currently issued. Everything is back on the shelf.</p>';
      return;
    }

    const previewDate = $('#retDate') && $('#retDate').value ? $('#retDate').value : TODAY;

    active.forEach(rec => {
      const book = getBook(rec.bookId);
      if (!book) return;

      const late = Math.max(0, daysBetween(rec.dueDate, previewDate));
      const fine = late * FINE_PER_DAY;
      const overdue = rec.dueDate < previewDate;

      const item = document.createElement('div');
      item.className = 'issued-item' + (overdue ? ' overdue' : '');
      item.innerHTML = `
        <div class="info">
          <h4>${book.title}</h4>
          <div class="sub">${book.author} · ${book.id} · borrowed by ${rec.member}</div>
        </div>
        <div class="due">
          <div>Issued: <b>${formatDate(rec.issueDate)}</b></div>
          <div>Due: <b>${formatDate(rec.dueDate)}</b></div>
          ${late > 0 ? '<div class="fine-preview">Late: ' + late + ' day' + (late === 1 ? '' : 's') + ' · ₹' + fine + '</div>' : ''}
        </div>
      `;

      const btn = document.createElement('button');
      btn.className = 'btn primary small';
      btn.textContent = 'Return';
      btn.addEventListener('click', () => openReturnModal(rec));
      item.appendChild(btn);
      container.appendChild(item);
    });
  }

  // ---------- return modal ----------
  let pendingReturn = null;

  function openReturnModal(rec) {
    pendingReturn = rec;
    const book = getBook(rec.bookId);
    if (!book) return;

    const returnDate = $('#retDate') && $('#retDate').value ? $('#retDate').value : TODAY;
    const late = Math.max(0, daysBetween(rec.dueDate, returnDate));
    const fine = late * FINE_PER_DAY;

    $('#rTitle').textContent = 'Return: ' + book.title;
    $('#rBody').innerHTML = `
      <div>Member: <strong>${rec.member}</strong></div>
      <div>Due date: <strong>${formatDate(rec.dueDate)}</strong></div>
      <div>Returning on: <strong>${formatDate(returnDate)}</strong></div>
      <hr style="margin:12px 0;border:none;border-top:1px solid var(--border);">
      <div>Days late: <strong>${late}</strong></div>
      <div class="fine-line">Fine due: ₹${fine}</div>
    `;
    $('#returnModal').classList.add('open');
  }

  function closeReturnModal() {
    $('#returnModal').classList.remove('open');
    pendingReturn = null;
  }

  function confirmReturn() {
    if (!pendingReturn) return;
    const rec = pendingReturn;
    const book = getBook(rec.bookId);

    const returnDate = $('#retDate') && $('#retDate').value ? $('#retDate').value : TODAY;
    const late = Math.max(0, daysBetween(rec.dueDate, returnDate));
    const fine = late * FINE_PER_DAY;

    history.push({
      bookId: rec.bookId,
      member: rec.member,
      returnDate: returnDate,
      daysLate: late,
      fine: fine
    });

    issued = issued.filter(r => r !== rec);

    if (book) book.copies = Math.min(book.total, book.copies + 1);

    closeReturnModal();
    renderStats();
    renderResults();
    renderAvailability();
    renderFeatured();
    renderIssuedList();
    renderHistory();
    showToast('Returned "' + (book ? book.title : 'book') + '". Fine: ₹' + fine + '.');
  }

  // ---------- history table ----------
  function renderHistory() {
    const tbody = $('#histBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted" style="text-align:center;padding:24px;">No returns yet.</td></tr>';
      return;
    }

    history.slice().reverse().forEach(h => {
      const book = getBook(h.bookId);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${book ? book.title : h.bookId}</td>
        <td>${h.member}</td>
        <td>${formatDate(h.returnDate)}</td>
        <td>${h.daysLate}</td>
        <td>${h.fine > 0 ? '₹' + h.fine : '—'}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ---------- navigation ----------
  function goTo(pageId) {
    $$('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');

    $$('#nav button').forEach(b => {
      b.classList.toggle('active', b.dataset.go === pageId);
    });

    if (pageId === 'search') renderResults();
    if (pageId === 'availability') renderAvailability();
    if (pageId === 'returns') {
      renderIssuedList();
      renderHistory();
    }
    if (pageId === 'home') renderFeatured();
  }

  // ---------- reset demo ----------
  function resetDemo() {
    BOOKS.forEach(b => { b.copies = b.total; });

    issued = [
      { bookId: 'B104', member: 'Aarav Mehta', issueDate: '2025-02-10', dueDate: '2025-02-24', returnDate: null, fine: null },
      { bookId: 'B102', member: 'Priya Nair', issueDate: '2025-02-15', dueDate: '2025-03-01', returnDate: null, fine: null },
      { bookId: 'B106', member: 'Rohan Gupta', issueDate: '2025-01-20', dueDate: '2025-02-03', returnDate: null, fine: null }
    ];
    issued.forEach(r => {
      const b = getBook(r.bookId);
      if (b) b.copies = Math.max(0, b.copies - 1);
    });

    history = [
      { bookId: 'B101', member: 'Sneha Kapoor', returnDate: '2025-02-18', daysLate: 0, fine: 0 },
      { bookId: 'B105', member: 'Vikram Singh', returnDate: '2025-02-20', daysLate: 3, fine: 15 },
      { bookId: 'B109', member: 'Ananya Reddy', returnDate: '2025-02-22', daysLate: 1, fine: 5 }
    ];

    renderStats();
    renderFeatured();
    renderResults();
    renderAvailability();
    renderIssuedList();
    renderHistory();
    showToast('Demo data reset.');
  }

  // ---------- init ----------
  function init() {
    renderShelf();

    const retDate = $('#retDate');
    if (retDate) retDate.value = TODAY;

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-go]');
      if (btn) {
        e.preventDefault();
        goTo(btn.dataset.go);
      }
    });

    const q = $('#q');
    if (q) q.addEventListener('input', renderResults);

    const aq = $('#aq');
    if (aq) aq.addEventListener('input', renderAvailability);

    renderChips();

    if (retDate) retDate.addEventListener('change', renderIssuedList);

    const resetBtn = $('#reset');
    if (resetBtn) resetBtn.addEventListener('click', resetDemo);

    $('#issueForm').addEventListener('submit', handleIssueSubmit);
    $('#mCancel').addEventListener('click', closeIssueModal);
    $('#issueModal').addEventListener('click', (e) => {
      if (e.target === $('#issueModal')) closeIssueModal();
    });

    $('#rCancel').addEventListener('click', closeReturnModal);
    $('#rConfirm').addEventListener('click', confirmReturn);
    $('#returnModal').addEventListener('click', (e) => {
      if (e.target === $('#returnModal')) closeReturnModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeIssueModal();
        closeReturnModal();
      }
    });

    renderStats();
    renderFeatured();
    renderResults();
    renderAvailability();
    renderIssuedList();
    renderHistory();
  }

  document.addEventListener('DOMContentLoaded', init);
})();