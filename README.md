# Apna Job Dekho

## Page organization

- `admin/` contains the admin portal.
- `user/` contains user login, registration, dashboard, profile, subscription, and account pages. Dashboard, profile, account and subscription share one layout: `user/portal.css` + `user/portal.js` (sidebar, top bar, mobile drawer).
- Shared site pages, `app.js`, and `styles.css` remain at the project root.

Company records are stored in browser `localStorage` under `apnaCompanies` as structured JSON objects containing an ID, company name, industry, location, number of open roles, description, an optional HTTP/HTTPS direct application URL, and created/updated timestamps. The admin company form manages this URL, and user company views show an Apply link when one is saved.

A premium front-end job portal demo for students, freshers, and career seekers. The site includes a homepage, job search, company directory, resume builder, interview prep, subscription section, login/register pages, dashboard, and additional informational pages.

## Features

- Landing page with hero section, job categories, featured jobs, companies, internship section, subscription cards, testimonials, FAQ, and CTA
- Search and filter jobs by title, location, industry, and experience
- Company directory and detail views
- Resume builder with live preview and PDF/print support
- Interview question practice with rule-based feedback (Premium plan only)
- Subscription plans
- Login/register and dashboard demo flows using browser localStorage
- Separate `admin/` and `user/` folders for portal pages

## Navigation, access and search

- Main navbar (all public pages): Home, About Us, Explore Jobs, Companies, Resume Builder, Contact Us. Login and Register sit on the right; once signed in they change to Dashboard and Logout.
- `auth-guard.js` runs in the `<head>` of protected pages (`user/*` except login and register, `interview.html`, and `admin/index.html`). Visitors who are not logged in are sent to `user/login.html?next=...` and return to the page they wanted after logging in. The admin panel also needs the Admin account type.
- This guard is front-end only because the session is stored in `localStorage`. A real deployment must repeat the check on the server.
- Home search bar fields: job title/skills/company, location, and Fresher / Experienced. The jobs page reads the `q`, `location`, `category`, `type`, `experience` and `industry` URL parameters. Fresher means a 0-year minimum or an internship; everything else counts as experienced.
- Demo logins: `user@apnajobdekho.com` / `user123` and `admin@apnajobdekho.com` / `admin123`. Both can also log in with a mobile number: user `9229832623`, admin `9229832623` (same passwords).
- Login page has two methods: **Mobile number** (+91, 10 digits) or **Email**. Register asks for both, so either one works later. Forgot password accepts a mobile number or an email. Accounts are stored in `localStorage` (`apnaUsers`) with a `phone` field.

## Run locally

1. Open a terminal in this folder.
2. Run:
   ```bash
   npx serve -l 8000 .
   ```
3. Visit http://localhost:8000/

## Notes

- This is a front-end implementation designed for the project specification.
- Real backend authentication, database-backed admin panels, and payment processing are not implemented in this demo.
- Demo user data and application state are stored in browser localStorage for a standalone front-end experience.

## Resume builder, job matching and Premium lock

- `resume.html` + `resume.js` + `resume.css`: structured resume builder with 4 templates (Classic, Modern, Minimal, Executive), 6 accent colours, repeatable Education / Projects / Experience entries, a resume-strength meter, and "Download PDF" (browser print, A4). The draft is saved in `localStorage` under `apnaResumeV2`.
- Job suggestions: `resume.js` scores every job in `jobsData` against the resume's target job title (25%), skills (60%) and experience level (15%). Results show on the resume page and on `user/dashboard.html`. Skill aliases (for example "ReactJS" = "React", "MySQL" = "SQL") live in the `ALIASES` map.
- Companies: 36 companies are seeded. Visitors who already had the old 6 saved get the new ones merged in once (`apnaCompaniesSeedVersion`), and admin edits are kept. The open-role counts and the 21 sample jobs added for them are demo data, so replace them with real data before launch.
- Interview Prep is Premium only. `canUseInterviewPrep()` in `app.js` checks the logged-in user and `selectedPlan`; `interview.html` shows a locked screen otherwise. This is a front-end check only (like the rest of the demo). A real launch needs payment plus a server-side plan check.


## Visual layer (`enhance.css`)

`enhance.css` is loaded last on every public and user page and holds the footer, login/register layout and background, resume builder layout and resume paper formatting, About Us and Contact Us styles. Edit colours in its `:root` block (`--aj-*`). The footer HTML (CTA strip, social icons, link columns) is repeated on each page; the social links point to the platforms' home pages, so replace them with your real profiles. The Contact form saves messages in `localStorage` (`apnaContactMessages`) as a demo only; a real site must send them to a server or email service.


## User profile, dashboard and admin roles

- **Profile** (`user/profile.html`): the logged-in user sees their own details and can edit full name, mobile number (10 digits, +91), email and an optional career headline. Email and mobile must be unique across accounts. Saving updates the account in `apnaUsers` and the current session. Both admins and users can open it (admin topbar has a "My profile" link).
- **Account settings** (`user/account.html`): shows login details and lets the user change their password (current password required, minimum 6 characters).
- **Dashboard** (`user/dashboard.html`): welcome card with profile-completion bar, summary cards, quick actions, resume-matched jobs, next steps, companies and saved jobs. Fully responsive; on phones the sidebar becomes a slide-in menu.
- **Make admin** (`admin/index.html` -> *Users & Admins*): lists every registered account with search and role filter. An admin can **Make admin** or **Remove admin** for any other account (with a confirmation). Safeguards: you cannot remove your own admin access and the last admin cannot be removed. Role changes apply the next time that person opens a page (`auth-guard.js` and `syncSessionRole()` in `app.js` re-read the role from `apnaUsers`).
- Like the rest of this demo, this is stored in browser `localStorage` only. Real admin roles, passwords and profile data need a backend with server-side checks and hashed passwords.

## Interview Prep: Category, Subject and Branch

- `interview.html` has three separate dropdowns: **Category** (HR, Technical, Programming, Fresher), **Subject** (DBMS, Operating System, Computer Networks, Data Structures, OOP, Web Development, or All subjects) and **Branch** (Computer Science / IT, Electrical, Mechanical, Civil, Electronics, or All branches). The one changed last is active; the other two go back to "Select".
- Questions live in `questionBank` in `app.js`; Subject and Branch questions carry a `topic` field. Add a question with a new `topic` and it appears in its dropdown automatically.
- The whole page, including all three dropdowns, opens only for a Premium plan (or an admin). `setupInterviewPractice()` checks `canUseInterviewPrep()` on page open, on every question change and when the plan changes in another tab. Front-end check only, like the rest of the demo.
- Layout: three columns on tablet/desktop, stacked full-width on phones (block at the end of `enhance.css`).
