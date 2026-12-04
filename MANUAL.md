# Portfolio Website — Setup, Admin & Deployment Manual

This is a React (Vite) portfolio site with a built-in Admin Panel for editing
content — no coding required for day-to-day updates. This manual covers:

1. What you got / folder structure
2. Running the site on your computer
3. Using the Admin Panel (including image uploads)
4. Your projects — what's already loaded in
5. **How content updates actually reach your live visitors** (read this — it's the one non-obvious part)
6. Deploying the site online for free
7. Everyday content-update workflow
8. Troubleshooting & security notes

---

## 1. What you got

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── project-images/         # cover images and galleries for your projects
│   └── _redirects              # needed for Netlify routing
├── src/
│   ├── admin/                  # Admin Panel pages + image upload fields
│   ├── components/             # Header, Footer, cards, route guard
│   ├── context/ContentContext.jsx   # the "CMS" — all content lives here
│   ├── data/defaultContent.js  # the site's starting/default content (your projects)
│   ├── pages/                  # Home, Projects, Category, Project Detail, 404
│   ├── utils/storage.js        # localStorage + admin login helpers
│   ├── App.jsx                 # all routes
│   └── main.jsx                # entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json                 # needed for Vercel routing
└── MANUAL.md                   # this file
```

**Pages included:**
- Header & Footer (on every public page)
- Home page (hero, about, stats, skills, category grid, featured projects, CTA)
- Projects Category page (`/projects`) — Web Software, Mobile App, Web Design, UX/UI
- Category Detail page (`/projects/:category`) — all projects in that category
- Project Detail page (`/projects/:category/:project`) — full case study
- Admin Panel (`/admin`) — password-protected content editor

---

## 2. Running the site on your computer

### Install prerequisites (one-time)
1. Install **Node.js** (version 18 or newer) from https://nodejs.org — this also installs `npm`.
2. (Optional but recommended) Install **VS Code** from https://code.visualstudio.com to view/edit files.
3. (For deployment) Create a free **GitHub** account at https://github.com.

### Run the project
Open a terminal in the `portfolio` folder and run:

```bash
npm install
npm run dev
```

This starts a local server — open the URL it prints (usually `http://localhost:5173`) in your browser. The site auto-refreshes as you edit files.

To create an optimized production build (used for deployment):

```bash
npm run build
```

This outputs static files into a `dist/` folder — that folder is your entire website, ready to be hosted anywhere.

---

## 3. Using the Admin Panel

1. Go to `/admin` (e.g. `http://localhost:5173/admin`), or click the small **Admin** link in the site footer.
2. Log in with the default password: **`admin123`**
3. You'll see a dashboard with sections:
   - **Home Page** — hero text/image, about text, skills, stats, call-to-action
   - **Categories** — add/edit/delete project categories (Web Software, Mobile App, Web Design, UX/UI, or your own)
   - **Projects** — add/edit/delete individual projects: title, category, images, description, client, role, date, tools, live/repo links, gallery, and "featured" toggle
   - **Settings** — site name, logo text, contact info, social links, admin password, and backup/restore tools

Every change saves instantly as you click "Save changes."

**Change your admin password immediately:** go to Settings → "Change admin password" and set something only you know.

### Adding images — URL or upload from your device/gallery

Anywhere you can set an image (project cover, project gallery, category cover, home hero image), you get two ways to add it:

- **Paste an image URL** — if the image is already hosted somewhere (e.g. GitHub, Imgur, your own site).
- **Upload from device** — click "Upload from device" to pick a photo or screenshot straight from your computer's files or your phone's gallery/camera roll. The image is read directly in the browser and saved as part of your site content — no separate file server needed.

For project galleries, there's also an **"Upload from device (multiple)"** button to add several screenshots at once.

A couple of practical notes:
- Uploaded images are stored as embedded data, so very large photos (multiple MB) will bloat your saved content and slow the page down — the field will warn you if an upload is large. Compressing screenshots/photos to a reasonable size (under ~500KB, e.g. with [Squoosh](https://squoosh.app)) before uploading keeps things fast.
- Browser storage (localStorage) has a limit (typically 5–10MB total). If you're adding many high-res photos, prefer a hosted URL instead of uploading, or keep uploaded images small.
- Once you're happy with an uploaded image, remember it needs to go through the export/rebuild workflow in Section 7 to show up on your live site for other visitors, same as any other content change.

---

## 4. Your projects

I reviewed your project folders and pre-loaded them into the site as real portfolio entries (in `src/data/defaultContent.js`), organized into categories. Later passes through `Projects.zip`, `OrbitHR.zip`, and `report-automation.zip` added the enterprise builds below:

**Web Software**
- **Fire Asset** — fire-safety equipment inspection platform (QR-based tracking, web admin dashboard, mobile scanner app). Node.js/Express/PostgreSQL backend, React admin, React Native/Expo scanner.
- **Orbit HR** — multi-tenant HRMS with one NestJS API serving Next.js web, Expo mobile, and Tauri desktop clients; auth/SSO, attendance, leave, statutory payroll, recruitment, performance, and Socket.IO messaging, with CASL + PostgreSQL row-level security. NestJS / Prisma / PostgreSQL / Redis / BullMQ / Terraform.
- **Abhivyakti** — bilingual (Hindi/English) employee suggestion portal with voice-to-text input and an analytics admin dashboard. PHP/MySQL.
- **Staff GoodWork** — multi-unit overtime/payroll management portal with role-based access and CSV/PDF reporting. PHP/MySQL.
- **Visitor** — multi-branch visitor check-in/out system with photo capture and automated host email alerts. PHP/MySQL/PHPMailer.
- **Contractor Workforce** — contractor attendance, payroll and wage ERP with Excel attendance import, statutory deductions (PF/ESIC/PT/LWF), a staged payroll workflow, and 36-permission role access. React 19 / NestJS / PostgreSQL / Prisma.
- **DocCollect** — supplier document collection portal where vendors submit compliance certificates (ZDHC, RSL, GOTS, OEKO-TEX, MSDS, TDS, CAS) against a per-item checklist, with expiry tracking, CSV bulk upload, and Excel/ZIP exports. PHP 8 / MySQL.
- **LNJ Knowledge Sharing & Self-Learning Portal** — production rewrite of the group learning portal: public no-login catalogue plus a four-role admin hierarchy, scoped bulk upload, XLSX/CSV reports, and hardened session auth. React 19 / Fastify 5 / PostgreSQL.
- **ERP Report Automation** — budget/commitment, JV, lot-wise, yarn, and customer-master reports pulled from AS/400 (Infor M3) over ODBC into MySQL staging, with CSV export and scheduled email delivery. PHP 8 / ODBC / MySQL / Bootstrap 5.

**Mobile App**
- **Trade Mania** — trading & market-signals app with live charts, AI-assisted signals, and news. React Native/Expo/TypeScript.
- **Mahaveer Nav Yuvak Mandal** — community/NGO app covering membership, blood donation, events, and donations. React Native/Expo/TypeScript.

**UX/UI**
- **SocialHub** — a social media marketing analytics dashboard, taken from a Figma design to a fully coded React/TypeScript app.

**A few things worth doing yourself:**
- **Cover images:** since I couldn't run these apps in this environment (no internet access here, and several need a local database), I generated a distinct branded cover graphic for each project instead of a real screenshot. Swap these for actual screenshots of each app whenever you can — screenshots always sell a project better than an illustration. Use the image-upload feature in Section 3 to drop them in directly from your computer.
- **Client names & dates:** I marked most as "Independent Product" and estimated recent 2025/2026 dates since I didn't have real client names or completion dates from the code. Update these in the Projects admin to whatever's accurate.
- **Live/Repo links:** left blank — add a live demo URL and/or GitHub repo link for each project if you have (or want to make) one public.

---

## 5. How content updates reach your live visitors (important)

This site has **no server or database** — that's what makes it free to host. All
content lives in your browser's `localStorage` when you use the Admin Panel.

This means: **editing content in the Admin Panel only changes what you see in
your own browser.** It does **not** automatically update the live site for
other visitors, because there's no shared database in the middle.

To make your edits visible to everyone, use the **Export → replace default
content → rebuild → redeploy** workflow in Section 7. It takes two minutes and
becomes routine.

> **Want real-time editing with no rebuild step?** That requires a backend
> (e.g. a free Firebase/Supabase database). This is a bigger change — see
> the note at the end of Section 7 if you want this later. For a purely free,
> no-backend site, the workflow below is the standard approach and is exactly
> how most static portfolio/CMS-lite sites work.

---

## 6. Deploying the site online for free

You can use either **Vercel** or **Netlify** — both are free, both auto-deploy
whenever you push changes to GitHub. Steps are nearly identical.

### Step A — Put the project on GitHub
1. Go to https://github.com → **New repository** → name it (e.g. `my-portfolio`) → Create.
2. In your project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
   git push -u origin main
   ```

### Step B — Deploy with Vercel (recommended)
1. Go to https://vercel.com → sign up free with your GitHub account.
2. Click **Add New → Project**, select your `my-portfolio` repo.
3. Framework preset: Vercel auto-detects **Vite** — leave defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. In about a minute you'll get a live URL like
   `https://my-portfolio.vercel.app`.
5. Every future `git push` to `main` auto-redeploys the site.

### Step B (alternative) — Deploy with Netlify
1. Go to https://netlify.com → sign up free with GitHub.
2. Click **Add new site → Import an existing project**, choose your repo.
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy site**. You'll get a URL like `https://my-portfolio.netlify.app`.
5. The included `public/_redirects` file makes sure page refreshes and direct
   links (like `/projects/web-software`) work correctly.

### Step C — Custom domain (optional, still free hosting)
Both Vercel and Netlify let you attach your own domain name for free (you
only pay the domain registrar, e.g. ~$10–15/year at Namecheap or Google
Domains) — under **Project Settings → Domains**, follow their DNS
instructions.

### Alternative — GitHub Pages (also free)
If you prefer GitHub Pages: add `"homepage"` to `package.json`, install
`gh-pages` (`npm install gh-pages --save-dev`), add a `deploy` script
(`"deploy": "gh-pages -d dist"`), then run `npm run build && npm run deploy`.
GitHub Pages needs HashRouter instead of BrowserRouter for routing to work
reliably — ask if you'd like this variant set up.

---

## 7. Everyday content-update workflow

Once deployed, here's how you actually update your live site day to day:

1. Run the site locally: `npm run dev`
2. Go to `/admin`, log in, make your edits (new project, new category, edited
   text, uploaded images, etc.) — you'll see them reflected immediately in your local preview.
3. Go to **Settings → Export content (.json)** — this downloads a file with
   everything you just edited.
4. Open `src/data/defaultContent.js` and replace its contents with your
   exported JSON, keeping the line:
   ```js
   const defaultContent = { ...your exported JSON here... }
   export default defaultContent
   ```
5. Save the file, then:
   ```bash
   git add .
   git commit -m "Update site content"
   git push
   ```
6. Vercel/Netlify automatically rebuilds and redeploys — your changes go live
   for everyone in about a minute.

This keeps the site 100% free (no database costs) while still giving you a
proper visual editor instead of hand-editing code for every update.

**Backups:** Use Settings → Export regularly, and keep the JSON files
somewhere safe. Use Settings → Import to restore from a backup at any time.
Settings → Reset restores the factory-default demo content.

> **If you'd rather skip the export/rebuild step entirely:** that requires
> adding a real backend/database (still can be free-tier, e.g. Firebase
> Firestore or Supabase) so every visitor reads the same live data instead of
> localStorage. This is a solid next step once you're comfortable with the
> current setup — happy to help build that version when you're ready.

---

## 8. Troubleshooting & security notes

- **"Page not found" on refresh after deploying:** make sure `public/_redirects`
  (Netlify) or `vercel.json` (Vercel) made it into your deployed build — they
  tell the host to send all routes to `index.html` so React Router can take over.
- **Forgot admin password:** clear your browser's site data for your domain
  (Settings → clear cookies/site data), which resets it to the default
  `admin123`. This does not affect what's actually live, since production
  content only changes via the file-replace workflow above.
- **Security note:** the Admin Panel's password check happens entirely in the
  browser (there's no server to check it against). This is fine for
  preventing casual snooping/edits on your own device, but it is **not**
  strong security — anyone who inspects the site's code could bypass it. Since
  edits never touch your live site without you personally rebuilding and
  pushing them, this is a low-risk setup for a personal portfolio. Don't rely
  on it to gate anything sensitive.
- **Large uploaded images slowing things down:** if the site feels slow or
  `localStorage` starts throwing quota errors, check Settings → Export and
  look for very large embedded images — replace them with a hosted URL or a
  more compressed upload.
- **Still seeing old/placeholder projects after an update:** the site prefers
  whatever's saved in your browser over the bundled starter content, so an
  older cached version can shadow new starter content. This build auto-detects
  that and refreshes automatically — but if you're on an older copy of the
  site, go to Settings → "Reset to default content", or clear your browser's
  site data for the page and refresh.

---

Questions or want the Firebase-backed "live editing" version, GitHub Pages
variant, or real screenshots swapped in for the generated cover images? Just ask.
