(() => {
  const sidebar = document.querySelector('.admin-sidebar nav');
  const search = document.getElementById('company-search');
  const recordTable = document.getElementById('admin-table');
  const resultCount = document.getElementById('admin-company-result-count');

  document.querySelectorAll('[data-scroll-to]').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById(button.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const setActiveNavigation = () => {
    if (!sidebar) return;
    const activeSection = window.location.hash || '#overview';
    sidebar.querySelectorAll('a[href^="#"]').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === activeSection);
    });
  };

  window.addEventListener('hashchange', setActiveNavigation);
  setActiveNavigation();

  const updateResultCount = () => {
    if (!recordTable || !resultCount) return;
    const visibleRows = [...recordTable.querySelectorAll('tr')].filter(row =>
      row.querySelector('td') && row.style.display !== 'none' && !row.querySelector('td[colspan]')
    );
    const noData = recordTable.querySelector('td[colspan]');
    resultCount.textContent = noData
      ? '0 companies'
      : `${visibleRows.length} ${visibleRows.length === 1 ? 'company' : 'companies'}`;
  };

  if (search && recordTable) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      recordTable.querySelectorAll('tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
      updateResultCount();
    });
  }

  if (recordTable) {
    new MutationObserver(updateResultCount).observe(recordTable, { childList: true });
    updateResultCount();
  }

  if (recordTable) {
    recordTable.addEventListener('click', event => {
      const button = event.target.closest('[data-action="delete"]');
      if (button && !window.confirm('Delete this company from the local directory? This cannot be undone')) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    }, true);
  }

  if (recordTable && typeof Storage !== 'undefined') {
    window.addEventListener('storage', event => {
      if (event.key === 'apnaCompanies') window.location.reload();
    });
  }
})();


/* ---------- User management: make / remove admin ---------- */
(() => {
  const tableBody = document.getElementById('admin-users-table');
  if (!tableBody) return;
  const search = document.getElementById('user-search');
  const roleFilter = document.getElementById('user-role-filter');
  const resultCount = document.getElementById('admin-user-result-count');
  const adminCountEl = document.getElementById('admin-admin-count');

  const sameEmail = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
  const initials = name => {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'U';
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  };

  const toast = (message, type = 'ok') => {
    const el = document.createElement('div');
    el.className = `admin-toast${type === 'error' ? ' error' : ''}`;
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.append(el);
    setTimeout(() => el.remove(), 3600);
  };

  const refreshCounts = () => {
    const users = getUsers();
    if (adminCountEl) adminCountEl.textContent = users.filter(user => user.role === 'admin').length;
    if (typeof renderAdminMetrics === 'function') renderAdminMetrics();
  };

  const renderUsers = () => {
    const users = getUsers();
    const me = (getLoggedUser() || {}).email;
    const adminTotal = users.filter(user => user.role === 'admin').length;
    const query = (search?.value || '').trim().toLowerCase();
    const filter = roleFilter?.value || 'all';

    const visible = users
      .filter(user => filter === 'all' || (filter === 'admin' ? user.role === 'admin' : user.role !== 'admin'))
      .filter(user => !query || [user.name, user.email, user.phone].some(value => String(value || '').toLowerCase().includes(query)))
      .sort((a, b) => (b.role === 'admin') - (a.role === 'admin') || String(a.name || '').localeCompare(String(b.name || '')));

    if (!visible.length) {
      tableBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No accounts match your search.</td></tr>';
    } else {
      tableBody.innerHTML = visible.map(user => {
        const isAdmin = user.role === 'admin';
        const isMe = sameEmail(user.email, me);
        let action;
        if (!isAdmin) {
          action = `<button type="button" class="btn btn-sm btn-primary" data-role-action="make-admin" data-email="${escapeHtml(user.email)}"><i class="fa-solid fa-user-shield me-1"></i>Make admin</button>`;
        } else if (isMe) {
          action = '<span class="admin-lock" title="You cannot remove your own admin access"><i class="fa-solid fa-lock"></i> That is you</span>';
        } else if (adminTotal <= 1) {
          action = '<span class="admin-lock" title="At least one admin is required"><i class="fa-solid fa-lock"></i> Last admin</span>';
        } else {
          action = `<button type="button" class="btn btn-sm btn-outline-danger" data-role-action="remove-admin" data-email="${escapeHtml(user.email)}"><i class="fa-solid fa-user-minus me-1"></i>Remove admin</button>`;
        }
        return `
          <tr>
            <td data-label="User">
              <div class="admin-user-cell">
                <span class="admin-user-avatar">${escapeHtml(initials(user.name))}</span>
                <div><strong>${escapeHtml(user.name || 'Unnamed')}${isMe ? ' <span class="admin-you">You</span>' : ''}</strong><small>${escapeHtml(user.email)}</small></div>
              </div>
            </td>
            <td data-label="Mobile">${user.phone ? '+91 ' + escapeHtml(user.phone) : '<span class="text-muted">Not added</span>'}</td>
            <td data-label="Role"><span class="admin-role-pill ${isAdmin ? 'is-admin' : 'is-user'}">${isAdmin ? 'Admin' : 'User'}</span></td>
            <td data-label="Access" class="text-end">${action}</td>
          </tr>`;
      }).join('');
    }
    if (resultCount) resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'account' : 'accounts'}${visible.length !== users.length ? ` of ${users.length}` : ''}`;
  };

  const changeRole = (email, role) => {
    const users = getUsers();
    const target = users.find(user => sameEmail(user.email, email));
    if (!target) { toast('Account not found. Refresh the page and try again.', 'error'); return; }
    if (role === 'user') {
      if (sameEmail(target.email, (getLoggedUser() || {}).email)) { toast('You cannot remove your own admin access.', 'error'); return; }
      if (users.filter(user => user.role === 'admin').length <= 1) { toast('At least one admin is required.', 'error'); return; }
    }
    if (role === 'admin' && !window.confirm(`Make ${target.name || target.email} an admin? They will be able to manage companies and other admins.`)) return;
    if (role === 'user' && !window.confirm(`Remove admin access from ${target.name || target.email}? They will become a normal user.`)) return;
    target.role = role;
    try { saveUsers(users); } catch (error) { toast('Could not save. Check that browser storage is available.', 'error'); return; }
    renderUsers();
    refreshCounts();
    toast(role === 'admin' ? `${target.name || target.email} is now an admin.` : `${target.name || target.email} is now a normal user.`);
  };

  tableBody.addEventListener('click', event => {
    const button = event.target.closest('[data-role-action]');
    if (!button) return;
    changeRole(button.dataset.email, button.dataset.roleAction === 'make-admin' ? 'admin' : 'user');
  });
  search?.addEventListener('input', renderUsers);
  roleFilter?.addEventListener('change', renderUsers);
  window.addEventListener('storage', event => { if (event.key === 'apnaUsers') { renderUsers(); refreshCounts(); } });

  renderUsers();
  refreshCounts();
})();
