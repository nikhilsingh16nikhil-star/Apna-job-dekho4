/* Apna Job Dekho: sends visitors who are not logged in to the login page.
   Loaded in <head> of protected pages so their content never flashes on screen.
   Demo limit: the session lives in browser localStorage, so this is a front-end check only.
   Real protection needs the same check on a server. */
(function () {
  var path = location.pathname.replace(/\\/g, '/');
  var page = (path.split('/').pop() || 'index.html').toLowerCase();
  var inAdmin = /\/admin\//i.test(path);
  var inUser = /\/user\//i.test(path);
  var isAuthPage = inUser && (page === 'login.html' || page === 'register.html');
  var isProtectedRootPage = !inUser && !inAdmin && (page === 'interview.html' || page === 'resume.html');
  if (isAuthPage || !(inAdmin || inUser || isProtectedRootPage)) return;

  var session = null;
  try { session = JSON.parse(localStorage.getItem('apnaUserSession') || 'null'); } catch (e) { session = null; }
  /* Use the role currently saved in the account list, so "make admin" and "remove admin" apply on the next page load. */
  if (session && session.email) {
    try {
      var users = JSON.parse(localStorage.getItem('apnaUsers') || '[]');
      var email = String(session.email).toLowerCase();
      var rec = (Array.isArray(users) ? users : []).filter(function (u) { return String(u.email || '').toLowerCase() === email; })[0];
      if (rec) {
        var role = rec.role === 'admin' ? 'admin' : 'user';
        if (session.role !== role) {
          session.role = role;
          localStorage.setItem('apnaUserSession', JSON.stringify(session));
        }
      }
    } catch (e) { /* keep the saved session as it is */ }
  }
  var allowed = inAdmin ? !!session && session.role === 'admin' : !!session;
  if (allowed) return;

  var loginFolder = inUser ? '' : (inAdmin ? '../user/' : 'user/');
  var target = (inAdmin ? 'admin/' : inUser ? 'user/' : '') + page + location.search + location.hash;
  location.replace(loginFolder + 'login.html?next=' + encodeURIComponent(target) + (inAdmin ? '&role=admin' : ''));
})();
