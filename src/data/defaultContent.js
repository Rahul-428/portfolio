// This is the starting content for the site. Everything here can be edited
// from the Admin Panel once the site is running — you do not need to touch
// this file unless you want to change the factory-default "Reset" content.

const defaultContent = {
  // Bump this whenever defaultContent.js's projects/categories/etc change in
  // a way that should override what's already cached in a visitor's browser
  // (see src/utils/storage.js and ContentContext.jsx for how this is used).
  seedVersion: 3,

  site: {
    title: 'Aria Voss',
    tagline: 'Product Designer & Full-Stack Developer',
    logoText: 'AV.',
    email: 'hello@ariavoss.com',
    phone: '+1 (555) 012-4488',
    location: 'Bengaluru, India',
    resumeUrl: '',
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      behance: 'https://behance.net',
    },
    footerNote: 'Designed & built from scratch. Available for freelance work.',
  },

  home: {
    heroEyebrow: 'Portfolio — 2026',
    heroTitle: 'I build interfaces that earn their keep.',
    heroSubtitle:
      'A product designer and developer working across web software, mobile apps, and brand-led design systems. Selected work below.',
    heroImage:
      'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1600&auto=format&fit=crop',
    aboutHeading: 'About',
    aboutText:
      'I partner with startups and studios to design and ship products end to end — research, interface design, and the code that puts it in front of real users. My work sits at the intersection of craft and speed.',
    stats: [
      { label: 'Years experience', value: '8' },
      { label: 'Projects shipped', value: '46' },
      { label: 'Happy clients', value: '31' },
    ],
    skills: [
      'React',
      'React Native / Expo',
      'Node.js & Express',
      'PHP & MySQL',
      'PostgreSQL',
      'TypeScript',
      'Tailwind CSS',
      'REST APIs',
    ],
    ctaHeading: "Let's build something worth shipping.",
    ctaButtonLabel: 'Get in touch',
  },

  categories: [
    {
      id: 'cat-web-software',
      slug: 'web-software',
      name: 'Web Software',
      shortName: 'Web Software',
      description:
        'Full-stack web applications, dashboards, and internal tools built for scale and clarity.',
      coverImage:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'cat-mobile-app',
      slug: 'mobile-app',
      name: 'Mobile App',
      shortName: 'Mobile App',
      description:
        'Native and cross-platform mobile applications for iOS and Android.',
      coverImage:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'cat-web-design',
      slug: 'web-design',
      name: 'Web Design',
      shortName: 'Web Design',
      description:
        'Marketing sites, landing pages, and visual identities designed to convert and to last.',
      coverImage:
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'cat-ux-ui',
      slug: 'ux-ui',
      name: 'UX/UI',
      shortName: 'UX/UI',
      description:
        'Research-driven product design: flows, wireframes, prototypes, and design systems.',
      coverImage:
        'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=1200&auto=format&fit=crop',
    },
  ],

  projects: [
    {
      id: 'proj-fire-asset',
      slug: 'fire-asset-compliance-suite',
      title: 'Fire Asset — Fire Safety Compliance Suite',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/fire-asset-cover.svg',
      shortDescription:
        'A full-stack system for tracking fire-safety equipment inspections via QR codes, with a web admin dashboard and a mobile scanner app.',
      briefing:
        'Fire Asset is a full-stack fire-safety compliance platform that replaces paper-based extinguisher and hydrant inspection logs with a QR-code-driven workflow, spanning a web admin dashboard and a mobile scanner app. It covers the full lifecycle: registering assets, scheduling inspections, capturing field data (including offline), and producing audit-ready reports.',
      problemContext:
        "Organizations responsible for fire-safety equipment across multiple buildings typically track inspections on paper checklists or spreadsheets. Inspection due dates get missed, records are scattered across locations, and there's no single source of truth for auditors or facility managers to check compliance status at a glance.",
      targetUsers:
        'Facility managers and compliance officers who need visibility across every building and unit; field inspection technicians who physically check each asset; and auditors who need historical inspection records for regulatory compliance.',
      challenge:
        "The core challenge was building a system that works reliably in the field — often basements, stairwells, or areas with poor connectivity — while still giving management a real-time, accurate view back at the office. The mobile app had to function fully offline and sync safely afterward without creating duplicate or conflicting records, while the web dashboard needed to aggregate data across many buildings without turning into an unusable data dump.",
      solutionApproach:
        'I split the system into three coordinated pieces: a QR-code-based asset registry as the single identity for every physical item, an offline-first mobile scanner app for field data capture, and a web admin dashboard for oversight and reporting. Each asset is registered once and assigned a unique QR code; every subsequent inspection or service event logs against that code, building a permanent audit trail without re-entering asset details each time.',
      keyFeatures: [
        'QR code generation & scanning for every registered asset',
        'Offline-first inspection capture with automatic sync once back online',
        'Multi-level location hierarchy: organizations → buildings → units → assets',
        'Inspection & service history log per asset with photo attachments',
        'Real-time dashboard of asset status and overdue inspections',
        'Role-based access control with JWT authentication',
        'Scheduled reminder notifications for upcoming inspections',
        'Excel/PDF export for compliance reporting and audits',
        'Full audit log of every change made in the system',
      ],
      uxDecisions:
        "On mobile, I prioritized speed: scanning a code immediately surfaces that asset's history and drops the inspector into a short status form rather than a long checklist, since most inspections are routine passes. Offline actions are visually flagged as \"pending sync\" so field staff always know what hasn't reached the server yet. On the web dashboard, the landing view is built around exceptions — overdue and upcoming inspections surface first, with drill-down into individual buildings or assets rather than one long table.",
      frontendEngineering:
        'The admin web app is built with React + Vite, using TanStack Query to manage server state (caching, background refetching, optimistic updates against the Express API) and Zustand for lightweight local UI state. Recharts powers the dashboard visualizations, and Tailwind CSS drives a consistent design system across tables, forms, and charts. The mobile scanner app uses Expo camera APIs for QR scanning and a local-first data layer that queues inspection records while offline, retrying sync automatically on reconnect.',
      resultsImpact:
        "The result is a single system that replaces disconnected paper logs with one auditable record per asset, viewable in real time regardless of which building or technician logged it. I'm framing this in terms of what was actually built rather than invented metrics — a working, offline-capable, multi-tenant compliance system spanning a Node/Postgres backend, a React web app, and a React Native mobile app, architected so each piece can evolve independently.",
      client: 'Independent Product',
      date: '2026-05-01',
      role: 'Full-Stack Developer',
      tools: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'React', 'Vite', 'React Query', 'React Native', 'Expo', 'QR Codes'],
      skillsDemonstrated: [
        'Full-stack architecture (Node.js/Express API + PostgreSQL data modeling)',
        'Offline-first mobile data sync design',
        'REST API design with JWT authentication & role-based access',
        'React data-dashboard development (TanStack Query, Recharts)',
        'React Native / Expo camera & QR integration',
        'Relational schema design for multi-tenant, multi-location data',
        'Report generation (Excel/PDF export)',
      ],
      gallery: ['/project-images/fire-asset-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-abhivyakti',
      slug: 'abhivyakti-suggestion-portal',
      title: 'Abhivyakti — Employee Suggestion Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/abhivyakti-portal-cover.svg',
      shortDescription:
        'A bilingual (Hindi/English) employee suggestion-box portal with voice-to-text input and an analytics-driven admin dashboard.',
      briefing:
        'Abhivyakti ("expression" in Hindi) is a bilingual employee suggestion-box portal that lets staff submit ideas in Hindi or English — by typing or by speaking — and gives management role-scoped dashboards to track, categorize, and act on what comes in.',
      problemContext:
        "Many organizations claim to want employee feedback, but the actual submission channel (a paper box, a generic email address) is slow, untrackable, and easy to ignore. Employees more comfortable in Hindi, or more comfortable speaking than typing, are further discouraged from participating, and management has no structured way to see patterns across departments or over time.",
      targetUsers:
        'Frontline and office employees across departments who want to submit suggestions in their preferred language with minimal friction; Unit and Central Admins who triage submissions within their scope; and a Super Admin who needs an organization-wide view of volume, categories, and trends.',
      challenge:
        "The challenge was twofold: lower the barrier to submitting a suggestion as far as possible — language, typing ability, and attaching evidence should never be blockers — while giving admins enough structure and analytics to actually act on the volume of input rather than let it pile up unread.",
      solutionApproach:
        'I built a submission form supporting both Hindi and English with live voice-to-text transcription via the Web Speech API, so employees can dictate a suggestion instead of typing it. Image evidence can be dragged in from desktop or captured directly from a phone camera. On the admin side, a three-tier role model (Super Admin / Central Admin / Unit Admin) scopes what each admin sees, backed by dashboards with live counts, category breakdowns, and month-over-month trend charts.',
      keyFeatures: [
        'Bilingual submission form (Hindi & English)',
        'Voice-to-text suggestion input via the Web Speech API',
        'Drag-and-drop or mobile-camera image attachments',
        'Role-scoped dashboards: Super Admin, Central Admin, Unit Admin',
        'Live statistics and Chart.js visualizations by department and category',
        'Monthly trend analysis of suggestion volume',
        'Searchable, sortable, exportable suggestion tables (DataTables)',
        'CSRF-protected forms, bcrypt password hashing, and session timeouts',
      ],
      uxDecisions:
        "The submission flow is a single, short form rather than a multi-step wizard, to remove every possible excuse not to submit an idea. Voice input sits right next to the text field rather than behind a settings toggle, so it reads as an equally first-class way to respond rather than an accessibility afterthought. On the admin side, SweetAlert2 confirmation modals replace default browser alerts for a calmer feel on status-changing actions.",
      frontendEngineering:
        'Built on PHP 8 with Bootstrap 5 for a responsive layout, and JavaScript/jQuery driving the interactive pieces — live voice transcription, DataTables for sortable/searchable admin tables, and Chart.js for analytics. On the backend, every database interaction goes through PDO prepared statements, every form carries a CSRF token, and all user-submitted text is sanitized against XSS before storage or display.',
      resultsImpact:
        "The concrete outcome is a functioning suggestion pipeline: employees can submit an idea in under a minute in the language and input method they're most comfortable with, and admins get a structured, filterable view instead of an inbox of unread emails. This is a technical build I can walk through end to end, from the voice-input integration to the role-based reporting layer.",
      client: 'Independent Product',
      date: '2026-03-15',
      role: 'Full-Stack Developer',
      tools: ['PHP 8', 'MySQL', 'Bootstrap 5', 'JavaScript', 'Chart.js', 'DataTables', 'Web Speech API'],
      skillsDemonstrated: [
        'PHP/MySQL backend development with secure coding practices',
        'Web Speech API integration for real-time transcription',
        'Role-based access control design (3-tier admin hierarchy)',
        'Data visualization (Chart.js) and tabular UI (DataTables)',
        'Bilingual/localized UI design',
        'Security hardening: CSRF, prepared statements, password hashing, XSS sanitization',
      ],
      gallery: ['/project-images/abhivyakti-portal-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-staff-goodwork',
      slug: 'staff-goodwork-overtime-portal',
      title: 'Staff GoodWork — Overtime Management Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/staff-goodwork-cover.svg',
      shortDescription:
        'A multi-unit HR portal that automates overtime calculation, approvals, and payroll reporting for organizations with several branches.',
      briefing:
        'Staff GoodWork is an HR and payroll portal that automates overtime calculation and reporting for organizations running multiple business units, replacing manual spreadsheet-based OT tracking with a rule-based, auditable system.',
      problemContext:
        "Calculating overtime pay by hand across dozens or hundreds of employees, each with different monthly salaries, is repetitive and error-prone — a single wrong formula in a spreadsheet cell can mispay an entire unit for a month, with no clean audit trail of who approved what.",
      targetUsers:
        "HR and payroll administrators at the unit level who log and manage overtime for their own branch's employees; Central and Super Admins who need cross-unit visibility for payroll consolidation and policy control; and finance teams who consume the exported reports.",
      challenge:
        "The challenge was encoding a real payroll rule — converting a monthly salary into a daily rate, then an hourly rate, then an overtime rate, with a 4-hour minimum payable threshold — into a system unit-level staff can use correctly without understanding the underlying formula, while keeping each unit's data properly isolated from other branches.",
      solutionApproach:
        'I implemented the OT calculation as a single, centralized formula the portal applies automatically the moment overtime hours are logged, removing any chance of manual arithmetic error. Access is scoped through a three-tier role system — Unit Admins only see their own branch, while Central and Super Admins get aggregated, cross-unit visibility — so the same portal serves both day-to-day data entry and organization-wide oversight.',
      keyFeatures: [
        'Automatic overtime pay calculation from monthly salary',
        'Configurable daily → hourly → OT rate formula with minimum payable threshold',
        'Three-tier role-based access (Super Admin / Central Admin / Unit Admin)',
        'Unit-scoped data isolation for branch-level admins',
        'CSV bulk import for employee and overtime records',
        'Employee statement and monthly payroll exports (CSV/PDF)',
        'Full audit trail of overtime entries',
      ],
      uxDecisions:
        "Because this portal is used by HR staff who aren't necessarily technical, data entry screens stay close to how they already think about the job — enter hours worked, let the system handle the math — rather than exposing rate configuration on every screen. Bulk CSV import exists specifically so units migrating from spreadsheets aren't forced into painful one-by-one re-entry.",
      frontendEngineering:
        'Built with PHP and MySQL on the backend and a responsive, JavaScript-enhanced frontend, so it works comfortably on the lower-spec desktops and shared computers often found in HR back-offices, without depending on a heavy JS framework or a fast connection.',
      resultsImpact:
        "The portal turns a formula-and-spreadsheet-dependent monthly task into a consistent, rule-enforced process — every OT entry is calculated the same way, every time, with an exportable record for payroll and audit purposes. I'm presenting this as what was actually built (an automated, role-scoped OT engine with reporting) rather than claiming specific time or cost savings I can't verify.",
      client: 'Independent Product',
      date: '2026-06-01',
      role: 'Full-Stack Developer',
      tools: ['PHP', 'MySQL', 'JavaScript', 'CSV Import/Export'],
      skillsDemonstrated: [
        'PHP/MySQL application development',
        'Business-rule/formula implementation (payroll logic)',
        'Role-based access control across organizational hierarchy',
        'CSV import/export pipelines',
        'Report generation for non-technical end users',
      ],
      gallery: ['/project-images/staff-goodwork-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-visitor',
      slug: 'visitor-gate-management-system',
      title: 'Visitor — Multi-Branch Gate Management System',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/visitor-cover.svg',
      shortDescription:
        'A visitor check-in/check-out system with photo capture and automated host email notifications, deployed across several facility locations.',
      briefing:
        "Visitor is a multi-branch gate-management system that digitizes the front-desk visitor log — capturing entry/exit times and a photo for every visitor, and automatically emailing the host employee the moment their guest arrives.",
      problemContext:
        "Physical visitor logbooks are slow, illegible over time, provide no real security value since anyone can write anything, and give facility management no way to see who's on-site right now across multiple locations, let alone search historical visits.",
      targetUsers:
        "Front-desk and security staff who check visitors in and out; host employees who need to know the instant their visitor has arrived; and facility/security managers who need a live, searchable record of on-site visitors across every branch.",
      challenge:
        "The main challenge was making check-in fast enough that front-desk staff would actually use it consistently instead of falling back to a paper pad, while still capturing enough structured data (photo, host, purpose, department) to make the record genuinely useful — and doing this per branch, since each facility location needed its own host-notification routing.",
      solutionApproach:
        'I built a lightweight check-in form backed by structured master data (departments, designations, employees) so front-desk staff select from existing records rather than typing free text, plus a photo-capture step for identity verification. Each branch runs its own configured mail-routing script so host notification emails are sent from and routed correctly per location, with an admin dashboard aggregating today\'s visitors and historical logs with search.',
      keyFeatures: [
        'Visitor check-in/check-out with timestamped entry & exit logs',
        'Photo capture at check-in for identity record',
        'Automated host-employee email notification on arrival',
        'Per-branch mail routing for multi-location deployments',
        'Master data management: departments, designations, employees',
        'Searchable historical visitor log',
        'Facility inspection logging module',
      ],
      uxDecisions:
        "The check-in form is built around dropdowns and lookups (host, department, purpose) rather than free-text fields wherever possible, both to speed up entry for front-desk staff repeating this dozens of times a day and to keep the resulting data clean enough to actually search and report on later.",
      frontendEngineering:
        "Built with PHP and MySQL, using PHPMailer for reliable transactional email delivery and jQuery for the interactive front-desk UI. Multi-branch mail configuration is handled through separate, per-location mail scripts, keeping each facility's notification routing independent and easy to adjust without affecting other branches.",
      resultsImpact:
        "The system replaces an untrackable paper logbook with a structured, searchable digital record and near-instant host notification — a concrete operational improvement over the manual process, presented here as the working system it is rather than with an unverifiable adoption metric.",
      client: 'Independent Product',
      date: '2025-11-20',
      role: 'Full-Stack Developer',
      tools: ['PHP', 'MySQL', 'PHPMailer', 'jQuery'],
      skillsDemonstrated: [
        'PHP/MySQL system design for multi-location deployments',
        'Transactional email integration (PHPMailer)',
        'Master-data-driven form design',
        'Front-desk / operational UX for non-technical daily users',
      ],
      gallery: ['/project-images/visitor-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-trade-mania',
      slug: 'trade-mania',
      title: 'Trade Mania — Trading & Market Signals App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/trade-mania-cover.svg',
      shortDescription:
        'A cross-platform mobile app for tracking markets, with live charts, AI-assisted trade signals, and financial news.',
      briefing:
        'Trade Mania is a cross-platform mobile app for retail traders, bringing live market charts, AI-assisted trade signals, curated financial news, and price alerts together in a single mobile-first experience.',
      problemContext:
        'Retail traders typically juggle several separate apps — one for charts, one for news, a broker app for trading, maybe a messaging channel for "signals" — with no single place tying price action, news context, and alerts together on their phone.',
      targetUsers:
        'Retail/self-directed traders who want to monitor markets and receive actionable signals from their phone, particularly those who want AI-assisted analysis rather than manually parsing raw charts themselves.',
      challenge:
        'The challenge was structuring an app that could plug in several quite different data sources — live price feeds, an AI signals engine, a news feed, and push notifications — without those integrations complicating the UI layer, while keeping the app responsive on real devices.',
      solutionApproach:
        'I separated the app into a clean services layer (market data, news, AI signals, notifications) sitting behind the screens, so each data source can be swapped, mocked, or upgraded independently of the UI. Expo Router gives the app file-based, predictable navigation, and a Zustand store holds shared app state (auth, watchlist, alerts) without the boilerplate of a heavier state-management library.',
      keyFeatures: [
        'Live market price charts (React Native Chart Kit)',
        'AI-assisted trade signal feed',
        'Curated market news feed',
        'Push notifications for price alerts (Expo Notifications)',
        'OTP-based mobile authentication & onboarding',
        'Watchlist and portfolio-style tracking',
      ],
      uxDecisions:
        'Trading apps live or die on how fast a user gets from "open the app" to "see what matters right now," so the app opens straight into the market overview rather than a marketing splash, with charts and signals above the fold. Push notifications are used deliberately for price alerts specifically, rather than general engagement nudges, to keep the app feeling like a utility rather than a distraction.',
      frontendEngineering:
        'Built with React Native and Expo, styled with NativeWind (Tailwind utility classes for React Native) for a consistent, quickly-iterable design system across screens, and written in TypeScript throughout for type-safe data models shared between the services layer and the UI.',
      resultsImpact:
        'The result is a working, modular trading-app shell with a real services architecture rather than a single-screen prototype — charts, signals, news, and notifications all wired into shared state and navigation, ready to connect to production data providers.',
      client: 'Independent Product',
      date: '2026-04-10',
      role: 'Mobile App Developer',
      tools: ['React Native', 'Expo', 'TypeScript', 'NativeWind', 'Zustand', 'Expo Notifications'],
      skillsDemonstrated: [
        'React Native / Expo mobile app architecture',
        'TypeScript application development',
        'State management with Zustand',
        'Push notification integration',
        'Services-layer / API-abstraction design',
        'Financial/data-heavy UI design (charts, feeds, alerts)',
      ],
      gallery: ['/project-images/trade-mania-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-nav-yuvak-mandal',
      slug: 'mahaveer-nav-yuvak-mandal',
      title: 'Mahaveer Nav Yuvak Mandal — Community App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/nav-yuvak-mandal-cover.svg',
      shortDescription:
        'A community and social-welfare app for an NGO, covering membership, blood donation drives, events, and donations.',
      briefing:
        'A community app built for the Mahaveer Nav Yuvak Mandal organization, giving members one place to register, follow events, coordinate blood-donation drives, and contribute to donation campaigns from their phone.',
      problemContext:
        "Community and welfare organizations like this typically coordinate members, events, and donation drives through messaging groups and word of mouth — effective for a while, but hard to search, easy for new members to miss, and with no structured record of who's donated, registered, or attended.",
      targetUsers:
        'Existing and prospective members of the organization who want to register, see upcoming events, and participate in blood-donation or donation drives; and organizers who need a channel to publish events and drives to the full membership.',
      challenge:
        'The challenge was building something that felt warm and community-appropriate rather than corporate, while still handling the practical mechanics — OTP login, a real registration form, a multi-section dashboard — cleanly enough to feel like a genuine app rather than a rushed community project.',
      solutionApproach:
        'I designed an onboarding sequence — animated splash, swipeable intro screens, then OTP-based mobile login — that eases new members in before asking them to fill out a full registration form. From there, a bottom-tab dashboard (Home, Blood, Events, Donations, Profile) keeps every core activity one tap away, built from a shared set of reusable form and card components so new sections can be added without redesigning the app.',
      keyFeatures: [
        'Animated splash screen & swipeable onboarding',
        'OTP-based mobile authentication',
        'Scrollable membership registration form',
        'Blood donation drive coordination',
        'Events listing and participation',
        'Donation campaign contributions',
        'Bottom-tab dashboard: Home, Blood, Events, Donations, Profile',
      ],
      uxDecisions:
        "The visual theme leans warm — tones reflecting the community's identity — rather than a generic tech-app palette, and the registration form is intentionally a single, scrollable flow instead of a multi-step wizard; for a volunteer-run organization's membership base, minimizing screens to get through mattered more than enforcing strict step validation.",
      frontendEngineering:
        "Built with React Native, Expo, and TypeScript, using React Navigation for the tab and stack navigation structure, with a component library of reusable forms and cards designed so the organization's future feature requests can reuse existing pieces rather than one-off screens.",
      resultsImpact:
        'The app gives the organization a single, structured channel for membership and drive coordination in place of ad hoc messaging — a concrete piece of infrastructure for a volunteer organization, delivered as a real, installable mobile app rather than a mockup.',
      client: 'Mahaveer Nav Yuvak Mandal',
      date: '2026-01-20',
      role: 'Mobile App Developer',
      tools: ['React Native', 'Expo', 'TypeScript', 'React Navigation'],
      skillsDemonstrated: [
        'React Native / Expo app development for community/NGO use cases',
        'OTP authentication flow implementation',
        'Reusable component library design',
        'React Navigation (tab & stack navigators)',
        'Designing for non-technical, volunteer-run organizations',
      ],
      gallery: ['/project-images/nav-yuvak-mandal-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-socialhub',
      slug: 'socialhub-analytics-dashboard',
      title: 'SocialHub — Social Media Marketing Dashboard',
      categoryId: 'cat-ux-ui',
      coverImage: '/project-images/socialhub-cover.svg',
      shortDescription:
        'A social media analytics and scheduling dashboard, taken from Figma design to a fully coded React application.',
      briefing:
        'SocialHub is a social media marketing analytics dashboard, taken from an existing Figma design system all the way through to a fully coded, componentized React + TypeScript application.',
      problemContext:
        'Social media teams typically check performance across several separate native platform dashboards, making it hard to see cross-platform trends, plan a content calendar in one place, or hand a single clean report to stakeholders.',
      targetUsers:
        'Social media managers and marketing teams who need a single dashboard to review engagement and growth, plan scheduled content, understand their audience, and export reports for stakeholders.',
      challenge:
        'The challenge here was specifically design-to-code fidelity: taking a detailed, already-designed Figma system — with its own spacing, type scale, chart styles, and calendar interactions — and reproducing it faithfully as a real, responsive, componentized codebase rather than an approximation.',
      solutionApproach:
        'I translated the Figma design tokens (color, spacing, typography) directly into a Tailwind CSS configuration so the coded app matches the design system rather than drifting from it, then built out each page as its own route — Overview, Analytics, Audience, Posts, Calendar, Messages, Reports, Settings — with shared chart and card components reused across pages for visual and behavioral consistency.',
      keyFeatures: [
        'Engagement & growth analytics charts (Recharts)',
        'Platform-by-platform performance breakdowns',
        'Content calendar for scheduled posts',
        'Activity feed',
        'Audience insights',
        'Exportable reports',
        'Full page-level routing: Overview, Analytics, Audience, Posts, Calendar, Messages, Reports, Settings',
      ],
      uxDecisions:
        'Every chart and card follows the same visual language established in the source Figma file, so switching between Analytics, Audience, and Reports feels like one coherent product rather than a set of separately-built screens. Component boundaries stay close to the design system\'s own components (cards, chart containers, list items) so future design updates map cleanly onto specific code components instead of requiring a rewrite.',
      frontendEngineering:
        'Built with React, TypeScript, and Vite for a fast dev/build loop, Tailwind CSS for styling matched to the Figma tokens, and Recharts for the data visualizations — all organized into clean, reusable components so each dashboard page composes from the same underlying building blocks.',
      resultsImpact:
        'The concrete deliverable is a fully working, responsive implementation of a previously design-only Figma system — proof of taking a product from visual design through to a real, running codebase without losing design fidelity along the way.',
      client: 'Independent Product',
      date: '2026-02-05',
      role: 'UI Developer (Design-to-Code)',
      tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
      skillsDemonstrated: [
        'Design-to-code translation (Figma → React/Tailwind)',
        'React + TypeScript application architecture',
        'Design system / component library implementation',
        'Data visualization (Recharts)',
        'Dashboard/analytics UI design',
      ],
      gallery: ['/project-images/socialhub-cover.svg'],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
  ],
}

export default defaultContent
