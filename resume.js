/* Apna Job Dekho: resume data, templates, strength meter and resume-to-job matching.
   Loaded after app.js on resume.html and user/dashboard.html. */
(function () {
  'use strict';

  var KEY = 'apnaResumeV2';
  var OLD_KEY = 'apnaResumeDraft';

  var TEMPLATES = [
    { id: 'classic', name: 'Classic', note: 'ATS-friendly' },
    { id: 'modern', name: 'Modern', note: '2 columns' },
    { id: 'minimal', name: 'Minimal', note: 'ATS-friendly' },
    { id: 'executive', name: 'Executive', note: 'ATS-friendly' }
  ];
  var ACCENTS = [
    { value: '#4F46E5', name: 'Indigo' },
    { value: '#0F766E', name: 'Teal' },
    { value: '#0369A1', name: 'Blue' },
    { value: '#BE185D', name: 'Rose' },
    { value: '#C2410C', name: 'Orange' },
    { value: '#1F2937', name: 'Charcoal' }
  ];

  var LISTS = {
    education: {
      title: 'Education',
      fields: [
        ['degree', 'Degree / course', 'B.Tech in Computer Science'],
        ['school', 'College / school', 'ABC Institute of Technology'],
        ['year', 'Year', '2021 - 2025'],
        ['score', 'Score', '8.2 CGPA']
      ]
    },
    projects: {
      title: 'Project',
      fields: [
        ['name', 'Project name', 'Job Portal Website'],
        ['tech', 'Tech used', 'HTML, CSS, JavaScript'],
        ['details', 'What you did (one point per line)', 'Built job search with filters and a resume builder\nUsed by 50+ classmates during placement season', 'textarea']
      ]
    },
    experience: {
      title: 'Experience',
      fields: [
        ['title', 'Job title', 'Web Development Intern'],
        ['company', 'Company', 'XYZ Pvt Ltd'],
        ['period', 'Duration', 'Jun 2024 - Aug 2024'],
        ['details', 'What you did (one point per line)', 'Fixed 20+ UI bugs in the customer dashboard\nImproved page load time by 30%', 'textarea']
      ]
    }
  };
  var LIST_BOXES = { education: 'edu-list', projects: 'project-list', experience: 'exp-list' };

  /* ---------- helpers ---------- */
  function esc(value) {
    if (typeof escapeHtml === 'function') return escapeHtml(value);
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clean(value) { return String(value == null ? '' : value).trim(); }
  function splitLines(text) {
    return String(text || '').split(/\r?\n/).map(function (line) { return line.replace(/^[\s\u2022*\-]+/, '').trim(); }).filter(Boolean);
  }
  function splitSkills(text) {
    return String(text || '').split(/[,;\n|]+/).map(function (item) { return item.trim(); }).filter(Boolean);
  }
  function wordCount(text) { return clean(text).split(/\s+/).filter(Boolean).length; }
  function entryHasData(entry) {
    return Object.keys(entry || {}).some(function (key) { return clean(entry[key]); });
  }
  function filled(list) { return (Array.isArray(list) ? list : []).filter(entryHasData); }

  function blank() {
    return {
      template: 'classic', accent: ACCENTS[0].value,
      fullName: '', role: '', email: '', phone: '', location: '', link: '', level: 'fresher',
      summary: '', skills: '', certifications: '', languages: '',
      education: [{ degree: '', school: '', year: '', score: '' }],
      projects: [{ name: '', tech: '', details: '' }],
      experience: []
    };
  }

  var SAMPLE = {
    fullName: 'Rahul Sharma', role: 'Frontend Developer', email: 'rahul.sharma@example.com', phone: '+91 92298 32623',
    location: 'Patna, Bihar', link: 'linkedin.com/in/rahulsharma', level: 'fresher',
    summary: 'Final-year B.Tech student with hands-on experience building responsive websites using React and JavaScript. Quick learner who enjoys turning designs into clean, fast interfaces. Looking for a fresher frontend developer role',
    skills: 'JavaScript, React, HTML, CSS, Python, SQL, Git, Communication',
    certifications: 'Responsive Web Design - freeCodeCamp\nPython for Everybody - Coursera\nWinner, college hackathon 2024',
    languages: 'Hindi, English',
    education: [
      { degree: 'B.Tech in Computer Science', school: 'ABC Institute of Technology', year: '2021 - 2025', score: '8.2 CGPA' },
      { degree: 'Class XII (Science)', school: 'City Public School', year: '2021', score: '88%' }
    ],
    projects: [
      { name: 'Job Portal Website', tech: 'HTML, CSS, JavaScript', details: 'Built job search with filters, saved jobs and a resume builder\nMade the site mobile friendly, used by 50+ classmates' },
      { name: 'Weather Dashboard', tech: 'React, REST API', details: 'Showed 5-day forecasts for any city using a public API\nCut repeat API calls by 40% with simple caching' }
    ],
    experience: [
      { title: 'Web Development Intern', company: 'XYZ Pvt Ltd', period: 'Jun 2024 - Aug 2024', details: 'Fixed 20+ UI bugs in the customer dashboard\nImproved page load time by 30%' }
    ]
  };

  function sanitize(raw) {
    var base = blank();
    var data = raw && typeof raw === 'object' ? raw : {};
    ['fullName', 'role', 'email', 'phone', 'location', 'link', 'summary', 'skills', 'certifications', 'languages'].forEach(function (key) {
      base[key] = typeof data[key] === 'string' ? data[key] : '';
    });
    base.template = TEMPLATES.some(function (t) { return t.id === data.template; }) ? data.template : 'classic';
    base.accent = ACCENTS.some(function (a) { return a.value === data.accent; }) ? data.accent : ACCENTS[0].value;
    base.level = ['fresher', '1-3', '3+'].indexOf(data.level) >= 0 ? data.level : 'fresher';
    Object.keys(LISTS).forEach(function (listName) {
      var keys = LISTS[listName].fields.map(function (f) { return f[0]; });
      var incoming = Array.isArray(data[listName]) ? data[listName] : base[listName];
      base[listName] = incoming.slice(0, 10).map(function (entry) {
        var out = {};
        keys.forEach(function (k) { out[k] = typeof (entry || {})[k] === 'string' ? entry[k] : ''; });
        return out;
      });
    });
    return base;
  }

  function load() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved) return sanitize(JSON.parse(saved));
      var old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
      if (old && typeof old === 'object') {
        /* Bring the first version of the builder (plain text boxes) into the new structure. */
        var migrated = blank();
        ['fullName', 'role', 'email', 'phone', 'summary', 'skills'].forEach(function (k) { if (typeof old[k] === 'string') migrated[k] = old[k]; });
        if (clean(old.education)) migrated.education = [{ degree: String(old.education), school: '', year: '', score: '' }];
        if (clean(old.projects)) migrated.projects = [{ name: 'Project', tech: '', details: String(old.projects) }];
        return sanitize(migrated);
      }
    } catch (error) { /* fall through to a blank resume */ }
    return blank();
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (error) { /* storage can be full or blocked */ }
  }

  function isEmpty(d) {
    var simple = ['fullName', 'role', 'email', 'phone', 'location', 'link', 'summary', 'skills', 'certifications', 'languages'];
    if (simple.some(function (k) { return clean(d[k]); })) return false;
    return !Object.keys(LISTS).some(function (name) { return filled(d[name]).length; });
  }

  /* ---------- resume strength ---------- */
  function strength(d) {
    var skills = splitSkills(d.skills);
    var detailText = filled(d.projects).concat(filled(d.experience)).map(function (e) { return e.details || ''; }).join(' ');
    var checks = [
      { ok: !!(clean(d.fullName) && clean(d.email) && clean(d.phone)), weight: 15, tip: 'Add your name, email and phone number' },
      { ok: !!clean(d.role), weight: 5, tip: 'Add the job title you are applying for' },
      { ok: wordCount(d.summary) >= 20, weight: 15, tip: 'Write a short summary of about 20 words or more' },
      { ok: skills.length >= 6, weight: 20, tip: 'List at least 6 relevant skills' },
      { ok: filled(d.education).length >= 1, weight: 15, tip: 'Add your education' },
      { ok: filled(d.projects).length + filled(d.experience).length >= 1, weight: 15, tip: 'Add a project or an internship / job' },
      { ok: /\d/.test(detailText), weight: 10, tip: 'Add numbers to your points (for example "improved speed by 30%")' },
      { ok: !!clean(d.link), weight: 5, tip: 'Add a LinkedIn, GitHub or portfolio link' }
    ];
    var score = checks.reduce(function (sum, c) { return sum + (c.ok ? c.weight : 0); }, 0);
    var label = score >= 90 ? 'Strong' : score >= 70 ? 'Good' : score >= 40 ? 'Getting there' : 'Just started';
    return { score: score, label: label, tips: checks.filter(function (c) { return !c.ok; }).map(function (c) { return c.tip; }) };
  }

  /* ---------- resume paper (live preview + print) ---------- */
  function linkHref(value) {
    var text = clean(value);
    if (!text) return '';
    var url = /^https?:\/\//i.test(text) ? text : 'https://' + text.replace(/^\/+/, '');
    try {
      var parsed = new URL(url);
      return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && /\./.test(parsed.hostname) ? parsed.href : '';
    } catch (error) { return ''; }
  }
  function bulletsHtml(text) {
    var items = splitLines(text);
    return items.length ? '<ul class="rs-bullets">' + items.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') + '</ul>' : '';
  }
  function row(left, right) {
    if (!clean(left) && !clean(right)) return '';
    return '<div class="rs-row"><strong>' + esc(left) + '</strong>' + (clean(right) ? '<span class="rs-date">' + esc(right) + '</span>' : '') + '</div>';
  }
  function subline(parts) {
    var text = parts.map(clean).filter(Boolean).join(' \u2022 ');
    return text ? '<div class="rs-sub">' + esc(text) + '</div>' : '';
  }

  function buildSections(d) {
    var skills = splitSkills(d.skills);
    var certs = splitLines(d.certifications);
    return {
      summary: clean(d.summary) ? '<p class="rs-text">' + esc(d.summary) + '</p>' : '',
      skills: skills.length ? '<ul class="rs-skills">' + skills.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '',
      education: filled(d.education).map(function (e) {
        return '<div class="rs-item">' + row(e.degree || e.school, e.year) + (e.degree ? subline([e.school, e.score]) : subline([e.score])) + '</div>';
      }).join(''),
      projects: filled(d.projects).map(function (p) {
        return '<div class="rs-item">' + row(p.name || 'Project', '') + subline([p.tech]) + bulletsHtml(p.details) + '</div>';
      }).join(''),
      experience: filled(d.experience).map(function (x) {
        return '<div class="rs-item">' + row(x.title || x.company, x.period) + (x.title ? subline([x.company]) : '') + bulletsHtml(x.details) + '</div>';
      }).join(''),
      certifications: certs.length ? '<ul class="rs-bullets">' + certs.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '',
      languages: clean(d.languages) ? '<p class="rs-text">' + esc(d.languages) + '</p>' : ''
    };
  }
  var HEADINGS = { summary: 'Summary', skills: 'Skills', education: 'Education', projects: 'Projects', experience: 'Experience', certifications: 'Certifications', languages: 'Languages' };
  function sectionOrder(d) {
    return d.level === 'fresher'
      ? ['summary', 'skills', 'education', 'projects', 'experience', 'certifications', 'languages']
      : ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages'];
  }
  function section(name, html) {
    return html ? '<section class="rs-section rs-sec-' + name + '"><h2>' + HEADINGS[name] + '</h2>' + html + '</section>' : '';
  }
  function contactItems(d) {
    var items = [];
    if (clean(d.email)) items.push(esc(d.email));
    if (clean(d.phone)) items.push(esc(d.phone));
    if (clean(d.location)) items.push(esc(d.location));
    if (clean(d.link)) {
      var href = linkHref(d.link);
      items.push(href ? '<a href="' + esc(href) + '">' + esc(clean(d.link).replace(/^https?:\/\//i, '')) + '</a>' : esc(d.link));
    }
    return items;
  }

  function resumeHtml(d) {
    var sections = buildSections(d);
    var order = sectionOrder(d);
    var name = clean(d.fullName) || 'Your Name';
    var role = clean(d.role);
    var contacts = contactItems(d);
    var style = ' style="--rs-accent:' + esc(d.accent) + '"';

    if (d.template === 'modern') {
      var sideOrder = ['skills', 'languages', 'certifications'];
      var mainOrder = order.filter(function (n) { return sideOrder.indexOf(n) < 0; });
      return '<div class="rs rs-modern"' + style + '>'
        + '<aside class="rs-side">'
        + (contacts.length ? '<section class="rs-section"><h2>Contact</h2><ul class="rs-contact-list">' + contacts.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></section>' : '')
        + sideOrder.map(function (n) { return section(n, sections[n]); }).join('')
        + '</aside>'
        + '<div class="rs-main"><header class="rs-head"><h1>' + esc(name) + '</h1>' + (role ? '<div class="rs-role">' + esc(role) + '</div>' : '') + '</header>'
        + mainOrder.map(function (n) { return section(n, sections[n]); }).join('')
        + '</div></div>';
    }

    var head = '<header class="rs-head"><h1>' + esc(name) + '</h1>' + (role ? '<div class="rs-role">' + esc(role) + '</div>' : '')
      + (contacts.length ? '<div class="rs-contact">' + contacts.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' : '') + '</header>';
    return '<div class="rs rs-' + esc(d.template) + '"' + style + '>' + head
      + '<div class="rs-body">' + order.map(function (n) { return section(n, sections[n]); }).join('') + '</div></div>';
  }

  /* ---------- resume to job matching ---------- */
  var ALIASES = {
    'js': 'javascript', 'es6': 'javascript', 'reactjs': 'react', 'react.js': 'react', 'react js': 'react',
    'node': 'node.js', 'nodejs': 'node.js', 'node js': 'node.js', 'ms excel': 'excel', 'microsoft excel': 'excel', 'advanced excel': 'excel',
    'powerbi': 'power bi', 'power-bi': 'power bi', 'ml': 'machine learning', 'dsa': 'data structures', 'data structure': 'data structures',
    'mysql': 'sql', 'postgresql': 'sql', 'postgres': 'sql', 'sql server': 'sql', 'ms sql': 'sql', 'plsql': 'sql',
    'html5': 'html', 'css3': 'css', 'amazon web services': 'aws', 'microsoft azure': 'azure',
    'microsoft office': 'ms office', 'ms word': 'ms office', 'customer support': 'support', 'customer service': 'support',
    'communication skills': 'communication', 'good communication': 'communication', 'lead generation': 'lead gen',
    'api': 'apis', 'rest api': 'apis', 'rest apis': 'apis', 'restful api': 'apis', 'search engine optimization': 'seo',
    'social media marketing': 'social media', 'ui/ux': 'ux', 'ux design': 'ux', 'user experience': 'ux',
    'cpp': 'c++', 'c plus plus': 'c++', 'problem-solving': 'problem solving', 'problem solving skills': 'problem solving',
    'quality assurance': 'quality', 'quality control': 'quality', 'scrum': 'agile', 'github': 'git', 'gitlab': 'git',
    'manual testing': 'testing', 'software testing': 'testing', 'automation testing': 'testing', 'android development': 'android',
    'wireframes': 'wireframing', 'salesforce': 'crm', 'autocad': 'autocad', 'figma': 'figma'
  };
  var STOP_WORDS = ['and', 'the', 'a', 'of', 'for', 'in', 'at', 'to', 'jr', 'sr', 'with'];

  function canon(value) {
    var key = clean(value).toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '');
    return ALIASES[key] || key;
  }
  function escapeRegex(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function variantsOf(skill) {
    var key = canon(skill);
    var list = [key];
    Object.keys(ALIASES).forEach(function (alias) { if (ALIASES[alias] === key && list.indexOf(alias) < 0) list.push(alias); });
    return list;
  }
  function mentionedIn(corpus, skill) {
    return variantsOf(skill).some(function (variant) {
      return new RegExp('(?:^|[^a-z0-9+#])' + escapeRegex(variant) + '(?![a-z0-9+#])').test(corpus);
    });
  }
  function words(text) {
    return String(text || '').toLowerCase().split(/[^a-z0-9+#]+/).filter(function (w) { return w && STOP_WORDS.indexOf(w) < 0; });
  }
  function sameWord(a, b) { return a === b || (a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5)); }
  function yearsRange(experience) {
    var nums = String(experience || '').match(/\d+/g) || ['0'];
    return { min: Number(nums[0]), max: Number(nums[nums.length - 1]) };
  }

  function matchJobs(d, limit) {
    if (typeof jobsData === 'undefined') return [];
    var explicit = {};
    splitSkills(d.skills).forEach(function (s) { explicit[canon(s)] = true; });
    var corpus = [d.skills, d.role, d.summary, d.certifications].concat(
      filled(d.projects).map(function (p) { return p.name + ' ' + p.tech + ' ' + p.details; }),
      filled(d.experience).map(function (x) { return x.title + ' ' + x.details; })
    ).join(' \n ').toLowerCase();
    var roleWords = words(d.role);
    var userYears = d.level === '3+' ? 4 : d.level === '1-3' ? 2 : 0;

    var results = jobsData.map(function (job) {
      var range = yearsRange(job.experience);
      if (range.min > userYears + 1) return null;

      var matched = [];
      var missing = [];
      var credit = 0;
      job.skills.forEach(function (skill) {
        if (explicit[canon(skill)]) { matched.push(skill); credit += 1; }
        else if (mentionedIn(corpus, skill)) { matched.push(skill); credit += 0.75; }
        else missing.push(skill);
      });
      var skillScore = job.skills.length ? credit / job.skills.length : 0;

      var titleWords = words(job.title);
      var roleScore = roleWords.length
        ? roleWords.filter(function (rw) { return titleWords.some(function (tw) { return sameWord(rw, tw); }); }).length / roleWords.length
        : 0;

      var levelScore = 1;
      if (userYears - range.max > 2) levelScore = 0.5;
      if (range.min > userYears) levelScore = 0.6;

      var total = Math.round(skillScore * 60 + roleScore * 25 + levelScore * 15);
      if (skillScore === 0 && roleScore === 0) return null;
      return { job: job, score: Math.min(total, 99), matched: matched, missing: missing };
    }).filter(Boolean);

    results.sort(function (a, b) { return b.score - a.score || a.job.id - b.job.id; });
    return results.filter(function (r) { return r.score >= 30; }).slice(0, limit || 6);
  }

  function matchLabel(score) { return score >= 75 ? 'Great match' : score >= 50 ? 'Good match' : 'Possible match'; }

  function renderMatches(container, options) {
    if (!container) return;
    var opts = options || {};
    var d = load();
    var hasSignal = splitSkills(d.skills).length || clean(d.role);
    if (!hasSignal) {
      container.innerHTML = '<div class="match-empty"><i class="fa-solid fa-wand-magic-sparkles"></i><div><strong>Add your target job title and skills to see matching jobs.</strong>'
        + (opts.link ? '<p class="mb-0"><a href="' + esc(opts.link) + '">Open the resume builder</a></p>' : '') + '</div></div>';
      return;
    }
    var matches = matchJobs(d, opts.limit || 6);
    if (!matches.length) {
      container.innerHTML = '<div class="match-empty"><i class="fa-solid fa-circle-info"></i><div><strong>No strong matches yet.</strong><p class="mb-0">Add more skills or try a different job title. You can also <a href="' + esc(getSitePath('jobs.html')) + '">browse all jobs</a>.</p></div></div>';
      return;
    }
    container.innerHTML = '<div class="match-list">' + matches.map(function (m) {
      var job = m.job;
      var tone = m.score >= 75 ? 'high' : m.score >= 50 ? 'mid' : 'low';
      return '<article class="match-card">'
        + renderCompanyLogo(job.company, job.industry)
        + '<div class="match-main">'
        + '<div class="company-name">' + esc(job.company) + '</div>'
        + '<h3 class="match-title">' + esc(job.title) + '</h3>'
        + '<div class="meta-line"><span><i class="fa-solid fa-location-dot"></i> ' + esc(job.location) + '</span><span><i class="fa-solid fa-clock"></i> ' + esc(job.experience) + '</span><span><i class="fa-solid fa-indian-rupee-sign"></i> ' + esc(job.salary) + '</span></div>'
        + '<div class="match-skills">'
        + m.matched.map(function (s) { return '<span class="ms-have"><i class="fa-solid fa-check"></i> ' + esc(s) + '</span>'; }).join('')
        + m.missing.map(function (s) { return '<span class="ms-miss">+ ' + esc(s) + '</span>'; }).join('')
        + '</div>'
        + (m.missing.length ? '<div class="field-hint">If you know ' + esc(m.missing.join(', ')) + ', add it to your skills to improve this match.</div>' : '')
        + '</div>'
        + '<div class="match-side"><div class="match-score match-' + tone + '"><strong>' + m.score + '%</strong><span>' + matchLabel(m.score) + '</span></div>'
        + '<a class="btn btn-outline-primary btn-sm" href="' + esc(getSitePath('job-details.html?id=' + job.id)) + '">View job</a></div>'
        + '</article>';
    }).join('') + '</div>';
    if (typeof bindCompanyLogoFallbacks === 'function') bindCompanyLogoFallbacks(container);
  }

  /* ---------- public API (used by the dashboard) ---------- */
  window.ApnaResume = { load: load, strength: strength, matchJobs: matchJobs, renderMatches: renderMatches, isEmpty: isEmpty };

  /* ---------- dashboard widgets ---------- */
  function setupDashboard() {
    var box = document.getElementById('dashboard-job-matches');
    if (box) renderMatches(box, { limit: 4, link: getSitePath('resume.html') });
    var status = document.getElementById('dashboard-resume-status');
    if (status) {
      var d = load();
      status.textContent = isEmpty(d) ? 'Not started' : strength(d).score >= 70 ? 'Ready' : 'Draft';
    }
  }

  /* ---------- builder page ---------- */
  function setupBuilder() {
    var form = document.getElementById('resume-form');
    var paper = document.getElementById('resume-preview');
    if (!form || !paper) return;

    var state = load();
    var layout = document.getElementById('rb-layout');
    var meter = document.getElementById('rb-meter');
    var printBtn = document.getElementById('print-resume');
    var timer = null;

    /* First visit: start with the name and email from the account, if the person is logged in. */
    if (!localStorage.getItem(KEY) && isEmpty(state) && typeof getLoggedUser === 'function') {
      var session = getLoggedUser();
      if (session) {
        if (session.name && session.role !== 'admin') state.fullName = session.name;
        if (session.email) state.email = session.email;
      }
    }

    function fillSimpleFields() {
      form.querySelectorAll('[data-field]').forEach(function (field) { field.value = state[field.dataset.field] || ''; });
    }

    function listField(listName, index, spec, value) {
      var id = 'f-' + listName + '-' + index + '-' + spec[0];
      var control = spec[3] === 'textarea'
        ? '<textarea id="' + id + '" class="form-control textarea rb-small" data-key="' + spec[0] + '" placeholder="' + esc(spec[2]) + '" maxlength="700">' + esc(value) + '</textarea>'
        : '<input id="' + id + '" class="form-control" data-key="' + spec[0] + '" placeholder="' + esc(spec[2]) + '" maxlength="120" value="' + esc(value) + '" />';
      return '<div class="field-group' + (spec[3] === 'textarea' ? ' full' : '') + '"><label for="' + id + '">' + esc(spec[1]) + '</label>' + control + '</div>';
    }

    function renderList(listName) {
      var box = document.getElementById(LIST_BOXES[listName]);
      if (!box) return;
      var config = LISTS[listName];
      var items = state[listName];
      if (!items.length) {
        box.innerHTML = '<p class="field-hint">Nothing added yet.</p>';
        return;
      }
      box.innerHTML = items.map(function (entry, index) {
        return '<div class="rb-entry" data-list="' + listName + '" data-index="' + index + '">'
          + '<div class="rb-entry-head"><strong>' + esc(config.title) + ' ' + (index + 1) + '</strong>'
          + '<button type="button" class="rb-remove" data-action="remove" data-list="' + listName + '" data-index="' + index + '" aria-label="Remove ' + esc(config.title) + ' ' + (index + 1) + '"><i class="fa-solid fa-trash-can"></i></button></div>'
          + '<div class="form-grid">' + config.fields.map(function (spec) { return listField(listName, index, spec, entry[spec[0]]); }).join('') + '</div></div>';
      }).join('');
    }
    function renderAllLists() { Object.keys(LISTS).forEach(renderList); }

    function renderTemplates() {
      document.getElementById('rb-templates').innerHTML = TEMPLATES.map(function (t) {
        var on = state.template === t.id;
        return '<button type="button" class="rb-tpl' + (on ? ' active' : '') + '" data-template="' + t.id + '" role="radio" aria-checked="' + on + '">'
          + '<span class="rb-thumb thumb-' + t.id + '" style="--rs-accent:' + esc(state.accent) + '"></span>'
          + '<span class="rb-tpl-name">' + t.name + '</span><small>' + t.note + '</small></button>';
      }).join('');
      document.getElementById('rb-colors').innerHTML = ACCENTS.map(function (a) {
        var on = state.accent === a.value;
        return '<button type="button" class="rb-color' + (on ? ' active' : '') + '" data-accent="' + a.value + '" style="background:' + a.value + '" role="radio" aria-checked="' + on + '" aria-label="' + a.name + '" title="' + a.name + '"></button>';
      }).join('');
    }

    function renderMeter() {
      var s = strength(state);
      var tone = s.score >= 70 ? 'high' : s.score >= 40 ? 'mid' : 'low';
      meter.innerHTML = '<div class="rb-meter-top"><strong>Resume strength: ' + s.label + '</strong><span>' + s.score + '%</span></div>'
        + '<div class="rb-bar" role="progressbar" aria-valuenow="' + s.score + '" aria-valuemin="0" aria-valuemax="100"><span class="rb-bar-' + tone + '" style="width:' + s.score + '%"></span></div>'
        + (s.tips.length ? '<ul class="rb-tips">' + s.tips.slice(0, 3).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="rb-tips-done mb-0">Great work. Your resume covers everything recruiters look for.</p>');
    }

    function renderPreview() {
      var empty = isEmpty(state);
      var shown = empty ? sanitize(Object.assign({}, SAMPLE, { template: state.template, accent: state.accent })) : state;
      paper.innerHTML = (empty ? '<div class="rb-sample-badge no-print">Sample preview. Start typing to replace it.</div>' : '') + resumeHtml(shown);
      paper.classList.toggle('is-sample', empty);
      paper.setAttribute('data-template', shown.template);
      printBtn.disabled = empty;
      printBtn.title = empty ? 'Fill in your details first' : '';
    }

    function renderMatchSection() { renderMatches(document.getElementById('resume-job-matches'), { limit: 6 }); }

    function commit(immediate) {
      renderPreview();
      renderMeter();
      clearTimeout(timer);
      var finish = function () { save(state); renderMatchSection(); };
      if (immediate) finish(); else timer = setTimeout(finish, 250);
    }

    /* typing in any field */
    form.addEventListener('input', function (event) {
      var target = event.target;
      if (target.dataset.field) {
        state[target.dataset.field] = target.value;
      } else if (target.dataset.key) {
        var box = target.closest('.rb-entry');
        if (!box) return;
        var entry = state[box.dataset.list][Number(box.dataset.index)];
        if (entry) entry[target.dataset.key] = target.value;
      } else return;
      commit(false);
    });
    form.addEventListener('change', function (event) {
      if (event.target.dataset.field === 'level') commit(true);
    });

    /* add / remove entries */
    form.addEventListener('click', function (event) {
      var button = event.target.closest('[data-action]');
      if (!button) return;
      var listName = button.dataset.list;
      if (!LISTS[listName]) return;
      if (button.dataset.action === 'add') {
        if (state[listName].length >= 10) return;
        var entry = {};
        LISTS[listName].fields.forEach(function (spec) { entry[spec[0]] = ''; });
        state[listName].push(entry);
        renderList(listName);
        var added = document.getElementById(LIST_BOXES[listName]).querySelector('.rb-entry:last-child input');
        if (added) added.focus();
      } else if (button.dataset.action === 'remove') {
        state[listName].splice(Number(button.dataset.index), 1);
        renderList(listName);
      }
      commit(true);
    });

    /* template, colour, tools */
    document.getElementById('rb-templates').addEventListener('click', function (event) {
      var button = event.target.closest('[data-template]');
      if (!button) return;
      state.template = button.dataset.template;
      renderTemplates();
      commit(true);
    });
    document.getElementById('rb-colors').addEventListener('click', function (event) {
      var button = event.target.closest('[data-accent]');
      if (!button) return;
      state.accent = button.dataset.accent;
      renderTemplates();
      commit(true);
    });
    document.getElementById('rb-sample').addEventListener('click', function () {
      if (!isEmpty(state) && !window.confirm('Replace what you typed with the sample resume?')) return;
      state = sanitize(Object.assign({}, SAMPLE, { template: state.template, accent: state.accent }));
      fillSimpleFields(); renderAllLists(); commit(true);
    });
    document.getElementById('rb-clear').addEventListener('click', function () {
      if (!isEmpty(state) && !window.confirm('Clear your whole resume? This cannot be undone')) return;
      state = Object.assign(blank(), { template: state.template, accent: state.accent });
      fillSimpleFields(); renderAllLists(); commit(true);
    });
    printBtn.addEventListener('click', function () { if (!printBtn.disabled) window.print(); });

    /* nicer PDF file name */
    var originalTitle = document.title;
    window.addEventListener('beforeprint', function () {
      var name = clean(state.fullName);
      if (name) document.title = name + ' - Resume';
    });
    window.addEventListener('afterprint', function () { document.title = originalTitle; });

    /* phones: switch between the form and the preview */
    document.querySelectorAll('.rb-tabs [data-view]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        layout.dataset.view = tab.dataset.view;
        document.querySelectorAll('.rb-tabs [data-view]').forEach(function (other) {
          var on = other === tab;
          other.classList.toggle('active', on);
          other.setAttribute('aria-selected', String(on));
        });
        if (tab.dataset.view === 'preview') window.scrollTo({ top: layout.offsetTop - 80, behavior: 'smooth' });
      });
    });

    fillSimpleFields();
    renderAllLists();
    renderTemplates();
    renderPreview();
    renderMeter();
    renderMatchSection();
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupBuilder();
    setupDashboard();
  });
})();
