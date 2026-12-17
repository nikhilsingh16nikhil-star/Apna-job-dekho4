/* Apna Job Dekho: user portal (dashboard, profile, account, subscription).
   Needs app.js loaded first: it provides getUsers, saveUsers, getLoggedUser, normalizeMobile, isValidMobile,
   isValidEmail, setFieldError, escapeHtml, getCurrentPlan, canUseInterviewPrep and storageKeys.
   Data is saved in browser localStorage only (demo project): a real site must do this on a server. */
(function () {
  'use strict';
  var body = document.body;
  if (!body || !body.classList.contains('pt-page')) return;

  var page = body.getAttribute('data-pt-page') || 'dashboard';
  var TITLES = { dashboard: 'Dashboard', profile: 'My profile', account: 'Account settings', subscription: 'Subscription' };

  /* ---------- helpers ---------- */
  function esc(value) { return typeof escapeHtml === 'function' ? escapeHtml(value) : String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function tidy(value) { return String(value == null ? '' : value).replace(/\s+/g, ' ').trim(); }
  function session() { return getLoggedUser() || {}; }
  function sameEmail(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }

  function initials(name) {
    var parts = tidy(name).split(' ').filter(Boolean);
    if (!parts.length) return 'U';
    var first = parts[0].charAt(0);
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + last).toUpperCase();
  }

  function findRecord(users, sess) {
    var byEmail = users.filter(function (u) { return sess.email && sameEmail(u.email, sess.email); })[0];
    if (byEmail) return byEmail;
    return users.filter(function (u) { return sess.phone && u.phone && normalizeMobile(u.phone) === normalizeMobile(sess.phone); })[0] || null;
  }

  function resumeStarted() {
    try {
      var d = JSON.parse(localStorage.getItem('apnaResumeV2') || 'null');
      if (!d || typeof d !== 'object') return false;
      return ['fullName', 'role', 'summary', 'skills'].some(function (k) { return tidy(d[k]); });
    } catch (e) { return false; }
  }

  function profileScore(user) {
    var checks = [
      !!tidy(user.name), !!tidy(user.email), !!(user.phone && isValidMobile(user.phone)), !!tidy(user.headline), resumeStarted()
    ];
    var done = checks.filter(Boolean).length;
    return { percent: Math.round(done / checks.length * 100), details: !!(tidy(user.headline) && user.phone), resume: checks[4] };
  }

  /* ---------- sidebar + top bar ---------- */
  function currentUser() {
    var sess = session();
    var rec = findRecord(getUsers(), sess) || {};
    return {
      name: rec.name || sess.name || 'User',
      email: rec.email || sess.email || '',
      phone: rec.phone || sess.phone || '',
      headline: rec.headline || '',
      role: (rec.role || sess.role || 'user')
    };
  }

  function buildChrome() {
    var user = currentUser();
    var plan = getCurrentPlan();
    var logo = body.getAttribute('data-pt-logo') || '';
    var locked = !canUseInterviewPrep();

    var nav = [
      ['MENU'],
      ['dashboard', 'dashboard.html', 'fa-house', 'Overview'],
      ['profile', 'profile.html', 'fa-user', 'My profile'],
      ['jobs', '../jobs.html', 'fa-magnifying-glass', 'Find jobs'],
      ['companies', '../companies.html', 'fa-building', 'Companies'],
      ['resume', '../resume.html', 'fa-file-lines', 'Resume builder'],
      ['interview', '../interview.html', 'fa-chalkboard-user', 'Interview prep', locked],
      ['ACCOUNT'],
      ['subscription', 'subscription.html', 'fa-credit-card', 'Subscription'],
      ['account', 'account.html', 'fa-gear', 'Settings']
    ];
    var html = nav.map(function (item) {
      if (item.length === 1) return '<span class="pt-nav-label">' + item[0] + '</span>';
      var active = item[0] === page ? ' class="active" aria-current="page"' : '';
      return '<a href="' + item[1] + '"' + active + '><i class="fa-solid ' + item[2] + '"></i><span>' + item[3] + '</span>' + (item[4] ? '<span class="premium-tag">Premium</span>' : '') + '</a>';
    }).join('');
    if (user.role === 'admin') html += '<a href="../admin/index.html"><i class="fa-solid fa-shield-halved"></i><span>Admin panel</span></a>';
    html += '<a href="../index.html"><i class="fa-solid fa-arrow-left"></i><span>Back to website</span></a>';
    html += '<a href="../index.html" class="pt-logout" data-portal-logout><i class="fa-solid fa-right-from-bracket"></i><span>Logout</span></a>';

    var side = $('pt-sidebar');
    if (side) {
      side.innerHTML =
        '<a class="pt-brand" href="../index.html" aria-label="Apna Job Dekho home">' + (logo ? '<img src="' + esc(logo) + '" alt="Apna Job Dekho" />' : '<strong>Apna Job Dekho</strong>') + '</a>' +
        '<a class="pt-usercard" href="profile.html"><span class="pt-avatar" data-pt-initials>' + esc(initials(user.name)) + '</span>' +
        '<span class="pt-usercard-text"><strong data-pt-name>' + esc(user.name) + '</strong><small data-pt-contact>' + esc(user.email || user.phone) + '</small></span></a>' +
        '<nav class="pt-nav" aria-label="Account navigation">' + html + '</nav>';
    }

    var top = $('pt-topbar');
    if (top) {
      top.innerHTML =
        '<div class="pt-topbar-title"><button type="button" class="pt-btn ghost pt-menu-btn" id="pt-menu-btn" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>' +
        '<h1>' + esc(TITLES[page] || 'Dashboard') + '</h1></div>' +
        '<div class="pt-topbar-actions">' +
        (plan !== 'Premium' ? '<a class="pt-btn ghost sm hide-sm" href="subscription.html"><i class="fa-solid fa-gem"></i> Upgrade</a>' : '<span class="pt-badge plan"><i class="fa-solid fa-gem"></i> Premium</span>') +
        '<a class="pt-btn primary sm" href="profile.html"><i class="fa-solid fa-pen"></i> Edit profile</a></div>';
    }

    var scrim = document.createElement('div');
    scrim.className = 'pt-scrim';
    scrim.id = 'pt-scrim';
    body.appendChild(scrim);

    var btn = $('pt-menu-btn');
    function setOpen(open) {
      body.classList.toggle('pt-nav-open', open);
      if (btn) { btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
    }
    if (btn) btn.addEventListener('click', function () { setOpen(!body.classList.contains('pt-nav-open')); });
    scrim.addEventListener('click', function () { setOpen(false); });
    if (side) side.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 992) setOpen(false); });
  }

  function refreshIdentity() {
    var user = currentUser();
    document.querySelectorAll('[data-pt-initials]').forEach(function (el) { el.textContent = initials(user.name); });
    document.querySelectorAll('[data-pt-name]').forEach(function (el) { el.textContent = user.name; });
    document.querySelectorAll('[data-pt-contact]').forEach(function (el) { el.textContent = user.email || user.phone; });
    return user;
  }

  /* ---------- dashboard ---------- */
  function setupDashboard() {
    var user = currentUser();
    var score = profileScore(user);
    var first = tidy(user.name).split(' ')[0] || 'there';

    var greet = $('pt-greeting');
    if (greet) greet.textContent = 'Hi ' + first + ', ready for your next job?';

    var bar = $('pt-complete-bar');
    var pct = $('pt-complete-pct');
    var msg = $('pt-complete-msg');
    if (pct) pct.textContent = score.percent + '%';
    if (bar) setTimeout(function () { bar.style.width = score.percent + '%'; }, 60);
    if (msg) {
      msg.innerHTML = score.percent >= 100
        ? 'Your profile is complete. Recruiters will see all your details.'
        : 'Add your missing details to get better job matches. <a href="profile.html">Update profile</a>';
    }
    var scoreStat = $('pt-stat-profile');
    if (scoreStat) scoreStat.textContent = score.percent + '%';

    var steps = $('pt-steps');
    if (steps) {
      var items = [
        { done: score.details, text: 'Add your mobile number and career headline', href: 'profile.html', cta: 'Open profile' },
        { done: score.resume, text: 'Build your resume', href: '../resume.html', cta: 'Open builder' },
        { done: (typeof savedJobs !== 'undefined' ? savedJobs.length : 0) >= 3, text: 'Save 3 jobs you like', href: '../jobs.html', cta: 'Browse jobs' },
        { done: canUseInterviewPrep(), text: 'Unlock interview practice with Premium', href: 'subscription.html', cta: 'See plans' }
      ];
      steps.innerHTML = items.map(function (it) {
        return '<li class="' + (it.done ? 'done' : '') + '"><i class="fa-solid ' + (it.done ? 'fa-circle-check' : 'fa-circle') + '"></i>' +
          '<span>' + esc(it.text) + (it.done ? '' : ' &middot; <a href="' + it.href + '">' + esc(it.cta) + '</a>') + '</span></li>';
      }).join('');
    }

    var interviewTile = $('pt-action-interview');
    if (interviewTile && !canUseInterviewPrep()) {
      interviewTile.setAttribute('href', 'subscription.html');
      var small = interviewTile.querySelector('small');
      if (small) small.textContent = 'Premium plan feature';
    }
  }

  /* ---------- profile ---------- */
  function setupProfile() {
    var form = $('profile-form');
    if (!form) return;
    var alertBox = $('pf-alert');
    var fields = { name: form.pfName, phone: form.pfPhone, email: form.pfEmail, headline: form.pfHeadline };

    bindMobileInput(fields.phone);

    function showAlert(type, text) {
      if (!alertBox) return;
      alertBox.className = 'pt-alert ' + type + (text ? ' show' : '');
      alertBox.innerHTML = text ? '<i class="fa-solid ' + (type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation') + '"></i><span>' + esc(text) + '</span>' : '';
      if (text) alertBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    function fill() {
      var user = currentUser();
      fields.name.value = user.name;
      fields.phone.value = normalizeMobile(user.phone);
      fields.email.value = user.email;
      fields.headline.value = user.headline;
      paintSummary(user);
    }

    function paintSummary(user) {
      var set = function (id, value) { var el = $(id); if (el) el.textContent = value; };
      set('pf-card-initials', initials(user.name));
      set('pf-card-name', user.name);
      set('pf-card-headline', user.headline || 'Add a career headline');
      set('pf-card-email', user.email || 'Not added');
      set('pf-card-phone', user.phone ? '+91 ' + normalizeMobile(user.phone) : 'Not added');
      var role = $('pf-card-role');
      if (role) { role.textContent = user.role === 'admin' ? 'Admin' : 'Job seeker'; role.className = 'pt-badge ' + (user.role === 'admin' ? 'admin' : 'user'); }
      set('pf-card-plan', getCurrentPlan() + ' plan');
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener('input', function () { setFieldError(fields[key], ''); showAlert('success', ''); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      showAlert('success', '');
      Object.keys(fields).forEach(function (key) { setFieldError(fields[key], ''); });

      var name = tidy(fields.name.value);
      var phone = normalizeMobile(fields.phone.value);
      var email = tidy(fields.email.value);
      var headline = tidy(fields.headline.value);
      var ok = true;

      if (!name) { setFieldError(fields.name, 'Enter your full name'); ok = false; }
      else if (name.length < 2) { setFieldError(fields.name, 'Name must be at least 2 characters'); ok = false; }
      if (!phone) { setFieldError(fields.phone, 'Enter your mobile number'); ok = false; }
      else if (!isValidMobile(phone)) { setFieldError(fields.phone, 'Enter a valid 10 digit mobile number (starts with 6 to 9)'); ok = false; }
      if (!email) { setFieldError(fields.email, 'Enter your email address'); ok = false; }
      else if (!isValidEmail(email)) { setFieldError(fields.email, 'Enter a valid email address, like name@example.com'); ok = false; }
      if (!ok) { form.querySelector('.is-invalid').focus(); return; }

      var users = getUsers();
      var rec = findRecord(users, session());
      if (!rec) { showAlert('error', 'We could not find your account on this browser. Please log out and log in again.'); return; }

      var clash = users.filter(function (u) { return u !== rec; });
      var emailTaken = clash.some(function (u) { return sameEmail(u.email, email); });
      var phoneTaken = clash.some(function (u) { return u.phone && normalizeMobile(u.phone) === phone; });
      if (emailTaken) setFieldError(fields.email, 'Another account already uses this email');
      if (phoneTaken) setFieldError(fields.phone, 'Another account already uses this mobile number');
      if (emailTaken || phoneTaken) { form.querySelector('.is-invalid').focus(); return; }

      var before = [rec.name, rec.email, normalizeMobile(rec.phone), rec.headline || ''].join('|');
      var after = [name, email, phone, headline].join('|');
      if (before === after) { showAlert('success', 'Your profile is already up to date.'); return; }

      rec.name = name; rec.email = email; rec.phone = phone; rec.headline = headline;
      try {
        saveUsers(users);
        localStorage.setItem(storageKeys.userSession, JSON.stringify({ name: name, email: email, phone: phone, role: rec.role }));
      } catch (error) {
        showAlert('error', 'Could not save. Please check that browser storage is not full or blocked.');
        return;
      }
      refreshIdentity();
      fill();
      showAlert('success', 'Profile updated. Your new details will be used the next time you log in.');
    });

    var reset = $('pf-reset');
    if (reset) reset.addEventListener('click', function () {
      Object.keys(fields).forEach(function (key) { setFieldError(fields[key], ''); });
      showAlert('success', '');
      fill();
    });

    fill();
  }

  /* ---------- account: change password ---------- */
  function setupAccount() {
    var form = $('password-form');
    if (!form) return;
    var alertBox = $('pw-alert');
    var f = { current: form.currentPassword, next: form.newPassword, confirm: form.confirmPassword };

    function showAlert(type, text) {
      alertBox.className = 'pt-alert ' + type + (text ? ' show' : '');
      alertBox.innerHTML = text ? '<i class="fa-solid ' + (type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation') + '"></i><span>' + esc(text) + '</span>' : '';
    }

    document.querySelectorAll('[data-pt-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var input = button.parentNode.querySelector('input');
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        button.innerHTML = '<i class="fa-solid ' + (show ? 'fa-eye-slash' : 'fa-eye') + '"></i>';
      });
    });
    Object.keys(f).forEach(function (k) { f[k].addEventListener('input', function () { setFieldError(f[k], ''); showAlert('success', ''); }); });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      showAlert('success', '');
      Object.keys(f).forEach(function (k) { setFieldError(f[k], ''); });
      var ok = true;
      if (!f.current.value) { setFieldError(f.current, 'Enter your current password'); ok = false; }
      if (f.next.value.length < 6) { setFieldError(f.next, 'Use at least 6 characters'); ok = false; }
      else if (f.next.value === f.current.value) { setFieldError(f.next, 'New password must be different from the current one'); ok = false; }
      if (f.confirm.value !== f.next.value) { setFieldError(f.confirm, 'Passwords do not match'); ok = false; }
      if (!ok) { form.querySelector('.is-invalid').focus(); return; }

      var users = getUsers();
      var rec = findRecord(users, session());
      if (!rec) { showAlert('error', 'We could not find your account on this browser. Please log out and log in again.'); return; }
      if (rec.password !== f.current.value) { setFieldError(f.current, 'Current password is incorrect'); f.current.focus(); return; }
      rec.password = f.next.value;
      try { saveUsers(users); } catch (error) { showAlert('error', 'Could not save. Please check that browser storage is not full or blocked.'); return; }
      form.reset();
      showAlert('success', 'Password changed. Use the new password the next time you log in.');
    });

    var user = currentUser();
    var set = function (id, value) { var el = $(id); if (el) el.textContent = value; };
    set('ac-email', user.email || 'Not added');
    set('ac-phone', user.phone ? '+91 ' + normalizeMobile(user.phone) : 'Not added');
    var role = $('ac-role');
    if (role) { role.textContent = user.role === 'admin' ? 'Admin' : 'Job seeker'; role.className = 'pt-badge ' + (user.role === 'admin' ? 'admin' : 'user'); }
  }

  /* ---------- go ---------- */
  buildChrome();
  if (page === 'dashboard') setupDashboard();
  if (page === 'profile') setupProfile();
  if (page === 'account') setupAccount();
})();
