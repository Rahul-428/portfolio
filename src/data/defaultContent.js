// This is the starting content for the site. Everything here can be edited
// from the Admin Panel once the site is running — you do not need to touch
// this file unless you want to change the factory-default "Reset" content.

const defaultContent = {
  // Bump this whenever defaultContent.js's projects/categories/etc change in
  // a way that should override what's already cached in a visitor's browser
  // (see src/utils/storage.js and ContentContext.jsx for how this is used).
  seedVersion: 23,

  site: {
    title: 'Rahul Mathur',
    tagline: 'Full-Stack Developer & Project Manager',
    logoText: 'RM.',
    email: 'rahulmathur04rm@gmail.com',
    phone: '+91 89495 76772',
    location: 'Bhilwara, Rajasthan',
    resumeUrl: '',
    social: {
      github: 'https://github.com/Rahul-428',
      linkedin: 'https://www.linkedin.com/in/rahul-mathur-a38349217',
      behance: 'https://www.behance.net/rahulmathur17/',
    },
    footerNote: 'Designed & built from scratch. Available for freelance work.',
  },

  home: {
    heroEyebrow: 'Portfolio — 2026',
    heroTitle: 'I build software that solves real problems.',
    heroSubtitle:
      'A full-stack developer and project manager who takes products from requirements and design through build, release and support — enterprise web platforms, APIs, HR and payroll systems, and cross-platform mobile apps. Selected work below.',
    heroImage:
      'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1600&auto=format&fit=crop',
    aboutHeading: 'About',
    aboutText:
      'Full-Stack Developer and Project Manager with 4+ years of experience delivering web platforms, APIs and mobile applications. Works end-to-end — requirements, scoping, UI design, architecture, frontend and backend development, database design, testing, deployment and production support — and leads delivery across phased roadmaps, stakeholder reviews and release planning. Deep in the TypeScript ecosystem (React 19, Next.js, React Native/Expo, TanStack, Tailwind) and Node.js backends (NestJS, Fastify, Express) over PostgreSQL/Prisma, with equal strength in PHP 8/MySQL. Built multi-tenant HR and payroll systems, workforce and compliance platforms, ERP reporting automation, visitor and document management, and community apps. Experienced with Google Play publishing, cPanel/hPanel/FTP and Docker deployment, payment gateways, REST APIs, SSO, granular RBAC, audit logging, reporting, and cross-platform design systems.',
    stats: [
      { label: 'Projects shipped', value: '27+' },
      { label: 'Technologies used', value: '30+' },
      { label: 'Domains covered', value: '15+' },
    ],
    skills: [
      'React & Next.js',
      'TypeScript',
      'React Native / Expo',
      'NestJS & Node.js',
      'PostgreSQL & Prisma',
      'PHP & MySQL',
      'Docker & CI/CD',
      'Project Management',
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
      coverImage: '/project-images/fire-asset/screenshot-1.png',
      shortDescription:
      'A three-part enterprise fire-safety compliance platform: a Node.js/Express/PostgreSQL REST API, a React/Vite admin dashboard with real-time exception surfacing, and a React Native/Expo offline-first mobile scanner app — all tied together by QR-code asset identity, JWT role-based access, automatic background sync, and PDF/Excel audit exports.',
      briefing:
        'Fire Asset is a multi-component fire-safety compliance platform that replaces paper extinguisher and hydrant inspection logs with a QR-code-driven workflow spanning a Node.js/PostgreSQL backend API, a React web admin dashboard, and a React Native mobile scanner app. It covers the full asset lifecycle: registration, scheduled inspections, offline field capture, automatic sync, and audit-ready PDF/Excel exports.',
      problemContext:
        "Organizations responsible for fire-safety equipment across multiple buildings typically track inspections on paper checklists or spreadsheets. Inspection due dates get missed, records are scattered across locations, and there's no single source of truth for auditors or facility managers to check compliance status at a glance. When an audit arrives, reconstructing a clean history from paper logs and email threads is slow and error-prone.",
      targetUsers:
        'Facility managers and compliance officers who need visibility across every building and unit; field inspection technicians who physically check each asset in basements, stairwells, and service areas with poor connectivity; and auditors who need reliable, timestamped historical inspection records for regulatory compliance.',
      challenge:
        "The core challenge was building a system that works reliably in the field — often areas with poor or no connectivity — while still giving management a real-time, accurate view back at the office. The mobile app had to function fully offline and sync safely afterward without creating duplicate or conflicting records. On the web side, the dashboard needed to surface exceptions (overdue assets, upcoming inspections) rather than burying them in a raw data table.",
      solutionApproach:
        'The system is split into three coordinated pieces: a QR-code-based asset registry as the single identity for every physical item, an offline-first React Native scanner app for field data capture, and a React web admin dashboard for oversight and reporting. Each asset is registered once and assigned a unique QR code; every inspection or service event logs against that code, building a permanent audit trail without re-entering asset details. The Express/PostgreSQL backend uses Sequelize migrations, JWT access/refresh tokens, and a scope service that filters rows by unit for role-based data isolation.',
      keyFeatures: [
        'QR code generation & scanning for every registered asset (one code, permanent identity)',
        'Offline-first mobile inspection capture with automatic background sync on reconnect',
        'Multi-level location hierarchy: organization → unit → building → location → individual asset',
        'Inspection & service history log per asset with photo attachments',
        'Real-time web dashboard surfacing overdue and upcoming inspections as exceptions, not buried in tables',
        'Role-based access control with JWT authentication (field tech / facility manager / super admin)',
        'Scheduled push notifications for upcoming inspection due dates',
        'PDF and Excel export for compliance reports and audits',
        'Full audit log of every record change with actor, timestamp, and before/after values',
        'Swagger/OpenAPI documentation for the full backend API',
      ],
      uxDecisions:
        "On mobile, the priority is speed: scanning a QR code immediately surfaces that asset's last inspection status and drops the technician into a short status form, not a long checklist — most inspections are routine passes. Offline-queued actions are visually flagged as 'pending sync' so field staff always know what hasn't reached the server. On the web dashboard, the landing view is built around exceptions: overdue and upcoming inspections surface immediately, with drill-down into buildings or individual assets rather than one long flat table.",
      frontendEngineering:
        'The web admin is built with React + Vite, using TanStack Query for server-state management (caching, background refetch, optimistic updates) and Zustand for UI-local state. Recharts powers dashboard visualizations. The mobile scanner uses Expo camera APIs for QR reading and a local-first data layer that queues inspection records while offline, retrying sync automatically on reconnect. The backend is Express 5 + Sequelize + PostgreSQL, following a custom migration runner convention (numbered *.migration.js files executed on startup) instead of sequelize-cli, with rate limiting, Helmet, and CORS locked to the configured origin.',
      resultsImpact:
        'The result is a single system replacing disconnected paper logs with one auditable record per asset, viewable in real time regardless of which building or technician logged it — an offline-capable, multi-tenant compliance platform spanning three separate codebases (Node/PostgreSQL API, React web, React Native mobile) architected so each piece can evolve independently.',
      client: 'Rswm Ltd.',
      date: '2026-05-01',
      role: 'Full-Stack Developer',
      tools: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'React', 'Vite', 'TanStack Query', 'Recharts', 'Zustand', 'React Native', 'Expo', 'JWT', 'QR Codes', 'Swagger'],
      skillsDemonstrated: [
        'Full-stack architecture: Node.js/Express REST API + PostgreSQL data modeling',
        'Offline-first mobile data sync design (queue-and-retry pattern)',
        'JWT authentication with access/refresh token rotation',
        'Role-based access control with unit-scoped data isolation',
        'React data-dashboard development (TanStack Query, Recharts)',
        'React Native / Expo camera & QR integration',
        'Relational schema design for multi-tenant, multi-location systems',
        'PDF and Excel report generation',
        'API documentation with Swagger/OpenAPI',
      ],
      gallery: [
        '/project-images/fire-asset/screenshot-1.png',
        '/project-images/fire-asset/screenshot-2.png',
        '/project-images/fire-asset/screenshot-3.png',
        '/project-images/fire-asset/screenshot-4.png',
        '/project-images/fire-asset/screenshot-5.png',
        '/project-images/fire-asset/screenshot-6.png',
        '/project-images/fire-asset/screenshot-7.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/fire-asset/web-admin/login',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-learning-portal',
      slug: 'knowledge-sharing-learning-portal',
      title: 'LNJ Knowledge Sharing & Self-Learning Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/learning/screenshot-1.png',
      shortDescription:
        'Production rewrite of the LNJ Bhilwara / RSWM self-learning portal: a React 19 + TanStack frontend on a Fastify 5 + PostgreSQL 18 backend, with a public no-login knowledge catalogue, a four-role admin hierarchy and permission matrix, scoped resource and bulk upload, XLSX/CSV reporting, a database-backed email outbox, audit logging, and hardened session auth (opaque tokens hashed at rest, HttpOnly cookies, scrypt, rate limiting).',
      briefing:
        'The Knowledge Sharing & Self-Learning Portal is a production rewrite of a legacy PHP learning portal for LNJ Bhilwara Group. Employees browse and search a public catalogue of learning resources without logging in; administrators upload and organize resources for their scope; and a four-tier role hierarchy governs who can upload, moderate, report, and administer. The rewrite modernized the stack while tightening security, permissions, and auditability.',
      problemContext:
        'The legacy portal was difficult to maintain, its access rules were coarse, and day-to-day administration was slow: uploading a batch of resources meant one file at a time, reports were ad hoc, and there was no dependable audit trail of who changed what. Employees also faced a login wall just to see what learning content existed, which suppressed usage.',
      targetUsers:
        'All employees who want to discover learning resources quickly without an account; unit admins who maintain their unit\'s catalogue; central admins who report across units; and superadmins who manage users, permissions, and system configuration.',
      challenge:
        'The rewrite had to preserve the working behaviour of a legacy system while replacing its foundation — and do so with genuinely stronger security rather than a reskin. That meant designing session authentication from scratch (opaque tokens stored hashed, HttpOnly cookies), a permission matrix that actually scopes data by unit, reliable bulk uploads with validation, Excel/CSV report exports, and an email delivery path that does not silently lose notifications — all on raw SQL without an ORM.',
      solutionApproach:
        'The frontend is React 19 with Vite 7, TanStack Router / Query / Table, React Hook Form + Zod validation, Tailwind CSS, shadcn/ui, and Recharts for usage analytics. The backend is Fastify 5 with @fastify/cookie, @fastify/multipart, and @fastify/rate-limit, logging through Pino, on PostgreSQL 18 using parameterised raw SQL and a small custom migration runner. Authentication uses opaque session tokens whose SHA-256 hashes are stored server-side and delivered in HttpOnly cookies, with scrypt password hashing, login throttling, and account lockout. Email is queued through a database outbox with Nodemailer, and a self-healing schema check keeps the database consistent on deploy.',
      keyFeatures: [
        'Public knowledge catalogue with search and filters — no login required to browse',
        'Four-role hierarchy: Super Admin / Central Admin / Unit Admin / User with a permission matrix',
        'Role-scoped dashboards (User / Unit Admin / Central Admin) with category and file-type breakdowns',
        'User administration with temporary passwords that must be changed at first sign-in',
        'Approval queue: unit admins preview, approve, or reject submissions with feedback',
        'Scoped resource upload and Excel-driven bulk upload with validation',
        'Scoped reports with XLSX and CSV export (ExcelJS)',
        'Email routing through a database-backed outbox for reliable delivery',
        'Audit log of administrative actions',
        'Hardened authentication: opaque session tokens (hashed at rest) in HttpOnly cookies, scrypt hashing, rate limiting, and account lockout',
        'Self-healing schema and custom migration runner on parameterised raw SQL',
        'Usage analytics with Recharts',
        'Responsive, accessible UI built on shadcn/ui and Tailwind',
      ],
      uxDecisions:
        'The biggest UX decision was removing the login wall from discovery: anyone can open the catalogue, search, and filter, and authentication is only required to upload or administer. That matches how employees actually look for learning material and turns the portal into something usable in a lunch break. Admin screens are organized by role scope, and bulk upload validates the sheet and previews problems before anything is committed, so a bad spreadsheet cannot half-import.',
      frontendEngineering:
        'React 19 with TypeScript, Vite 7, TanStack Router for typed routes, TanStack Query for server state, TanStack Table for sortable/paginated admin lists, React Hook Form with Zod for validated forms, and Tailwind CSS with shadcn/ui for the design system. Fastify 5 serves a typed REST API with cookie sessions, multipart uploads, rate limiting, and structured Pino logging. PostgreSQL 18 is accessed through parameterised raw SQL (no ORM) with a hand-rolled migration runner; passwords use scrypt; session tokens are random, stored only as SHA-256 hashes, and carried in HttpOnly cookies. ExcelJS generates exports and Nodemailer delivers mail from a DB outbox.',
      resultsImpact:
        'The portal now runs as a modern single-page application on a hardened backend at apps.lnjbhilwara.com/learning: employees browse a fast public catalogue, administrators manage scoped content and bulk uploads, reports export cleanly to Excel/CSV, and every administrative action is auditable. It is a full replacement of the legacy PHP portal rather than a patch on top of it.',
      client: 'LNJ Bhilwara / Rswm Ltd.',
      date: '2026-11-28',
      role: 'Full-Stack Developer',
      tools: ['React 19', 'TypeScript', 'Vite', 'TanStack Router', 'TanStack Query', 'TanStack Table', 'React Hook Form', 'Zod', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'Fastify 5', 'PostgreSQL', 'ExcelJS', 'Nodemailer'],
      skillsDemonstrated: [
        'Production rewrite of a legacy system (PHP → React + Fastify)',
        'Secure session authentication: opaque tokens hashed at rest, HttpOnly cookies, scrypt, rate limiting',
        'Four-tier role and permission matrix with unit-scoped data isolation',
        'Raw parameterised SQL and a custom migration runner on PostgreSQL',
        'Bulk upload validation and Excel/CSV report generation (ExcelJS)',
        'Reliable transactional email via a database outbox and Nodemailer',
        'Typed SPA architecture with TanStack Router/Query/Table and Zod forms',
        'Audit logging and administrative action tracking',
      ],
      gallery: [
        '/project-images/learning/screenshot-1.png',
        '/project-images/learning/screenshot-2.png',
        '/project-images/learning/screenshot-3.png',
        '/project-images/learning/screenshot-4.png',
        '/project-images/learning/screenshot-5.png',
        '/project-images/learning/screenshot-6.png',
        '/project-images/learning/screenshot-7.png',
        '/project-images/learning/screenshot-8.png',
        '/project-images/learning/screenshot-9.png',
        '/project-images/learning/screenshot-10.png',
        '/project-images/learning/screenshot-11.png',
        '/project-images/learning/screenshot-12.png',
        '/project-images/learning/screenshot-13.png',
        '/project-images/learning/screenshot-14.png',
        '/project-images/learning/screenshot-15.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/learning/',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-fire-asset-mobile',
      slug: 'fire-asset-mobile-scanner',
      title: 'Fire Asset — Mobile Scanner App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/fire-asset-mobile/screenshot-1.jpg',
      shortDescription:
        'The React Native / Expo field-technician app for the Fire Asset compliance platform — QR scanning, offline-first inspection capture, service logging, and automatic sync when connectivity returns.',
      briefing:
        'The Fire Asset Mobile Scanner is the field-facing component of the Fire Asset enterprise compliance platform. Built with React Native and Expo, it gives inspection technicians a fast, offline-capable workflow: scan an asset QR code, view its last inspection status, log a new inspection or service event, attach photos, and queue records for sync — all without needing live connectivity in basements, stairwells, or service areas.',
      problemContext:
        'Fire-safety inspections happen in areas with poor or no connectivity. Technicians need an app that works fully offline, captures structured inspection data quickly (not a long form), and syncs reliably when they return to coverage — without creating duplicates.',
      targetUsers:
        'Field inspection technicians who physically check fire extinguishers, hydrants, and safety equipment across buildings and units; and facility managers who monitor sync status and inspection progress from the web admin.',
      challenge:
        'Designing an offline-first data layer that queues inspection records reliably, retries sync automatically on reconnect, and never creates duplicate records — while keeping the field UI minimal enough to work fast under time pressure.',
      solutionApproach:
        'The app uses Expo camera APIs for QR reading and a local-first data layer that queues inspection and service records while offline. Each queued action retries sync in the background automatically on reconnect. The inspection flow is a short status form (not a long checklist) triggered immediately on QR scan — most routine inspections complete in seconds.',
      keyFeatures: [
        'QR code scanning via Expo Camera — instant asset lookup on scan',
        'Offline-first data capture — all inspections and service logs queue locally',
        'Automatic background sync on reconnect — no manual action required',
        'Short inspection form: status, notes, photo attachment',
        'Service event logging with date, type, and technician notes',
        'Pending sync indicator — always shows what hasn\'t reached the server',
        'Push notifications for upcoming inspection due dates',
        'JWT authentication with access/refresh token management',
        'Asset detail view: location, last inspection, full service history',
      ],
      uxDecisions:
        "Scanning a QR code immediately surfaces that asset's last inspection status and drops the technician into a short status form — not a long checklist. Offline-queued actions are visually flagged as 'pending sync' so field staff always know what hasn't reached the server.",
      frontendEngineering:
        'Built with React Native 0.81 and Expo ~54. Uses Expo Camera for QR reading, a local-first data queue for offline capture, and background retry logic for sync. TypeScript throughout with service-layer interfaces that type API responses defensively.',
      resultsImpact:
        'Replaces paper inspection logs with a structured, offline-capable digital record — one that syncs to the central system automatically, giving facility managers a real-time, auditable inspection history.',
      client: 'Rswm Ltd.',
      date: '2026-05-01',
      role: 'Mobile App Developer',
      tools: ['React Native', 'Expo', 'TypeScript', 'Expo Camera', 'JWT', 'QR Code', 'Offline Sync'],
      skillsDemonstrated: [
        'React Native / Expo mobile app development',
        'Offline-first data layer and queue-and-retry sync',
        'QR code scanning via Expo Camera APIs',
        'JWT authentication with refresh token management',
        'Push notification integration',
        'Mobile-first UX for field inspection workflows',
      ],
      gallery: [
        '/project-images/fire-asset-mobile/screenshot-1.jpg',
        '/project-images/fire-asset-mobile/screenshot-2.jpg',
        '/project-images/fire-asset-mobile/screenshot-3.jpg',
        '/project-images/fire-asset-mobile/screenshot-4.jpg',
        '/project-images/fire-asset-mobile/screenshot-5.jpg',
        '/project-images/fire-asset-mobile/screenshot-6.jpg',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-trade-mania',
      slug: 'trade-mania',
      title: 'Trade Mania — Trading & Market Signals App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/trade-mania/screenshot-1.jpg',
      shortDescription:
      'Cross-platform React Native/Expo market-signals app with live NSE/BSE index data, AI-assisted trade signals, sentiment-tagged financial news (Bullish/Bearish/Neutral), Firebase/APNs push notifications via direct device tokens, OTP-based mobile auth with SMS autofill, and three custom Expo config plugins (background news check, voice notifications, native storage bridge).',
      briefing:
        'Trade Mania is a cross-platform mobile app for retail traders built with React Native and Expo, delivering live market index data, an AI-assisted trade signal feed, sentiment-scored financial news (Bullish/Bearish/Neutral tags), price-alert push notifications, and OTP-based onboarding — all wired into a clean services layer and a Zustand store, with three custom Expo config plugins extending native capabilities.',
      problemContext:
        'Retail traders typically juggle several separate apps — one for charts, one for news, a broker app for trades, maybe a messaging channel for signals — with no single place tying price action, news context, and alerts together on their phone. Native push delivery without Expo\'s managed push service requires direct Firebase/APNs integration, which most ready-made solutions abstract away at the cost of flexibility.',
      targetUsers:
        'Retail and self-directed traders who want to monitor Indian market indices, receive AI-generated trade signals, stay current on market news with sentiment context, and get price alerts — all from a single, fast mobile app.',
      challenge:
        'Structuring an app that plugs several different data sources (live market feed, AI signals engine, news API, push notifications, SMS OTP) into a coherent UI layer without those integrations bleeding into screen components; and writing three custom Expo config plugins (background news check, voice notifications, native storage bridge, SMS OTP autofill) that extend native Android and iOS capabilities beyond what the managed workflow provides out of the box.',
      solutionApproach:
        'All external integrations sit behind a services layer (market.service.ts, news.service.ts, ai.service.ts, notifications.ts, smsOtpAutofill.ts, nativeStorageBridge.ts) that screens consume through typed interfaces — swapping or mocking any data source requires no UI changes. Expo Router provides file-based, predictable navigation. Zustand manages shared app state (auth, watchlist, alerts) without Redux boilerplate. Three custom config plugins extend native capabilities: withBackgroundNewsCheck runs a periodic background job to check for new market news; withBackgroundVoiceNotifications reads alert notifications aloud; withNativeStorageBridge exposes a native key-value store to JS; withSmsOtpAutofill intercepts incoming OTP SMS for automatic form fill.',
      keyFeatures: [
        'Live Indian market index data (NSE/BSE indices: price, change, % change, direction)',
        'AI-assisted trade signal feed with Q&A history and usage limits',
        'Sentiment-tagged financial news (Bullish / Bearish / Neutral scoring per article)',
        'Push notifications via Firebase (Android FCM) and APNs (iOS) — direct device tokens, not Expo push service',
        'Price alert notifications routed by type (market_news vs other)',
        'OTP-based mobile authentication with SMS autofill (custom native plugin)',
        'Background news check plugin (periodic native background task)',
        'Background voice notifications plugin (reads alerts aloud)',
        'Native storage bridge plugin (native key-value store accessible from JS)',
        'Foreground notification handler suppressed when user is logged out',
        'Deep-link scheme: trademania://',
        'Dark/light mode via userInterfaceStyle: automatic',
        'Tablet support on iOS',
      ],
      uxDecisions:
        "The app opens directly to the market overview — no splash marketing screen — because a trader's primary need on launch is to see current prices immediately. Push notifications are used specifically for price alerts (not general engagement), keeping the app feeling like a utility. The AI assistant shows remaining usage and resets so users understand the constraint without hitting an unexpected wall. News items show relative time (\"3 hr ago\") and a sentiment badge so a trader can scan the feed for signal without reading each article.",
      frontendEngineering:
        'Built with React Native 0.81 and Expo ~54, styled with NativeWind 4 (Tailwind utility classes on React Native) for a consistent, rapidly-iterable design system. TypeScript throughout, with service-layer interfaces that type the API response shapes defensively (multiple field-name variants checked, in case backend field names change). React Native Chart Kit handles market charts. Three custom Expo config plugins are written in plain JavaScript and extend the native iOS/Android build without ejecting from Expo.',
      resultsImpact:
        'The result is a modular, production-architected trading app: live market data, AI signals, news with sentiment, push alerts, and OTP auth all wired into shared state and navigation — with three custom native plugins extending capabilities that the managed Expo workflow alone cannot provide.',
      client: 'Trade Mania',
      date: '2026-08-01',
      role: 'Mobile App Developer',
      tools: ['React Native', 'Expo', 'TypeScript', 'NativeWind', 'Zustand', 'Firebase', 'Expo Notifications', 'Expo Router', 'Custom Config Plugins'],
      skillsDemonstrated: [
        'React Native / Expo cross-platform app architecture',
        'Custom Expo config plugin authoring (native iOS/Android extensions)',
        'Firebase push notification integration (direct device tokens, not Expo push service)',
        'Services-layer / API-abstraction design with TypeScript interfaces',
        'Zustand state management for real-time app state',
        'SMS OTP autofill (native plugin)',
        'Background task design (background news check, voice notifications)',
        'Financial/data-heavy UI design (market indices, charts, sentiment feeds)',
      ],
      gallery: [
        '/project-images/trade-mania/screenshot-1.jpg',
        '/project-images/trade-mania/screenshot-2.jpg',
        '/project-images/trade-mania/screenshot-3.jpg',
        '/project-images/trade-mania/screenshot-4.jpg',
        '/project-images/trade-mania/screenshot-5.jpg',
        '/project-images/trade-mania/screenshot-6.jpg',
        '/project-images/trade-mania/screenshot-7.jpg',
        '/project-images/trade-mania/screenshot-8.jpg',
        '/project-images/trade-mania/screenshot-9.jpg',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-labor-management',
      slug: 'labor-management-system',
      title: 'Labor Management System — Attendance, Loss & Forecast Engine',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/labor-management/screenshot-login.png',
      shortDescription:
      'Enterprise workforce management platform (EWMS) for RSWM Ltd. spanning a React/Vite frontend and a Node.js/Express/PostgreSQL API. Covers 847-employee attendance across 4 units, automated financial-loss calculation (pluggable JSONB formula engine), real-time labor-loss trend dashboard, department shortage alerts, contractor management, and a rule-based absenteeism forecast engine driven by origin-risk calendars (festivals, crop seasons, elections, weather).',
      briefing:
        'Labor Management System is a multi-phase enterprise platform for industrial organizations that tracks daily workforce attendance across units and shifts, calculates financial losses from absenteeism using a pluggable formula engine, and forecasts future absence risk for the next 7/15/30 days based on employees\' home-state origin and upcoming calendar events (festivals, crop seasons, marriage seasons, elections, weather). The backend is an Express 5 + Sequelize + PostgreSQL API; the frontend is a React + Vite admin dashboard.',
      problemContext:
        "Large industrial plants operating across multiple units with hundreds or thousands of laborers — many migrant workers from specific home states — face predictable but unmanaged seasonal absenteeism spikes. Festival seasons, crop harvests, marriage seasons, and elections in workers\' home states cause predictable spikes, but without a system to correlate workforce origin data with calendar events, HR has no advance warning to arrange contractor backup or adjust production targets.",
      targetUsers:
        'Super Admins and Centralized Admins who manage the full organization and all units; Unit Admins who mark and manage attendance for their assigned unit; HR and production planning teams who use forecasts to prepare contractor backup in advance; and finance teams who track and export labor-loss data for cost analysis.',
      challenge:
        "The core technical challenge was building a risk-forecast engine that joins employee home-state data with five different origin-risk calendars (festival, marriage, crop, election, weather), each with different date structures and scopes, and produces an actionable 7/15/30-day forecast per department and unit — with a transparency endpoint showing exactly which employees are driving a given risk score and why. A secondary challenge was the pluggable financial-loss formula: the formula for converting absent hours into a monetary loss value varies by organization and needed to be database-configurable rather than hardcoded.",
      solutionApproach:
        'The system is built in two major slices. Slice 1 covers the full 33-table migration set, all Sequelize models and associations, JWT auth with access/refresh tokens, user and master-data management (organizations, units, departments, sections, shifts, designations, skills, contractors), employee records with exit tracking, single and bulk attendance marking, and a nightly cron that rolls raw attendance into daily summaries and labor-loss entries using a pluggable calculation method stored in the database. Slice 2 adds the Forecast Engine: CRUD for all five risk calendars, an Excel importer for the real HR calendar workbook, a state-code mapping service that bridges full state names in the crop calendar to short codes on employee records, a live risk-mapping service joining employees to upcoming calendar events, and a nightly forecast job generating risk scores and automatic alerts when the at-risk workforce percentage crosses 15/30/50% thresholds.',
      keyFeatures: [
        'Full attendance management: single-entry and bulk marking, daily and monthly summaries',
        'Pluggable financial-loss calculation (formula stored in DB as JSONB, currently supports shortage_x_rate and production_value_lost methods)',
        'Nightly cron: rolls attendance into summaries + computes labor-loss entries automatically',
        'Five origin-risk calendars: festival, marriage season, crop season, election, weather',
        'Excel importer for HR calendar workbook (re-runnable when HR sends updates)',
        'State-name-to-code mapping service for accurate origin → calendar joins',
        'Forecast Engine v1 (rule-based): 7/15/30-day per-department and unit-level forecasts',
        'Automatic alerts at 15%, 30%, and 50% at-risk workforce thresholds',
        'Transparency endpoint: shows exactly which employees drive a given forecast and by which event',
        'Full master-data management: organizations, units, departments, sections, shifts, designations, skills, contractors',
        'UUID primary keys, JWT access/refresh tokens, rate limiting, CORS, Helmet security headers',
        'Swagger/OpenAPI documentation for all endpoints',
        'Deployment guide for Windows Server 2016 / XAMPP / Apache reverse proxy with PM2',
      ],
      uxDecisions:
        "The forecast transparency endpoint was a deliberate design decision: telling a Unit Admin '38% at risk next week' with no explanation is useless — they need to know which employees, from which states, because of which event, so they can take specific action (arrange contractors, call the crew leader, adjust targets). The API response includes a per-employee breakdown so the frontend can surface that detail rather than just a risk percentage.",
      frontendEngineering:
        'The backend is Express 5 + Sequelize + PostgreSQL, using a custom migration runner (numbered *.migration.js files executed on startup) rather than sequelize-cli, for simpler deployment on the target Windows Server environment. Rate limiting, Helmet, and a strict CORS origin guard are in place. The nightly cron runs at 01:00 for attendance rollup and 01:30 for forecast generation, sequenced so the forecast always works from fresh summarized data.',
      resultsImpact:
        'The result is a system that transforms an unmanaged, reactive absenteeism problem into a measurable, forecastable one: HR can see which departments carry the most risk in the next 30 days, down to the specific calendar event driving it, and act in advance rather than scrambling the morning of a shortage.',
      client: 'Rswm Ltd.',
      date: '2026-08-01',
      role: 'Full-Stack Developer',
      tools: ['Node.js', 'Express 5', 'PostgreSQL', 'Sequelize', 'React', 'Vite', 'JWT', 'Swagger', 'Excel Import', 'Cron Jobs'],
      skillsDemonstrated: [
        'Enterprise-grade REST API design (Express 5, 33-table schema, Sequelize ORM)',
        'Pluggable business-rule engine (JSONB-configured formula dispatch)',
        'Multi-source calendar data integration and state-code mapping',
        'Rule-based forecast and alerting engine design',
        'Nightly cron job orchestration for data rollup and forecast generation',
        'JWT auth with access/refresh token rotation',
        'Excel workbook parsing and data import (re-runnable importers)',
        'API documentation with Swagger/OpenAPI',
        'Windows Server + Apache reverse proxy deployment (PM2)',
      ],
      gallery: [
        '/project-images/labor-management/screenshot-login.png',
        '/project-images/labor-management/screenshot-1.png',
        '/project-images/labor-management/screenshot-2.png',
        '/project-images/labor-management/screenshot-3.png',
        '/project-images/labor-management/screenshot-4.png',
        '/project-images/labor-management/screenshot-5.png',
        '/project-images/labor-management/screenshot-6.png',
        '/project-images/labor-management/screenshot-7.png',
        '/project-images/labor-management/screenshot-8.png',
        '/project-images/labor-management/screenshot-9.png',
        '/project-images/labor-management/screenshot-10.png',
        '/project-images/labor-management/screenshot-11.png',
        '/project-images/labor-management/screenshot-12.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/labor-management/web-admin/login',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-contractor-workforce',
      slug: 'contractor-workforce-erp',
      title: 'Contractor Workforce — Attendance, Payroll & Wage ERP',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/contractor-workforce/screenshot-1.png',
      shortDescription:
        'Enterprise contractor-workforce ERP for RSWM Ltd.: a React 19 + NestJS + PostgreSQL (Prisma) platform covering the full contract-labour lifecycle — organization → unit → contractor hierarchy, employee master with skills and PF/ESIC applicability, Excel IN/OUT attendance import, a rule-driven payroll engine (PF 12%, ESIC, PT, LWF, overtime), leave management, Excel/CSV reports, and a 36-permission role model with audit logging.',
      briefing:
        'Contractor Workforce is an enterprise ERP that manages contract labour end to end for a multi-unit manufacturer. It replaces per-contractor paper attendance registers and spreadsheet payroll with a single system covering the organization → unit → contractor → department hierarchy, employee masters, attendance import, statutory wage calculation, a multi-stage payroll workflow, leave, and audited reporting — built as a React 19 web app on a NestJS REST API with PostgreSQL and Prisma.',
      problemContext:
        'Contract labour is typically tracked per contractor, on paper attendance sheets or loose spreadsheets, then re-keyed into payroll at month-end. Across multiple units this produces late or inconsistent wage runs, arithmetic and statutory errors (PF, ESIC, professional tax, LWF), no reliable record of who worked when, and no central view for payroll or compliance teams. Excel attendance files arrive in inconsistent shapes and date/time formats, making every import a manual cleanup job.',
      targetUsers:
        'Unit HR and time-office staff who import attendance and prepare wage sheets; central payroll teams who verify and approve payroll across units; contractor supervisors whose workers are on the system; and Super Admins who manage master data, roles, and the full organization hierarchy.',
      challenge:
        'The hard parts were the statutory payroll rules and the data entry reality. Payroll has to apply PF at 12% on a capped wage base of ₹15,000, ESIC at 0.75% employee / 3.25% employer only when gross pay is at or below ₹21,000, professional-tax slabs, LWF, TDS, and advances — consistently for every worker, every month. Attendance arrives as Excel with DD-MM-YYYY dates, HH.MM times, and status codes like PP, A, WO, and HL, so the importer had to validate and normalize messy files instead of assuming clean input. On top of that, 36 granular permissions had to be enforced with unit scoping so no unit admin can see another unit\'s workforce or payroll.',
      solutionApproach:
        'The platform is a monorepo with a React 19 + TypeScript frontend and a NestJS REST API backed by PostgreSQL through Prisma (35+ tables). Attendance is entered through a purpose-built Excel importer that parses the common IN/OUT sheet formats, validates each row, and previews errors before committing. Payroll is a separate engine that reads attendance, applies the statutory deduction rules and overtime, and moves each pay period through Draft → Calculated → Verified → Approved → Finalized, with role gates at each stage. Authorization is a 36-permission matrix (view/create/edit/delete per module) layered over Super / Central / Unit admin scopes, and every significant change is written to an audit log.',
      keyFeatures: [
        'Organization → unit → contractor → department hierarchy with unit-scoped data isolation',
        'Employee master with skills, wage types, PF/ESIC applicability, and statutory identifiers',
        'Excel attendance import (IN/OUT times, DD-MM-YYYY dates, PP/A/WO/HL status codes) with row validation and error preview',
        'Payroll engine: PF 12% on capped ₹15,000 wage, ESIC 0.75% / 3.25% under ₹21,000 gross, PT slabs, LWF, TDS, advances, and overtime',
        'Payroll workflow: Draft → Calculated → Verified → Approved → Finalized with role-based stage gates',
        'Leave management with balances, applications, and leave registers',
        'Reports: attendance register, wage sheet, overtime, leave, bank payment sheet, and payroll summary with Excel/CSV export',
        '36 granular permissions across Super Admin / Central Admin / Unit Admin and custom roles',
        'Audit log of changes with actor and before/after values',
        'Bulk and cascading deletes restricted to Super Admin',
        'Swagger/OpenAPI documentation for the full REST API and Docker-based deployment',
      ],
      uxDecisions:
        'Attendance entry was designed around the spreadsheets HR already uses: the importer accepts the existing IN/OUT layout, highlights the exact rows and columns that failed validation, and only commits when the operator confirms the preview — so migration does not require retraining the time office. Payroll screens are stage-gated and calculations are read-only after approval, which prevents silent edits to a finalized wage run. The navigation is scoped to the signed-in role, so a unit admin only ever sees their own unit\'s contractors, employees, and reports.',
      frontendEngineering:
        'Frontend: React 19 with TypeScript and Vite, Tailwind CSS with shadcn/ui (Radix primitives), Zustand for UI state, and TanStack Query for server-state caching and invalidation. Backend: NestJS 10 with a modular REST API, PostgreSQL via Prisma, JWT access tokens (15 min) with 7-day refresh tokens, and bcrypt password hashing. Excel parsing and report generation use the xlsx library. The API is documented with Swagger and the stack ships with Docker configuration for deployment.',
      resultsImpact:
        'Contractor attendance and payroll now run through one auditable system instead of dozens of per-contractor sheets: attendance imports are validated before they affect pay, statutory deductions are applied uniformly, payroll passes through explicit verification and approval stages, and unit-level staff see only their own data. The result is a faster, more defensible monthly wage cycle with a complete audit trail.',
      client: 'Rswm Ltd.',
      date: '2026-11-30',
      role: 'Full-Stack Developer',
      tools: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Zustand', 'TanStack Query', 'NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'Excel (xlsx)', 'Swagger', 'Docker'],
      skillsDemonstrated: [
        'Full-stack TypeScript architecture (React 19 + NestJS + Prisma)',
        'Statutory payroll engineering (PF, ESIC, PT, LWF, TDS, overtime)',
        'Excel import pipelines with validation and error reporting',
        'Multi-stage payroll workflow design with approval gates',
        'Granular permission matrices (36 permissions) with role-scoped data isolation',
        'Audit logging across a large relational schema (35+ tables)',
        'REST API design with Swagger/OpenAPI documentation',
        'JWT authentication with refresh tokens',
      ],
      gallery: [
        '/project-images/contractor-workforce/screenshot-1.png',
        '/project-images/contractor-workforce/screenshot-2.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/contractor-workforce/login',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-orbit-hr',
      slug: 'orbit-hr-multi-tenant-hrms',
      title: 'Orbit HR — Multi-Tenant HRMS & People Operations',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/orbit-hr/screenshot-1.png',
      shortDescription:
        'A multi-tenant HRMS delivered as one NestJS API and three clients — Next.js web, Expo mobile and a Tauri desktop shell — spanning auth and SSO, employee onboarding, shifts, geofenced attendance, leave and approvals, statutory payroll with signed PDF payslips, recruitment and performance, announcements and messaging, with permissions enforced three times: route guard, CASL, and PostgreSQL row-level security.',
      briefing:
        'Orbit HR is a people-operations platform for multi-branch organizations: one API and one database serving a responsive web app, a React Native mobile app and a desktop shell. It covers the full employee lifecycle — invite and onboarding, shifts and attendance, leave and approvals, payroll, recruitment, performance and internal communication — with every screen scoped to the signed-in user\'s organization, branch and role.',
      problemContext:
        'HR operations in multi-branch organizations fragment quickly: employee masters live in spreadsheets, attendance is reconciled by hand, payroll depends on one person\'s local workbook, approvals happen over email, and branches see too much or too little. Point tools fix one slice and create new exports to reconcile. The product needed a single source of truth with strict tenant and branch isolation.',
      targetUsers:
        'Employees who check in, request leave and read payslips; managers who approve attendance, leave and reviews; branch and central administrators who maintain people, shifts and payroll; and superadmins who configure organizations, permissions and SSO.',
      challenge:
        'One backend had to serve three very different clients while enforcing the same rules everywhere, and the security model had to be real rather than cosmetic: scope derived from the JWT, checked at the route, re-checked in the application layer and backed by row-level security in PostgreSQL. Payroll added a second hard problem — a statutory, effective-dated pay engine that recomputes safely, resumes after failure and is signed off by more than one person without duplicating a run.',
      solutionApproach:
        'A pnpm + Turborepo monorepo holds the NestJS 12 API (Prisma 6, PostgreSQL 18, Redis 8, BullMQ 6, Socket.IO), a Next.js 16 static-export web app, an Expo SDK 58 mobile app and a Tauri 2 desktop shell, with shared Zod types, a generated OpenAPI client and a token-driven UI kit used identically on web and native. Authentication covers password, email OTP, TOTP, invites and reset with rotating refresh tokens; organizations, branches and permissions are enforced through a route guard, CASL abilities and PostgreSQL RLS. The payroll engine stores money as integer paise, encrypts salary fields at rest and runs an idempotent lock → compute → sign-off → finance → disburse → publish pipeline with maker-checker. Redis caches permissions and holidays; BullMQ runs notifications and digest jobs with retries and dead-lettering.',
      keyFeatures: [
        'One NestJS API serving web, mobile and desktop clients from a shared typed contract',
        'Three-layer authorization: route permission guard, CASL abilities and PostgreSQL row-level security',
        'Authentication with password, email OTP, TOTP, invites, reset and rotating refresh tokens',
        'Per-organization OIDC and SAML SSO with JIT provisioning and email-domain discovery',
        'Employee onboarding with drafts, invites, transfers and deactivation',
        'Shifts with branch overrides, geofenced check-in/out, breaks and automatic day close',
        'Leave types with accrual, carryover, probation eligibility and manager-routed approvals',
        'Statutory payroll runs with effective-dated structures, pro-rata/LOP, maker-checker and signed PDF payslips',
        'Recruitment pipeline, onboarding plans, review cycles, goals and one-on-ones',
        'Announcements, push/email/in-app notifications with an 8:00 AM digest, and Socket.IO team messaging',
        'Append-only audit log with time-boxed, audited impersonation for support',
        'CI gates on RLS coverage, secrets, vulnerabilities, WCAG 2.1 AA and visual regressions',
        'Dockerized deployment to AWS ECS Fargate via Terraform with RDS, Redis, EFS and CloudWatch alarms',
      ],
      uxDecisions:
        'The product had to feel right on three surfaces without three designs. A single tokens file drives web and native components, so spacing, type and colour stay consistent while each client follows its platform conventions — sidebar and tables on web, tab shell and sheets on mobile. Every list, form and dashboard was designed with explicit empty, loading, error and permission-denied states, because in HR those states are routine. Role-aware navigation hides what a user cannot do instead of failing after a click, and payroll shows the current run stage and who must sign off next rather than one irreversible button.',
      frontendEngineering:
        'The web app is Next.js 16 with React 19, TanStack Query and a static export, themed light/dark with next-themes and built on a Tailwind + token-driven component library documented in Storybook. Mobile is Expo SDK 58 with Expo Router and NativeWind 4; desktop is a Tauri 2 shell around the web build with tray, deep links, keychain storage and an updater channel. API types flow from NestJS Swagger into a generated openapi-fetch client, so contract changes surface at compile time. Playwright covers end-to-end and visual regression flows with axe checks enforcing WCAG 2.1 AA, and k6 scripts load-test payroll runs and read-heavy endpoints.',
      resultsImpact:
        'Orbit HR shipped through seven delivery phases — foundation, core HR, payroll, talent and performance, communication and SSO, hardening, and release readiness — each documented in runbooks and acceptance reports. The result is a complete HRMS: a payroll engine held to a 94.8% domain-coverage test bar, tenant isolation enforced in the database, accessibility and visual-regression gates in CI, and a Terraform deployment with automatic rollback.',
      client: 'Independent Product',
      date: '2026-12-03',
      role: 'Full-Stack Developer & Product Lead',
      tools: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Storybook', 'Expo SDK 58', 'React Native', 'NativeWind', 'Tauri 2', 'NestJS 12', 'Prisma 6', 'PostgreSQL 18', 'Redis 8', 'BullMQ 6', 'Socket.IO', 'CASL', 'Swagger/OpenAPI', 'Docker', 'Terraform', 'AWS ECS Fargate', 'Playwright', 'Vitest', 'Jest', 'k6'],
      skillsDemonstrated: [
        'Multi-tenant SaaS architecture with organization and branch scoping',
        'Defence-in-depth authorization: route guards, CASL and PostgreSQL RLS',
        'Statutory payroll engine with effective-dated structures and maker-checker approval',
        'Single API serving three clients through a generated typed client contract',
        'SSO integration: OIDC and SAML with JIT provisioning',
        'Real-time messaging and notification pipeline (Socket.IO, BullMQ, FCM/APNs)',
        'Design system with tokens shared across web and native',
        'Accessibility (WCAG 2.1 AA) and visual regression testing in CI',
        'Infrastructure as code (Terraform, AWS ECS Fargate, RDS, Redis, CloudWatch)',
        'Phased product delivery, technical documentation and release management',
      ],
      gallery: [
        '/project-images/orbit-hr/screenshot-1.png',
        '/project-images/orbit-hr/screenshot-2.png',
        '/project-images/orbit-hr/screenshot-3.png',
        '/project-images/orbit-hr/screenshot-4.png',
        '/project-images/orbit-hr/screenshot-5.png',
        '/project-images/orbit-hr/screenshot-6.png',
        '/project-images/orbit-hr/screenshot-7.png',
        '/project-images/orbit-hr/screenshot-8.png',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-iskcon-bijainagar',
      slug: 'iskcon-bijainagar-portal',
      title: 'ISKCON Bijainagar — Temple Website & Member Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/iskcon-bijainagar/screenshot-1.png',
      shortDescription:
      'Full-stack PHP/MySQL temple platform with a public site, member portal (daily Sadhana tracking, spiritual queries), Razorpay donation integration across the seva pages with a reusable modal, a recurring-subscription engine and a fixed ₹51 "Just Pay" donation flow, UPI screenshot OCR fallback (Tesseract amount-match verification), Braj Pass generation, donation receipt emails via PHPMailer, and a permission-granular Admin/Super Admin panel with separate session namespaces and auto-migration schema.',
      briefing:
        'ISKCON Bijainagar is a multi-layer web platform for the ISKCON temple in Bijainagar, Rajasthan. It combines a public-facing temple website, a member portal with daily Sadhana (spiritual practice) tracking and query management, a full Razorpay-integrated donation system with a UPI screenshot OCR fallback, Braj Pass generation, and a permission-granular Admin/Super Admin panel — all built in plain PHP (no framework) with PDO/MySQL, Bootstrap 5, and PHPMailer.',
      problemContext:
        "Temple communities need a single trusted platform for members to track their spiritual practice, submit donations, ask questions to temple authorities, and receive passes for Braj visits — currently managed through scattered WhatsApp messages, paper forms, and manual bookkeeping. Admins need visibility across member activity, donations, and queries without relying on a developer for every update.",
      targetUsers:
        'Temple devotees and members who want to log their daily Sadhana practice, submit queries to temple priests, donate to specific sevas, and receive a Braj Pass; and temple administrators and the Super Admin who manage member accounts, review submissions, respond to queries, manage donation records, and control admin permissions.',
      challenge:
        "The donation system needed to accept both UPI screenshot payments and Razorpay card/UPI payments reliably — with the UPI screenshot path requiring OCR verification of the screenshot's text to confirm that the amount matches and that a recognised UPI app marker is present, rejecting anything that doesn't look like a real payment proof. Separately, a permission system needed to give each admin access only to the sections they should see, enforced server-side on every request, not just hidden in the UI.",
      solutionApproach:
        'Built as plain PHP with completely separate session namespaces for members and admins (different cookie names, different on-disk session folders, no cross-privilege elevation possible). The Razorpay flow uses three coordinated endpoints — order creation, browser-side signature verification, and a server-to-server webhook — with idempotent processing so a payment is only ever marked paid once, regardless of which path arrives first. The UPI screenshot fallback uses Tesseract OCR to extract text from the uploaded image, checks for a recognised UPI app marker, and requires an exact rupee-amount match before accepting the donation. An auto-migration system applies all schema changes on the first request, with no manual SQL to run on deploy.',
      keyFeatures: [
        'Public temple marketing site: Home, About, Events, Blog, Daily Worship (aarti & darshan schedule), Donation pages, Privacy/Terms/Refund',
        'Member portal: Register, Complete Profile, Dashboard, Daily Sadhana logging (one per day, editable same-day), Sadhana History, Spiritual Queries',
        'Braj Pass generation: public form, unique pass code, downloadable styled pass card (client-side canvas render)',
        'ISKCON Youth Pass and ISKCON Girls Pass flows',
        'Seva donation pages (General, Food for Life, Sadhu Seva, Sudama Seva, Online Puja, Vigrah Seva, Bhagavatam Daan, Gita Daan) sharing one reusable donation modal',
        'Fixed ₹51 "Just Pay" donation flow with the amount enforced server-side and a referral / WhatsApp share template',
        'Razorpay recurring donations: Plan reuse, subscription creation & verification, and lifecycle webhook events (server-side feature switch)',
        'UPI screenshot donation fallback: Tesseract OCR verification of payment app marker + amount match before accepting',
        'Idempotent Razorpay webhook handler with dedup event log',
        'Donation receipt page (print/PDF) + automatic receipt email via PHPMailer',
        'Admin panel with per-section permission keys, enforced server-side on every request',
        'Super Admin: create/manage admins, grant/revoke permissions per section',
        'Separate member and admin session storage; rate-limited login (5 attempts → 15-min lockout)',
        'Auto-migration schema system: schema builds and updates itself on first request, nothing to run by hand',
        'Forced password change on first admin login',
        'Full HTTPS-aware session security (Secure cookie flag auto-applied on HTTPS)',
      ],
      uxDecisions:
        "The 'Donate Now' CTA in the nav opens the same reusable donation modal regardless of which page the visitor is on, so there's no navigation dead-end when a devotee decides to donate. Sadhana logging is a one-submission-per-day form that's editable until midnight — this mirrors the discipline of the actual practice while being forgiving of mistakes. The Braj Pass is a standalone URL (not linked from the nav) designed to be shared via QR code or direct link, keeping it accessible without requiring a member account.",
      frontendEngineering:
        'Plain PHP 8.1+, PDO/MySQL for all database access, Bootstrap 5 for responsive layout, and PHPMailer (vendored, no Composer) for SMTP email. The auto-migration system uses CREATE TABLE IF NOT EXISTS + column existence checks run on every request — fast no-ops after the first run, zero manual SQL on deploy. Razorpay Key Secret lives only in server-side PHP; the browser receives only the publishable Key ID as required by Razorpay Checkout.',
      resultsImpact:
        'A complete digital platform for the temple community: members can track spiritual practice, submit donations, and receive verified passes; temple admins have full visibility into all activity; and donations are accepted through two independent, verified paths with receipt emails and a print-friendly receipt page.',
      client: 'ISKCON Bijainagar',
      date: '2026-07-01',
      role: 'Full-Stack Developer',
      tools: ['PHP 8', 'MySQL', 'PDO', 'Bootstrap 5', 'PHPMailer', 'Razorpay', 'Razorpay Subscriptions', 'Tesseract OCR', 'JavaScript'],
      skillsDemonstrated: [
        'Full-stack PHP application architecture without a framework',
        'Razorpay payment gateway integration (order, verify, webhook)',
        'Recurring subscription billing (Razorpay Plans / Subscriptions)',
        'UPI screenshot OCR verification (Tesseract CLI)',
        'Idempotent payment processing with dedup webhook handling',
        'Granular permission system enforced server-side',
        'Separate member/admin session architecture',
        'Auto-migration database schema management',
        'Donation receipt generation (print/PDF) and automated email',
        'Client-side pass card rendering (canvas → image download)',
      ],
      gallery: [
        '/project-images/iskcon-bijainagar/screenshot-1.png',
        '/project-images/iskcon-bijainagar/screenshot-2.png',
        '/project-images/iskcon-bijainagar/screenshot-3.png',
        '/project-images/iskcon-bijainagar/screenshot-4.png',
        '/project-images/iskcon-bijainagar/screenshot-5.png',
        '/project-images/iskcon-bijainagar/screenshot-6.png',
        '/project-images/iskcon-bijainagar/screenshot-7.png',
        '/project-images/iskcon-bijainagar/screenshot-8.png',
        '/project-images/iskcon-bijainagar/screenshot-9.png',
        '/project-images/iskcon-bijainagar/screenshot-10.png',
        '/project-images/iskcon-bijainagar/screenshot-11.png',
      ],
      liveUrl: 'https://iskconbijainagar.com/',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-abhivyakti',
      slug: 'abhivyakti-suggestion-portal',
      title: 'Abhivyakti — Employee Suggestion Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/abhivyakti/screenshot-1.png',
      shortDescription:
      'Bilingual (Hindi/English) employee suggestion portal for RSWM Ltd. with voice-to-text submission, drag-and-drop image upload, QR-code delivery per unit, a four-tier role model (Super Admin / Central Admin / Unit Admin / User), Chart.js analytics dashboards, DataTables reporting, a reward-tracking system, and full security hardening (CSRF, bcrypt, PDO prepared statements).',
      briefing:
        'Abhivyakti ("expression" in Hindi) is a bilingual employee suggestion-box web portal that lets staff submit ideas in Hindi or English — by typing or speaking — and gives management tiered, role-scoped dashboards to track, categorize, review, reward, and export suggestions. A QR code on each unit\'s notice board sends employees straight to the submission form without needing to remember a URL.',
      problemContext:
        "Most organizations want employee feedback but provide a channel (paper box, generic email) that's slow, untrackable, and easy to ignore. Employees more comfortable in Hindi, or who prefer speaking to typing, are further discouraged from participating, and management has no structured way to see patterns across departments, units, or time — suggestions pile up unread with no assignment or audit trail.",
      targetUsers:
        'Frontline and office employees across departments who want to submit suggestions in their preferred language with minimal friction; Unit Admins who triage and update the status of submissions within their scope; Central Admins with cross-unit visibility; and a Super Admin who needs an organization-wide view of volume, categories, rewards, and trends.',
      challenge:
        "The challenge was twofold: lower the barrier to submitting as far as possible — language, typing ability, and attaching evidence should never be blockers — while giving admins enough structure and analytics to act on the volume of input rather than let it pile up. A four-tier role model (Super Admin / Central Admin / Unit Admin / User) with per-unit data scoping also had to be enforced consistently across every page.",
      solutionApproach:
        'I built a short, single-step submission form supporting Hindi and English with live voice-to-text transcription via the Web Speech API, so employees can dictate rather than type. Image evidence can be dragged in from desktop or captured directly from a phone camera. On the admin side, a three-tier role hierarchy scopes what each admin sees, backed by dashboards with live counts, category breakdowns, and month-over-month trend charts. A QR code printed per unit links straight to the submission form, removing the need to distribute or remember a URL. A reward system lets admins track and recognize the most active contributors.',
      keyFeatures: [
        'Bilingual submission form (Hindi & English, switchable mid-session)',
        'Voice-to-text suggestion input via Web Speech API (real-time transcription)',
        'Drag-and-drop or mobile-camera image attachments',
        'QR code per unit linking directly to the submission form — no URL to remember',
        'Four-tier role model: Super Admin / Central Admin / Unit Admin / User',
        'Role-scoped dashboards with live suggestion counts and status breakdowns',
        'Chart.js visualizations: category breakdown, monthly volume trends, department-wise stats',
        'Suggestion lifecycle management: Pending → Under Review → Approved / Rejected',
        'Reward and recognition tracking for top contributors',
        'Searchable, sortable, paginated suggestion tables (DataTables)',
        'CSV and printable-HTML (PDF via browser print) export for audit and reporting',
        'Admin-managed departments, positions, and units',
        'Password reset request workflow',
        'CSRF-protected forms, bcrypt password hashing, session timeouts, and XSS sanitization',
      ],
      uxDecisions:
        "The submission flow is a single, short form rather than a multi-step wizard — every extra click is one more reason not to submit. Voice input sits next to the text field as a first-class input method, not hidden in an accessibility menu. On the admin side, SweetAlert2 confirmation modals replace browser alerts for status-changing actions, and DataTables keep large volumes of suggestions searchable without a page reload. The QR code delivery means even employees who never bookmark the portal can reach it instantly from any notice board.",
      frontendEngineering:
        'Built on PHP 8 with MySQL for data persistence, Bootstrap 5 for a responsive mobile-friendly layout, and vanilla JavaScript/jQuery for interactive features — voice transcription, DataTables, live chart updates, and drag-and-drop uploads. Every database interaction uses PDO prepared statements; every form carries a CSRF token; all user-submitted text is sanitized before storage or display.',
      resultsImpact:
        'The concrete result is a functioning suggestion pipeline: employees can submit an idea in under a minute in their preferred language and input method, and admins get a structured, filterable, exportable view instead of a physical inbox or email chain. The QR delivery and voice input specifically address the two biggest friction points identified during design — forgetting the URL and preferring spoken to typed input.',
      client: 'Rswm Ltd.',
      date: '2026-05-15',
      role: 'Full-Stack Developer',
      tools: ['PHP 8', 'MySQL', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Chart.js', 'DataTables', 'Web Speech API', 'QR Code', 'PHPMailer'],
      skillsDemonstrated: [
        'PHP 8 / MySQL backend development with secure coding practices',
        'Web Speech API integration for real-time voice transcription',
        'Four-tier role-based access control with unit-scoped data isolation',
        'Data visualization with Chart.js (trend, category, department charts)',
        'Tabular UI with DataTables (search, sort, paginate, export)',
        'Bilingual / localized UI design',
        'QR code delivery mechanism for frictionless mobile access',
        'Security hardening: CSRF tokens, PDO prepared statements, bcrypt, XSS sanitization',
        'CSV and printable-HTML export pipelines',
      ],
      gallery: [
        '/project-images/abhivyakti/screenshot-1.png',
        '/project-images/abhivyakti/screenshot-2.png',
        '/project-images/abhivyakti/screenshot-3.png',
        '/project-images/abhivyakti/screenshot-4.png',
        '/project-images/abhivyakti/screenshot-5.png',
        '/project-images/abhivyakti/screenshot-6.png',
        '/project-images/abhivyakti/screenshot-7.png',
        '/project-images/abhivyakti/screenshot-8.png',
        '/project-images/abhivyakti/screenshot-9.png',
        '/project-images/abhivyakti/screenshot-10.png',
        '/project-images/abhivyakti/screenshot-11.png',
        '/project-images/abhivyakti/screenshot-12.png',
        '/project-images/abhivyakti/screenshot-13.png',
        '/project-images/abhivyakti/screenshot-14.png',
        '/project-images/abhivyakti/screenshot-15.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/abhivyakti-portal/',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-visitor',
      slug: 'visitor-gate-management-system',
      title: 'Visitor — Multi-Branch Gate Management System',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/visitor/screenshot-1.png',
      shortDescription:
      'Multi-branch visitor gate-management platform for RSWM Ltd.: a PHP/MySQL web admin portal and a companion React Native mobile app. Covers check-in/check-out with photo capture, appointment scheduling, host-employee push notifications, master data management (departments, designations, gate employees), and inside/outside visitor and date-wise reporting.',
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
        "The system replaces an untrackable paper logbook with a structured, searchable digital record and near-instant host notification — a concrete operational improvement over the manual process.",
      client: 'Rswm Ltd.',
      date: '2025-11-20',
      role: 'Full-Stack Developer',
      tools: ['PHP', 'MySQL', 'PHPMailer', 'jQuery'],
      skillsDemonstrated: [
        'PHP/MySQL system design for multi-location deployments',
        'Transactional email integration (PHPMailer)',
        'Master-data-driven form design',
        'Front-desk / operational UX for non-technical daily users',
      ],
      gallery: [
        '/project-images/visitor/screenshot-1.png',
        '/project-images/visitor/screenshot-2.png',
        '/project-images/visitor/screenshot-3.png',
        '/project-images/visitor/screenshot-4.png',
        '/project-images/visitor/screenshot-5.png',
        '/project-images/visitor/screenshot-6.png',
        '/project-images/visitor/screenshot-7.png',
        '/project-images/visitor/screenshot-8.png',
        '/project-images/visitor/screenshot-9.png',
        '/project-images/visitor/screenshot-10.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/api/admin/login.php',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-visitor-mobile',
      slug: 'visitor-mobile-app',
      title: 'Visitor — Mobile Gate Management App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/visitor-mobile/screenshot-1.jpg',
      shortDescription:
        'The React Native / Expo mobile companion to the Visitor gate-management system — front-desk check-in/check-out, photo capture, appointment management, and real-time host notifications from a phone.',
      briefing:
        'The Visitor Mobile App is the field-facing companion to the Visitor multi-branch gate-management platform. Built with React Native and Expo, it gives front-desk and security staff a phone-based interface for checking visitors in and out, capturing photos, managing appointments, and triggering instant host-employee notifications — all without needing a desktop.',
      problemContext:
        "Front-desk staff at plant gates and reception desks often work from a phone or tablet, not a fixed desktop. A mobile-first check-in interface that matches the web portal's workflow — photo capture, structured dropdowns, host lookup — removes the need for a PC at every gate.",
      targetUsers:
        'Front-desk and security staff who check visitors in and out at plant gates; host employees who receive instant arrival notifications; and facility managers who review visitor logs.',
      challenge:
        'Replicating the structured web check-in flow (dropdowns for host, department, purpose; photo capture; host notification) in a fast, phone-native interface without losing the data quality that makes the log searchable.',
      solutionApproach:
        'The mobile app mirrors the web portal structure — master-data-driven dropdowns for host, department, and visitor type rather than free text — but uses native camera APIs for photo capture and push notifications for instant host alerts. Appointments are manageable directly from the app.',
      keyFeatures: [
        'Visitor check-in and check-out with timestamped entry and exit logs',
        'Photo capture at check-in using device camera',
        'Appointment management — add, view, and action appointments',
        'Master-data-driven dropdowns: host, department, visitor type',
        'Instant host-employee push notification on visitor arrival',
        'Inside visitor and outside visitor report views',
        'Date-wise visitor search and filtering',
        'Multi-location / multi-branch support',
      ],
      uxDecisions:
        'Dropdowns and lookups replace free-text fields wherever possible to keep the resulting data clean and searchable, even at speed. Photo capture is a first-class step in the check-in flow, not an optional afterthought.',
      frontendEngineering:
        'Built with React Native and Expo, using native camera APIs for photo capture, push notifications for host alerts, and React Navigation for tab and stack navigation across dashboard, visitor management, appointments, master data, and reports sections.',
      resultsImpact:
        'Extends the Visitor gate-management platform to any device, giving front-desk staff a fully capable mobile interface that maintains the same data quality and host-notification speed as the web portal.',
      client: 'Rswm Ltd.',
      date: '2025-11-20',
      role: 'Mobile App Developer',
      tools: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'Push Notifications', 'Expo Camera'],
      skillsDemonstrated: [
        'React Native / Expo app development for operational/enterprise use cases',
        'Native camera integration for photo capture',
        'Push notification delivery for real-time alerts',
        'Master-data-driven mobile form design',
        'React Navigation (tab and stack navigators)',
        'Multi-branch / multi-location mobile application design',
      ],
      gallery: [
        '/project-images/visitor-mobile/screenshot-1.jpg',
        '/project-images/visitor-mobile/screenshot-2.jpg',
        '/project-images/visitor-mobile/screenshot-3.jpg',
        '/project-images/visitor-mobile/screenshot-4.jpg',
        '/project-images/visitor-mobile/screenshot-5.jpg',
        '/project-images/visitor-mobile/screenshot-6.jpg',
        '/project-images/visitor-mobile/screenshot-7.jpg',
        '/project-images/visitor-mobile/screenshot-8.jpg',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-nav-yuvak-mandal',
      slug: 'mahaveer-nav-yuvak-mandal',
      title: 'Mahaveer Nav Yuvak Mandal — Community App',
      categoryId: 'cat-mobile-app',
      coverImage: '/project-images/nav-yuvak-mandal/screenshot-1.jpg',
      shortDescription:
      'Community engagement mobile app for Mahaveer Nav Yuvak Mandal NGO — animated onboarding, OTP login, membership registration, and a bottom-tab dashboard covering blood-donation drives, events, donation campaigns, and member profiles. Built with React Native, Expo, and TypeScript with reusable form/card component library.',
      briefing:
        'A community app built for the Mahaveer Nav Yuvak Mandal organization, giving members one place to register, follow events, coordinate blood-donation drives, and contribute to donation campaigns from their phone.',
      problemContext:
        "Community and welfare organizations like this typically coordinate members, events, and donation drives through messaging groups and word of mouth — effective for a while, but hard to search, easy for new members to miss, and with no structured record of who's donated, registered, or attended.",
      targetUsers:
        'Existing and prospective members of the organization who want to register, see upcoming events, and participate in blood-donation or donation drives; and organizers who need a channel to publish events and drives to the full membership.',
      challenge:
        'Building something that felt warm and community-appropriate rather than corporate, while handling the practical mechanics — OTP login, membership registration, multi-section dashboard — cleanly enough to feel like a genuine app and not a rushed community project.',
      solutionApproach:
        'I designed an onboarding sequence — animated splash, swipeable intro screens, then OTP-based mobile login — that eases new members in before asking them to complete a full registration form. A bottom-tab dashboard (Home, Blood, Events, Donations, Profile) puts every core activity one tap away, built from shared reusable form and card components so new sections can be added without redesigning the app.',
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
        "The visual theme leans warm — tones reflecting the community's identity — rather than a generic tech-app palette. The registration form is a single scrollable flow instead of a multi-step wizard; for a volunteer-run organization's membership base, minimizing screens mattered more than enforcing strict step validation.",
      frontendEngineering:
        "Built with React Native, Expo, and TypeScript, using React Navigation for tab and stack navigation, with a component library of reusable forms and cards designed so future feature requests reuse existing pieces rather than one-off screens.",
      resultsImpact:
        'The app gives the organization a single, structured channel for membership and drive coordination — a concrete piece of infrastructure for a volunteer organization, delivered as a real installable mobile app.',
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
      gallery: [
        '/project-images/nav-yuvak-mandal/screenshot-1.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-2.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-3.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-4.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-5.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-6.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-7.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-8.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-9.jpg',
        '/project-images/nav-yuvak-mandal/screenshot-10.jpg',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-staff-goodwork',
      slug: 'staff-goodwork-overtime-portal',
      title: 'Staff GoodWork — Overtime Management Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/staff-goodwork/screenshot-1.png',
      shortDescription:
      'Multi-unit HR overtime portal for RSWM Ltd. that automates OT pay calculation (monthly salary → daily → hourly → OT rate formula with a 4-hour minimum payable threshold) across a three-tier role hierarchy. Includes CSV bulk import, employee statements, department-wise payroll exports, audit trail, and an installer for rapid server deployment.',
      briefing:
        'Staff GoodWork is a PHP/MySQL HR portal that automates overtime calculation and reporting for organizations running multiple business units. It encodes the payroll formula (monthly salary → daily rate → hourly rate → OT rate, with a 4-hour minimum payable threshold) so every entry is calculated consistently, and it gives three tiers of admin (Super Admin / Central Admin / Unit Admin) appropriately scoped access to data and reports.',
      problemContext:
        "Calculating overtime pay by hand across dozens or hundreds of employees — each with a different monthly salary, shift, and weekly-off policy — is repetitive and error-prone. A single wrong formula in a shared spreadsheet can mispay an entire unit for a month, with no clean audit trail of who entered what or when. When HR operates across multiple branches, the problem compounds: each branch may be tracking OT in their own format with no consistent record for central payroll.",
      targetUsers:
        "Unit Admins who log and manage overtime for their own branch's employees day-to-day; Central Admins who need cross-unit visibility for consolidated payroll; Super Admins who manage the full system including master data, user creation, and all units; and finance teams who consume the monthly payroll exports.",
      challenge:
        "The challenge was encoding the real payroll rule — convert monthly basic salary ÷ 30 to a daily rate, ÷ 8 for hourly, × 2 for OT rate, with a 4-hour minimum payable threshold if actual OT is between 0 and 4 hours — into a system that Unit Admin staff can use correctly without understanding the formula, while keeping each unit's data isolated from other branches and giving higher roles an aggregated view.",
      solutionApproach:
        'The OT formula is implemented as a single centralized calculation applied automatically the moment overtime hours are logged — there is no manual rate entry at the data-entry step, removing any chance of arithmetic error. A three-tier role system (Super Admin / Central Admin / Unit Admin) scopes data visibility and management permissions, so the same portal serves branch-level data entry and organization-wide oversight without exposing other units\' records to Unit Admins. CSV bulk import allows units migrating from spreadsheets to onboard employee and overtime data in one step.',
      keyFeatures: [
        'Automatic OT pay calculation from monthly basic salary (formula: daily = salary ÷ 30, hourly = daily ÷ 8, OT rate = hourly × 2)',
        '4-hour minimum payable OT threshold (actual OT 0–4 hrs rounds up to 4 payable hours)',
        'Three-tier role-based access: Super Admin / Central Admin / Unit Admin',
        'Unit-scoped data isolation — Unit Admins see only their assigned branch',
        'Master data management: units, departments, sub-departments, positions, job bands, weekly-off policies',
        'CSV bulk import for employees and overtime entries (template provided)',
        'Employee statement export and monthly payroll CSV exports',
        'PDF output via browser print dialog',
        'Full audit trail of every data change (actor, action, before/after values)',
        'Installer script for fast deployment on a new server',
      ],
      uxDecisions:
        "Data entry screens stay close to how HR staff already think about the job: enter the date and hours worked, let the portal do the math. The OT rate is never shown at the point of entry — only in the summary and export — so data-entry staff aren't tempted to override it. Bulk CSV import exists specifically so units migrating from spreadsheets don't face a painful one-by-one re-entry process.",
      frontendEngineering:
        'Built with PHP and MySQL, with a responsive JavaScript-enhanced frontend designed to work reliably on the lower-spec shared desktops typical in HR back-offices — no heavy JS framework dependency, no slow initial bundle load. The backend follows a clean separation of controllers, services, and helpers, with the OT formula centralized in a single calculation function so any future policy change (e.g. a new minimum threshold) is a one-line update.',
      resultsImpact:
        'The portal turns a formula-and-spreadsheet-dependent monthly task into a consistent, rule-enforced process: every OT entry is calculated the same way every time, with a full audit trail and exportable payroll record. The role-scoped design means a Unit Admin in one branch cannot see or affect another branch\'s data, while Central and Super Admins see the whole picture.',
      client: 'Rswm Ltd.',
      date: '2026-07-01',
      role: 'Full-Stack Developer',
      tools: ['PHP', 'MySQL', 'JavaScript', 'CSS', 'CSV Import/Export'],
      skillsDemonstrated: [
        'PHP/MySQL application development with clean MVC structure',
        'Business-rule / payroll formula implementation',
        'Three-tier role-based access control with unit-scoped isolation',
        'CSV bulk import and export pipelines',
        'Audit trail design and implementation',
        'Report generation for non-technical end users (CSV, PDF)',
      ],
      gallery: [
        '/project-images/staff-goodwork/screenshot-1.png',
        '/project-images/staff-goodwork/screenshot-2.png',
        '/project-images/staff-goodwork/screenshot-3.png',
        '/project-images/staff-goodwork/screenshot-4.png',
        '/project-images/staff-goodwork/screenshot-5.png',
        '/project-images/staff-goodwork/screenshot-6.png',
        '/project-images/staff-goodwork/screenshot-7.png',
        '/project-images/staff-goodwork/screenshot-8.png',
        '/project-images/staff-goodwork/screenshot-9.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/staff-goodwork/?page=login',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-doccollect',
      slug: 'supplier-document-collection',
      title: 'DocCollect — Supplier Document Collection Portal',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/documents-collection/screenshot-1.png',
      shortDescription:
        'Supplier compliance document collection portal for RSWM Ltd. (PHP 8 / MySQL / PDO, Bootstrap 5): vendors log in with their vendor code and submit item-level certificates — ZDHC MRSL, RSL, GOTS, OEKO-TEX, MSDS, TDS, CAS — as uploads, "already available", "not applicable", or text. Admins get expiry tracking, CSV bulk upload with column auto-detection, Excel export reports, ZIP document download, and permission-granular roles.',
      briefing:
        'DocCollect is a supplier-facing portal that centralizes the certificates and compliance documents a manufacturer collects from its vendors. Each vendor receives a self-service login, sees the exact document checklist assigned to them, and submits each item in whatever form applies — a file upload, a declaration that it is already on record, or a not-applicable note. Administrators monitor submission and expiry status per unit and export the results for audits.',
      problemContext:
        'Supplier compliance documents normally arrive over email and WhatsApp, scattered across inboxes and drives. Nobody has a reliable view of which vendor has submitted which certificate, which documents are missing, or which are about to expire — so audits become a manual hunt through old messages, and vendors are repeatedly chased for the same paperwork.',
      targetUsers:
        'Vendor contacts who need a simple, code-based login and a clear checklist of what to submit; unit admins who chase and verify documents for their vendors; org/central admins who oversee multiple units; and a superadmin who manages the permission model and master data.',
      challenge:
        'The difficulty is the heterogeneity of the data. Every vendor has a different item list, each document item can legitimately be satisfied in different ways (upload, already on file, not applicable), and large vendors onboard dozens of items at once. The portal needed to model those per-item modes cleanly, enforce permission scoping between units, track expiry dates, and still let administrators bulk-load existing records through CSV rather than clicking through every row.',
      solutionApproach:
        'Built as server-rendered PHP 8 with PDO/MySQL and Bootstrap 5. A four-role model (superadmin / org_admin / unit_admin / vendor) sits on top of explicit permission toggles such as manage_units, manage_vendors, manage_items, bulk_upload, export_reports, download_documents, delete_documents, and reopen_documents, all enforced server-side. Vendors authenticate with their vendor code and see only their own item checklist; each item records its submission mode, file or text reference, and expiry date. Administrators can bulk-upload submissions from CSV with automatic column detection, export an Excel report across units, download a ZIP of documents for an audit, and reopen submitted items for correction.',
      keyFeatures: [
        'Role model: Super Admin / Org Admin / Unit Admin / Vendor with per-permission toggles',
        'Vendor self-service login by vendor code',
        'Item-level certificate submission with four modes: file upload, already available, not applicable, or free text',
        'Document types for ZDHC MRSL, RSL/MRSL declarations, GOTS, OEKO-TEX, MSDS, TDS, and CAS',
        'Expiry-date tracking per submitted document',
        'CSV bulk upload with automatic column detection',
        'Excel export compliance report and ZIP download of submitted documents',
        'Unit-scoped data isolation between admin roles',
        'Reopen submitted documents for correction and permission-gated deletion',
        'Organization / unit / vendor / item master data management',
      ],
      uxDecisions:
        'Vendors see a single checklist that mirrors how they think about compliance — one row per required item with an unambiguous mode selector, so they are never forced to fake an upload for something they simply do not have. Status is shown as plain submitted / pending / expiring states rather than raw database values. For administrators, CSV bulk upload exists specifically so onboarding an existing vendor does not mean re-entering years of documentation one file at a time.',
      frontendEngineering:
        'Plain PHP 8 with PDO prepared statements for every query, MySQL for persistence, and Bootstrap 5 (CDN) for a responsive, low-bandwidth interface that works on shared office desktops. All permission checks happen server-side per request, never only by hiding UI. Uploaded files are organized per vendor/item with controlled download paths, and the CSV importer detects and maps columns instead of requiring an exact template.',
      resultsImpact:
        'DocCollect turns a paper-and-messaging chase into a single source of truth: every vendor\'s required documents, submission mode, and expiry date are visible in one place; administrators can export an audit-ready report and download the actual documents in one action; and vendors submit through a portal instead of email attachments.',
      client: 'Rswm Ltd.',
      date: '2026-11-23',
      role: 'Full-Stack Developer',
      tools: ['PHP 8', 'MySQL', 'PDO', 'Bootstrap 5', 'JavaScript', 'CSV Import/Export', 'Excel Export'],
      skillsDemonstrated: [
        'PHP/MySQL application development with PDO prepared statements',
        'Permission-based role architecture enforced server-side',
        'Multi-mode document submission modelling (upload / declared / N/A / text)',
        'CSV bulk ingestion with automatic column detection',
        'Excel report export and ZIP document packaging',
        'Vendor-facing self-service UX for non-technical users',
      ],
      gallery: [
        '/project-images/documents-collection/screenshot-1.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/documents_collection/',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-employee-event-reminder',
      slug: 'employee-event-reminder',
      title: 'Employee Event Reminder — Birthday & Anniversary Email System',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/employee-reminder/screenshot-1.png',
      shortDescription:
      'Self-contained PHP 8 platform that auto-sends two personalised emails per employee event (birthday, marriage anniversary, work anniversary): a wish to the employee and individual notifications to every unit colleague. Features idempotent delivery (email_logs dedup table), per-unit sender identity, editable named-placeholder templates, Excel bulk import, rate-limited login, CSRF protection, and CLI-safe migration/seed tools.',
      briefing:
        'Employee Event Reminder is a PHP 8 web application and CLI cron tool that automatically sends two kinds of email for each employee life event (birthday, marriage anniversary, work anniversary): a warm personal wishing email to the employee themselves, and individual notification emails to every active colleague in the same unit. Each unit can have its own From address, and all templates are editable through the admin portal with named placeholders ({{employee_name}}, {{years_completed}}, etc.).',
      problemContext:
        "Large organizations with hundreds of employees across multiple units have no reliable way to ensure every birthday, work anniversary, or marriage anniversary is acknowledged — manually tracking these in a spreadsheet and remembering to send emails every day is a task that inevitably gets forgotten, especially for employees in other units or cities.",
      targetUsers:
        "HR administrators who manage employee records and reminder settings across the organization; Unit-level HR staff who manage their own unit's employees; and every employee who benefits from being wished on their event day — and from knowing when a colleague's event is coming up.",
      challenge:
        "The key technical challenge was designing idempotent delivery: the daily reminder script runs every 5–10 minutes (not just once at midnight), so it must check whether each (employee, event type, date, recipient) combination has already been sent before sending — re-running never double-sends. A secondary challenge was per-unit sender identity: HQ reminders should come from a central HR mailbox, while each branch unit's reminders come from that branch's own HR mailbox.",
      solutionApproach:
        'Every sent email is logged in an email_logs table keyed on (employee, event type, date, recipient). The cron script checks this table before sending — if a log entry exists for today, it skips. This makes running the cron every 5 minutes safe: it only acts once per event per recipient per day, regardless of how many times it runs. Per-unit sender identity is configured on each Unit record (sender email + name), falling back to the global SMTP configuration if none is set. All email content is editable through the portal via a template system with named placeholders replaced at send time.',
      keyFeatures: [
        'Tracks three event types: birthday, marriage anniversary, work anniversary',
        'Two email types per event: SELF (personal wish to the employee) and OTHERS (individual notification to every unit colleague — no CC/BCC)',
        'Per-unit From address and sender name (overrides global SMTP default)',
        'Idempotent delivery: email_logs table prevents any duplicate sends regardless of cron frequency',
        'Editable email templates with named placeholders ({{employee_name}}, {{spouse_name}}, {{years_completed}}, etc.)',
        'Configurable send time per reminder type (schedule each type at a different hour)',
        'SAME_UNIT or ALL_UNITS recipient scope per reminder type',
        'Employee bulk import via Excel (with column-mapping documentation)',
        'Multi-unit, multi-department, sub-department hierarchy',
        'Role-based access: superadmin, centraladmin, unit_admin with scoped permissions',
        'Audit log for all admin actions',
        'Email Logs view in admin portal for delivery history and troubleshooting',
        'Rate-limited login (5 failed attempts → 15-minute lockout)',
        'CSRF protection, bcrypt passwords, parameterized queries throughout',
        'CLI-safe migrate.php, seed.php, and health.php (refuse HTTP requests)',
      ],
      uxDecisions:
        "The two-email design (one to the employee, one to each colleague individually rather than CC/BCC) was a deliberate choice: BCC lists feel impersonal and expose the recipient list to any email client that shows headers. Individual emails let each colleague feel they're being personally informed. The configurable send time per reminder type lets HR schedule birthday wishes at 9 AM and work-anniversary notices at a different time, matching the organization's communication norms.",
      frontendEngineering:
        "Built on PHP 8.0+ (intentionally avoiding 8.1+-only syntax for broad XAMPP compatibility), MySQL/MariaDB, and PHPMailer 7.1.1 vendored directly — no Composer required. The application follows a clean MVC structure with a custom router, centralized authorization, and repository classes for all database access. Migrations run via CLI only (not over HTTP), with a dedicated limited-privilege database user for day-to-day operation.",
      resultsImpact:
        "The system ensures every employee event is acknowledged on the correct day, consistently, without anyone having to remember to do it — and that every colleague in the unit is personally notified, not just CC'd on a group email. The idempotent delivery design means it can be scheduled aggressively (every 5 minutes) without any risk of duplicate sends.",
      client: 'Rswm Ltd.',
      date: '2026-08-16',
      role: 'Full-Stack Developer',
      tools: ['PHP 8', 'MySQL', 'PHPMailer', 'JavaScript', 'Excel Import', 'Cron / Task Scheduler'],
      skillsDemonstrated: [
        'PHP 8 MVC application architecture with custom router and DI',
        'Idempotent transactional email delivery design',
        'Per-tenant sender identity and SMTP configuration',
        'Editable email template system with named placeholders',
        'Excel employee bulk import with validation',
        'Role-based access control with permission-scoped views',
        'CLI-safe database migration and seeding tools',
        'Cron job design for scheduled, idempotent background tasks',
        'Security hardening: CSRF, rate-limited login, bcrypt, parameterized queries',
      ],
      gallery: [
        '/project-images/employee-reminder/screenshot-1.png',
        '/project-images/employee-reminder/screenshot-2.png',
        '/project-images/employee-reminder/screenshot-3.png',
        '/project-images/employee-reminder/screenshot-4.png',
        '/project-images/employee-reminder/screenshot-5.png',
        '/project-images/employee-reminder/screenshot-6.png',
        '/project-images/employee-reminder/screenshot-7.png',
        '/project-images/employee-reminder/screenshot-8.png',
        '/project-images/employee-reminder/screenshot-9.png',
      ],
      liveUrl: 'https://apps.lnjbhilwara.com/employee-event-reminder/index.php?route=login',
      repoUrl: '',
      featured: true,
    },
    {
      id: 'proj-report-automation',
      slug: 'erp-report-automation-suite',
      title: 'ERP Report Automation — Budget, Production & Yarn Reports',
      categoryId: 'cat-web-software',
      coverImage: '/project-images/report-automation/screenshot-1.png',
      shortDescription:
        'Internal ERP reporting for an AS/400 (IBM i / Infor M3) environment: PHP 8.2 pages pull production, budget and inventory data over ODBC into a MySQL staging layer, reconcile budget vs commitment vs additional, and publish lot-wise, JV, yarn and customer-master reports with CSV export and scheduled email delivery.',
      briefing:
        'A suite of reporting pages used daily by plant, costing and finance teams. Each module queries the M3 ERP directly over ODBC, stages the result in MySQL, applies reconciliation and variance logic, and renders a filterable report in the browser. Several modules also build and email a fixed daily report, so shift meetings start from the same numbers.',
      problemContext:
        'The data lived in the ERP, but getting it out meant manual queries or ad-hoc spreadsheet pulls: budget versus commitment had to be reconciled by hand across cost centres, lot-wise mixing versus hand production was checked in separate extracts, and the daily yarn position was assembled each morning. Reports were slow to produce, easy to get wrong and hard to compare week to week.',
      targetUsers:
        'Plant and production managers tracking lot-wise yarn movement; costing and finance teams comparing budget, commitment and additional provisions; and the reporting staff who maintain and schedule the outputs.',
      challenge:
        'The ERP is authoritative but not convenient: legacy table structures, encoded dates and numeric codes, and queries that must be shaped before they are useful. The reports had to open fast enough for a meeting, run unattended every morning, and make clear how a number was derived — without writing to or risking the ERP itself.',
      solutionApproach:
        'Each report runs parameterised ODBC queries against the M3 production library, loads the results into a purpose-built MySQL staging table, and computes the business logic in SQL and PHP — budget, commitment and additional buckets for a division and financial year; lot-wise mixing versus hand-production variance; yarn issued by facility and item. A shared connection and helper layer keeps queries consistent, and the daily yarn module builds an emailed report from the previous day\'s figures on a schedule.',
      keyFeatures: [
        'Budget vs commitment vs additional analysis by division, year, cost centre and sub-code',
        'Lot-wise report comparing mixing quantity against hand production with variance percentage',
        'Daily yarn issued report generated from yesterday\'s ERP data and emailed automatically',
        'JV, NKH/MDP and digital report views for division-specific reporting',
        'Customer master report with search by code, name and status, preview and CSV export',
        'ODBC access to IBM i / Infor M3 with a MySQL staging and reconciliation layer',
        'Filter-driven reporting UI: division, year, cost centre, facility and item parameters',
        'Reusable procedural PHP helpers for query building, grouping and export',
      ],
      uxDecisions:
        'Reports are built around the question the user actually asks — what is committed against this budget, how much yarn moved yesterday — so each page opens with one filter row and returns a dense, printable table rather than a generic query builder. Totals and variance percentages sit next to the detail they summarize, and every report can be exported so it drops into an existing sheet or email without reformatting.',
      frontendEngineering:
        'PHP 8.2 procedural pages with Bootstrap 5 layouts, client-side validation and lightweight JavaScript for loading states. ODBC handles reads from the ERP; mysqli writes to the MySQL staging database, where reconciliation and variance logic run in SQL. CSV exports are generated server-side with dated filenames, and the scheduled modules run under cron with SMTP delivery.',
      resultsImpact:
        'The suite turned recurring spreadsheet work into a repeatable pipeline: budget and production numbers are consistent across teams, the yarn position reaches inboxes before the shift meeting, and customer data can be searched and exported without ERP access. The modules continue to run as internal tools for day-to-day plant and finance reporting.',
      client: 'Rswm Ltd.',
      date: '2026-08-17',
      role: 'Full-Stack Developer',
      tools: ['PHP 8.2', 'ODBC', 'IBM i (AS/400)', 'Infor M3', 'MySQL', 'Bootstrap 5', 'JavaScript', 'CSV Export', 'SMTP / Mailer', 'Cron'],
      skillsDemonstrated: [
        'Legacy ERP integration over ODBC (IBM i / Infor M3 schema)',
        'Staging and reconciliation layer in MySQL',
        'Budget, commitment and variance reporting logic',
        'Scheduled report generation and email automation',
        'Operational reporting UX with filters and CSV export',
        'Maintaining and extending a live production reporting suite',
      ],
      gallery: [
        '/project-images/report-automation/screenshot-1.png',
      ],
      liveUrl: '',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-socialhub',
      slug: 'socialhub-analytics-dashboard',
      title: 'SocialHub — Social Media Marketing Dashboard',
      categoryId: 'cat-ux-ui',
      coverImage: '/project-images/socialhub/screenshot-1.png',
      shortDescription:
      'Design-to-code implementation of a social media analytics dashboard Figma design system — eight full page routes (Overview, Analytics, Audience, Posts, Calendar, Messages, Reports, Settings) built in React/TypeScript/Vite with Recharts data visualisations, Tailwind CSS matched to Figma design tokens, and shared chart/card components reused across all pages.',
      briefing:
        'SocialHub is a social media marketing analytics dashboard taken from an existing Figma design system all the way through to a fully coded, componentized React + TypeScript application. It covers eight page routes with shared chart and card components, a platform-by-platform breakdown, a content calendar, an activity feed, audience analytics, and a reports page.',
      problemContext:
        'Social media teams typically check performance across several separate native platform dashboards, making it hard to see cross-platform trends, plan a content calendar in one place, or hand a single clean report to stakeholders.',
      targetUsers:
        'Social media managers and marketing teams who need a single dashboard to review engagement and growth, plan scheduled content, understand their audience, and export reports for stakeholders.',
      challenge:
        'The challenge here was specifically design-to-code fidelity: taking a detailed, already-designed Figma system — with its own spacing, type scale, chart styles, and calendar interactions — and reproducing it faithfully as a real, responsive, componentized codebase, not an approximation.',
      solutionApproach:
        'I translated the Figma design tokens (color, spacing, typography) directly into a Tailwind CSS configuration so the coded app matches the design system rather than drifting from it, then built out each page as its own route with shared chart and card components reused across pages for visual and behavioral consistency.',
      keyFeatures: [
        'Engagement & growth analytics charts (Recharts)',
        'Platform-by-platform performance breakdowns',
        'Content calendar for scheduled posts',
        'Activity feed',
        'Audience insights',
        'Messages inbox',
        'Exportable reports page',
        'Eight full page routes: Overview, Analytics, Audience, Posts, Calendar, Messages, Reports, Settings',
      ],
      uxDecisions:
        "Every chart and card follows the same visual language from the source Figma file, so switching between Analytics, Audience, and Reports feels like one coherent product. Component boundaries mirror the design system's own components so future design updates map onto specific code files instead of requiring a rewrite.",
      frontendEngineering:
        'Built with React, TypeScript, and Vite for a fast dev/build loop, Tailwind CSS for styling matched to Figma tokens, and Recharts for data visualizations — organized into clean, reusable components so each dashboard page composes from the same underlying building blocks.',
      resultsImpact:
        'The concrete deliverable is a fully working, responsive implementation of a previously design-only Figma system — proof of taking a product from visual design through to a real, running codebase without losing design fidelity.',
      client: 'Independent Product',
      date: '2026-02-05',
      role: 'UI Developer (Design-to-Code)',
      tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
      skillsDemonstrated: [
        'Design-to-code translation (Figma → React / Tailwind)',
        'React + TypeScript application architecture',
        'Design system / component library implementation',
        'Data visualization (Recharts)',
        'Dashboard / analytics UI design',
      ],
      gallery: [
        '/project-images/socialhub/screenshot-1.png',
        '/project-images/socialhub/screenshot-2.png',
        '/project-images/socialhub/screenshot-3.png',
        '/project-images/socialhub/screenshot-4.png',
        '/project-images/socialhub/screenshot-5.png',
        '/project-images/socialhub/screenshot-6.png',
        '/project-images/socialhub/screenshot-7.png',
        '/project-images/socialhub/screenshot-8.png',
      ],
      liveUrl: 'https://social-hub-p5xa.vercel.app/',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-bizmanager',
      slug: 'bizmanager-dashboard',
      title: 'BizManager — Business Management Dashboard',
      categoryId: 'cat-ux-ui',
      coverImage: '/project-images/bizmanager/screenshot-1.png',
      shortDescription:
      'Business management dashboard SPA with an animated collapsible sidebar (Framer Motion spring physics), auth-gated routing (RequireAuth), 9 full page routes including Project Detail and Team Member Detail pages, and a layered component stack of shadcn/ui, Radix UI, MUI, and Lucide React unified by Tailwind CSS v4.',
      briefing:
        'BizManager is a business management dashboard application built with React, TypeScript, and a rich component stack (shadcn/ui, MUI, Radix UI primitives) covering nine page routes: Dashboard, Analytics, Projects, Project Detail, Team, Team Member Detail, Notifications, and Settings. It features an animated collapsible sidebar, auth-gated routing, and polished micro-interactions via Framer Motion.',
      problemContext:
        'Internal business tools — project trackers, team directories, analytics dashboards — are often built as separate one-off tools or bare spreadsheets. A unified dashboard that puts projects, team, analytics, and notifications behind a single authenticated, navigable interface reduces context-switching and gives managers a consistent view of what\'s happening.',
      targetUsers:
        'Business managers and team leads who need a single interface to track active projects, review team availability, monitor analytics trends, and manage notifications — all in a unified, professionally designed application.',
      challenge:
        'The challenge was composing a coherent, polished UI from several component libraries (shadcn/ui, MUI, Radix UI) without visual inconsistency between them, while implementing smooth animated sidebar transitions, protected routing, and per-entity detail pages (Project Detail, Team Member Detail) that feel like a real product rather than a demo.',
      solutionApproach:
        'I structured the app with a RequireAuth wrapper guarding all dashboard routes and a DashboardLayout providing the collapsible sidebar, top nav, and user menu. Nine page routes compose from shared shadcn/ui and Radix UI components with Tailwind CSS styling. Framer Motion AnimatePresence handles the sidebar enter/exit animation. MUI icons supplement Lucide React for a rich icon set. Auth state is managed via an AuthContext with local-state simulation.',
      keyFeatures: [
        'Animated collapsible sidebar with spring physics (Framer Motion AnimatePresence)',
        'Auth-gated routing: RequireAuth wraps all dashboard pages, redirects to /login if unauthenticated',
        'Nine page routes: Dashboard, Analytics, Projects, Project Detail, Team, Team Member Detail, Notifications, Settings',
        'Project tracker with per-project detail page (/projects/:id)',
        'Team management with per-member detail page (/team/:id)',
        'Analytics page with data visualizations',
        'Notifications center',
        'Settings page',
        'User dropdown menu (profile, logout) in the top nav',
        'Active route highlighting in the sidebar',
        'shadcn/ui + Radix UI + MUI + Lucide React component stack',
        'Tailwind CSS v4 with shadcn theme tokens',
      ],
      uxDecisions:
        "The sidebar uses spring-physics animation (damping: 25, stiffness: 200) for a natural collapse feel rather than a linear slide. The user avatar/name/role are surfaced in both the sidebar footer and the top-nav dropdown, giving users persistent identity context. Active nav items use a filled background highlight rather than just a color change, making the current location unambiguous at a glance.",
      frontendEngineering:
        'Built with React + TypeScript and Vite. The component stack layers shadcn/ui primitives (built on Radix UI) with MUI icons and Lucide React, unified by Tailwind CSS. Framer Motion handles all animation. The router is React Router v7 with nested layouts — DashboardLayout wraps all authenticated routes as children, so the sidebar and topbar render once and page content slots in via Outlet.',
      resultsImpact:
        'The deliverable is a production-quality dashboard application with real navigation, auth, animated UI, and multiple feature pages — demonstrating the ability to compose a coherent product from a complex component stack without visual inconsistency.',
      client: 'Independent Product',
      date: '2026-08-12',
      role: 'UI Developer',
      tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'MUI', 'Framer Motion', 'React Router'],
      skillsDemonstrated: [
        'React + TypeScript SPA architecture with nested layouts',
        'Animated UI with Framer Motion (AnimatePresence, spring physics)',
        'Multi-library component stack composition (shadcn/ui + Radix UI + MUI)',
        'Auth-gated routing with RequireAuth and React Router',
        'Dashboard / analytics UI design',
        'Design system consistency across a rich component stack',
      ],
      gallery: [
        '/project-images/bizmanager/screenshot-1.png',
        '/project-images/bizmanager/screenshot-2.png',
        '/project-images/bizmanager/screenshot-3.png',
        '/project-images/bizmanager/screenshot-4.png',
        '/project-images/bizmanager/screenshot-5.png',
        '/project-images/bizmanager/screenshot-6.png',
        '/project-images/bizmanager/screenshot-7.png',
      ],
      liveUrl: 'https://biz-manager-psi.vercel.app/settings',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-jaykar-samaj',
      slug: 'jaykar-samaj-website',
      title: 'Jaykar Samaj — Community Organisation Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/jaykar-samaj/screenshot-1.png',
      shortDescription:
        'Bilingual website for Akhil Rajasthan Jaikar Samaj Vikas Sanstha — a Rajasthan-based social welfare organisation — with photo/video gallery, committee listings, seva karya section, and downloadable resources.',
      briefing:
        'A full informational website for Akhil Rajasthan Jaikar Samaj Vikas Sanstha, a community welfare organisation founded in Bhilwara, Rajasthan. The site presents the organisation\'s history, leadership committees, social welfare activities, photo gallery, video gallery, and contact details in a bilingual Hindi/English layout matching the organisation\'s identity.',
      problemContext:
        'The organisation needed a public-facing digital presence to share its history, committee structure, social welfare work, and gallery with members and the public across Rajasthan — a community that communicates primarily in Hindi.',
      targetUsers:
        'Community members, prospective members, and the general public across Rajasthan seeking information about the organisation\'s activities, leadership, and social welfare initiatives.',
      challenge:
        'Delivering a bilingual (Hindi/English) layout with multiple content-heavy sections — large photo and video galleries, nested committee listings, downloadable resources — while keeping navigation simple for a non-technical audience.',
      solutionApproach:
        'Designed a structured multi-page website with clear Hindi navigation labels and full Hindi-script body content, a responsive image gallery, embedded video gallery, and an admin panel for the organisation to self-manage content including gallery uploads, news, and committee member listings.',
      keyFeatures: [
        'Bilingual Hindi/English layout with full Hindi-script content',
        'Large photo gallery (90+ images) with lightbox viewer',
        'Embedded video gallery (YouTube integration)',
        'Committee and leadership pages: state, district, youth branch levels',
        'Seva karya (social work) listing page',
        'Downloadable resources section',
        'Contact page with map embed',
        'Admin panel for content management',
      ],
      uxDecisions:
        'Navigation labels are in Hindi to match the primary audience. The gallery is the highest-traffic section, so it loads lazily and shows a clean grid without captions by default. Committee pages use a card grid rather than a long table so the structure reads quickly on mobile.',
      frontendEngineering:
        'Built with HTML5, CSS3, JavaScript, and Bootstrap on the Versatile IT Solution platform with a custom CMS for gallery, news, and committee data management.',
      resultsImpact:
        'Delivered a live, maintained community website giving the organisation a credible public digital presence across Rajasthan, with ongoing self-service content updates through the admin panel.',
      client: 'Akhil Rajasthan Jaikar Samaj Vikas Sanstha',
      date: '2022-08-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'jQuery', 'CMS'],
      skillsDemonstrated: [
        'Bilingual (Hindi/English) website design',
        'Large gallery implementation with lazy loading',
        'Community/NGO website design',
        'Responsive mobile-first layout',
        'CMS-driven content management',
      ],
      gallery: [
        '/project-images/jaykar-samaj/screenshot-1.png',
        '/project-images/jaykar-samaj/screenshot-2.png',
        '/project-images/jaykar-samaj/screenshot-3.png',
        '/project-images/jaykar-samaj/screenshot-4.png',
        '/project-images/jaykar-samaj/screenshot-5.png',
      ],
      liveUrl: 'https://www.jaykarsamaj.in/home',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-maheshwari-dental',
      slug: 'maheshwari-dental-clinic',
      title: 'Maheshwari Dental Clinic — Healthcare Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/maheshwari-dental/screenshot-1.png',
      shortDescription:
        'Professional website for Dr. Sameer Maheshwari\'s dental clinic in Kota, Rajasthan — 30+ years senior Implantologist — with full treatment listings, facilities, gallery, and appointment contact.',
      briefing:
        'A professional healthcare website for Maheshwari Dental Clinic and Implant Centre, a dental practice in Kota, Rajasthan operated by Dr. Sameer Maheshwari, a senior Implantologist with 30+ years of experience. The site presents the clinic\'s full range of treatments, specialist facilities, doctor qualifications, patient gallery, and appointment contact.',
      problemContext:
        'The clinic needed a professional online presence to communicate its seniority, full range of treatments, and specialist qualifications to patients across the Kota and Hadoti region — going beyond a basic business listing to a content-rich healthcare website that builds credibility.',
      targetUsers:
        'Patients in Kota and surrounding areas looking for dental treatments, implants, cosmetic dentistry, or orthodontic care, and wanting to assess the clinic\'s credentials before booking an appointment.',
      challenge:
        'Presenting a comprehensive list of dental treatments (11+ procedures) and specialist facilities without overwhelming the visitor, while maintaining a clinical yet warm design that builds trust for a healthcare context.',
      solutionApproach:
        'Designed a structured multi-page site with a prominent "About Doctor" section establishing credentials (BDS, MDS Periodontology, MBA Hospital Management), a treatments index page with individual treatment descriptions, a facilities section covering four specialist areas, and a gallery page. The homepage leads with a benefit-focused hero and clear CTA.',
      keyFeatures: [
        'Hero with clear specialty positioning ("Best Dental Care Services")',
        '30+ years experience highlighted on homepage',
        'Doctor profile page with full qualification details',
        'Treatments index: Veneers, Whitening, Implants, Root Canal, Crowns & Bridges, Dentures, Extractions, Gum Contouring, and more',
        'Specialist facilities: Cosmetic Dentistry, Digital X-Ray, Dental Implant, Orthodontic Treatment',
        'Patient photo gallery (40+ images)',
        'Map-embedded contact page',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The homepage leads with the doctor\'s credentials and years of experience before showing treatments — for healthcare, trust in the practitioner comes before interest in the procedures. Treatment pages use plain-language descriptions to make technical terms accessible to non-medical visitors.',
      frontendEngineering:
        'Built with HTML5, CSS3, Bootstrap, and JavaScript with a CMS for gallery and treatment content management.',
      resultsImpact:
        'Delivered a credibility-first healthcare website that gives the clinic a professional online presence matching the seniority and specialist positioning of a 30+ year Implantologist practice.',
      client: 'Maheshwari Dental Clinic and Implant Centre',
      date: '2023-01-15',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'CMS'],
      skillsDemonstrated: [
        'Healthcare website design',
        'Trust-first content hierarchy for medical contexts',
        'Treatment and services page design',
        'Mobile-responsive layout',
        'CMS integration',
      ],
      gallery: [
        '/project-images/maheshwari-dental/screenshot-1.png',
        '/project-images/maheshwari-dental/screenshot-2.png',
        '/project-images/maheshwari-dental/screenshot-3.png',
        '/project-images/maheshwari-dental/screenshot-4.png',
        '/project-images/maheshwari-dental/screenshot-5.png',
        '/project-images/maheshwari-dental/screenshot-6.png',
      ],
      liveUrl: 'https://maheshwaridentalclinic.org.in/home',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-shree-nakoda-fincorp',
      slug: 'shree-nakoda-fincorp',
      title: 'Shree Nakoda Fin Corp — Finance & Loan Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/shree-nakoda-fincorp/screenshot-1.png',
      shortDescription:
        'Multi-page website for an NBFC-tied vehicle and personal loan company based in Bhilwara and Chittorgarh, with full loan services listing, EMI calculator, partner logos, and a career section.',
      briefing:
        'A professional website for Shree Nakoda Fin Corp, a vehicle and personal finance company in Bhilwara and Chittorgarh, Rajasthan, associated with Tiffany Finance Pvt. Ltd. The site covers all loan products, company background, NBFC partner information, and career opportunities, with an EMI calculator and multi-city contact details.',
      problemContext:
        'The company needed a credible web presence to present its range of financial products and NBFC partnership to customers and dealers across Bhilwara and Chittorgarh — building trust for a financial services brand where credibility and transparency are critical.',
      targetUsers:
        'Customers looking for vehicle finance (two-wheeler, three-wheeler, car, EV, pre-owned car) or personal/group loans in the Bhilwara–Chittorgarh region, and dealers seeking an associated financier.',
      challenge:
        'Presenting a financial services brand with multiple loan categories and a new NBFC association in a way that builds trust quickly — without being overly corporate or visually cold — for a regional audience.',
      solutionApproach:
        'Designed a clean, professional website leading with the company\'s 15+ years of experience and NBFC association, with a services section per loan type, partner logo strip, EMI calculator, career section, and two-city contact block.',
      keyFeatures: [
        'Services section covering 7 loan types: Two-Wheeler, Three-Wheeler, Car, EV, Pre-Owned Car, Personal Loan, Group Loan (Women Empowerment Program)',
        'NBFC association highlighted (Tiffany Finance Pvt. Ltd.)',
        'EMI calculator',
        'Partner/lender logo strip',
        'Career page',
        'Dual-city contact (Bhilwara & Chittorgarh offices)',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The "15 years experience" and NBFC tie-up are surfaced in the above-fold section — for a financial product, those credibility signals reduce hesitation faster than any product description. Services are presented as named icons rather than a text list so they scan quickly.',
      frontendEngineering:
        'Built with HTML5, CSS3, Bootstrap, and JavaScript on the Versatile IT Solution CMS platform.',
      resultsImpact:
        'Delivered a live, credibility-first financial services website giving the company a professional digital front door across its two-city operating area.',
      client: 'Shree Nakoda Fin Corp',
      date: '2022-06-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'CMS'],
      skillsDemonstrated: [
        'Financial services website design',
        'Trust-first content hierarchy',
        'Multi-location business presentation',
        'EMI calculator UI',
        'Responsive layout',
      ],
      gallery: [
        '/project-images/shree-nakoda-fincorp/screenshot-1.png',
        '/project-images/shree-nakoda-fincorp/screenshot-2.png',
        '/project-images/shree-nakoda-fincorp/screenshot-3.png',
        '/project-images/shree-nakoda-fincorp/screenshot-4.png',
        '/project-images/shree-nakoda-fincorp/screenshot-5.png',
      ],
      liveUrl: 'http://shreenakodafincorp.com/',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-unique-karauli',
      slug: 'unique-karauli',
      title: 'Unique Karauli — Multi-Category Business Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/unique-karauli/screenshot-1.png',
      shortDescription:
        'Business website for Unique, a multi-category company based in Karauli, Rajasthan, with responsive design and CMS-managed content.',
      briefing:
        'A professional business website for Unique, a company based in Karauli, Rajasthan. Designed and developed as a responsive multi-page informational site with admin-managed content.',
      problemContext:
        'The business needed a professional web presence to establish its credibility and reach online audiences in the Karauli region.',
      targetUsers:
        'Customers, partners, and stakeholders in the Karauli area looking for information about the company\'s offerings and contact details.',
      challenge:
        'Delivering a clean, professional design that works across device sizes for a regional business audience with varying internet speeds.',
      solutionApproach:
        'Built a lightweight, fast-loading multi-page website with a clear homepage structure, services section, and contact page, using Bootstrap for responsive layout and a CMS for ongoing content management.',
      keyFeatures: [
        'Responsive multi-page design',
        'Services and about sections',
        'Contact page with location details',
        'CMS-managed content',
        'Mobile-first layout',
      ],
      uxDecisions:
        'Prioritised fast load time and clear navigation for a regional audience accessing the site on mobile networks.',
      frontendEngineering:
        'Built with HTML5, CSS3, Bootstrap, and JavaScript on the Versatile IT Solution CMS platform.',
      resultsImpact:
        'Delivered a professional live website giving the business a credible online presence in the Karauli market.',
      client: 'Unique Karauli',
      date: '2022-09-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'CMS'],
      skillsDemonstrated: [
        'Regional business website design',
        'Responsive layout',
        'CMS integration',
        'Mobile-first design',
      ],
      gallery: [
        '/project-images/unique-karauli/screenshot-1.png',
      ],
      liveUrl: 'https://www.uniquekarauli.com/home',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-suit-wala',
      slug: 'suit-wala',
      title: 'Suit Wala — Men\'s Fashion & Suits Retail Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/suit-wala/screenshot-1.png',
      shortDescription:
        'E-commerce-style website for a Bhilwara-based men\'s fashion retailer selling 3-piece suits, blazers, Jodhpuri suits, and Kurta Pajamas — with a full product gallery, video gallery, and career section.',
      briefing:
        'A product-showcase website for Suit Wala, a leading men\'s fashion retailer established in 2011 in Bhilwara, Rajasthan, operated by Mr. Rakesh Singhvi with 13+ years of industry experience. The site presents the full range of men\'s wedding and formal wear — 3-piece suits, blazers, Jodhpuri suits, Kothi, and Kurta Pajama — with an extensive photo and video gallery.',
      problemContext:
        'The store\'s products are highly visual — colour, fabric quality, and style are the key purchase drivers — so the website needed to function as a strong visual showcase rather than a simple business listing, giving customers a sense of the range before visiting the showroom.',
      targetUsers:
        'Men and wedding shoppers in Bhilwara and surrounding areas looking for premium formal and wedding wear, and online browsers discovering the brand via search.',
      challenge:
        'Showcasing a wide product range (multiple categories: Kurta Pajama, Jodhpuri Suits, Blazers, 3-piece Suits) in a visually compelling way, with a video gallery that highlights the fabric quality and style that differentiates the brand.',
      solutionApproach:
        'Designed a product-grid layout with individual product pages and a two-gallery system — photo gallery and video gallery — to give visitors the closest possible experience to seeing the products in person. The homepage hero leads with aspirational fashion copy and the brand\'s key differentiators.',
      keyFeatures: [
        'Product catalogue: Kurta Pajama, Jodhpuri Suits, Blazers, 3-piece Suits, 4-piece Suits, Kothi',
        'Individual product detail pages',
        'Photo gallery',
        'Video gallery (YouTube integration)',
        'Career section',
        'Social media integration (Facebook, Instagram, YouTube)',
        'Map-embedded contact page',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The product grid uses large, portrait-format images to show the full suit — the cut and silhouette are what sells the product. The video gallery is a first-class navigation item, not hidden in a sub-menu, because video is the most effective medium for communicating fabric quality and movement.',
      frontendEngineering:
        'Built with HTML5, CSS3, Bootstrap, and JavaScript with a CMS for product and gallery management.',
      resultsImpact:
        'Delivered a visual-first retail website that functions as a 24/7 product showcase for a 13-year-old fashion brand, driving footfall to the Bhilwara showroom.',
      client: 'Suit Wala',
      date: '2022-11-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'CMS'],
      skillsDemonstrated: [
        'Retail/fashion website design',
        'Product catalogue and detail page design',
        'Video gallery integration',
        'Visual-first layout design',
        'Mobile-responsive layout',
      ],
      gallery: [
        '/project-images/suit-wala/screenshot-1.png',
        '/project-images/suit-wala/screenshot-2.png',
        '/project-images/suit-wala/screenshot-3.png',
        '/project-images/suit-wala/screenshot-4.png',
        '/project-images/suit-wala/screenshot-5.png',
      ],
      liveUrl: 'https://www.suitwalas.com/home',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-shubh-fabrics',
      slug: 'shubh-fabrics',
      title: 'Shubh Fabrics — Textile Manufacturing & Export Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/shubh-fabrics/screenshot-1.png',
      shortDescription:
        'Corporate website for Shubh Fabrics Limited (Ajay Sulz), a Bhilwara-based public limited company manufacturing, wholesaling, and exporting polyester, cotton, and suiting fabrics since 1988.',
      briefing:
        'A corporate product website for Shubh Fabrics Limited (brand: Ajay Sulz), a public limited company established in 1988 in Bhilwara, Rajasthan, engaged in manufacturing, wholesaling, and exporting polyester, cotton, textile, suiting, and shirt fabrics. The site presents the company\'s full product range, client logos, and contact information for domestic and international buyers.',
      problemContext:
        'As a manufacturing and export company with international reach, Shubh Fabrics needed a corporate website that communicates product range and brand credibility to wholesale buyers, export partners, and distributors — not just a local audience.',
      targetUsers:
        'Wholesale buyers, fabric distributors, and export partners in domestic and international markets looking to evaluate the company\'s product range and establish a business relationship.',
      challenge:
        'Presenting a B2B textile manufacturing company in a way that communicates scale, product breadth, and export credibility to an international buyer audience, while remaining accessible for local wholesale inquiries.',
      solutionApproach:
        'Designed a clean, corporate-positioned site with a product section covering five fabric categories, a client logo strip demonstrating established relationships, a gallery, and a contact page. The tagline ("Style for the leading personality in you") and hero imagery position the brand aspirationally within the fabric quality tier.',
      keyFeatures: [
        'Product catalogue: Polyester Fabric, Cotton Fabric, Textile Fabric, Suiting Fabric, Shirt Fabric',
        'Individual product detail pages',
        'Client logo strip',
        'Photo gallery',
        'Career section',
        'Contact page with full address (Basant Vihar, Bhilwara)',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The client logo strip is positioned prominently on the homepage — for a B2B textile company, established client relationships are the strongest credibility signal. Product categories use large fabric-texture images rather than catalogue-style small swatches to convey quality.',
      frontendEngineering:
        'Built with HTML5, CSS3, Bootstrap, and JavaScript with a CMS for product and gallery management.',
      resultsImpact:
        'Delivered a corporate-grade web presence for a 35+ year manufacturing company, supporting domestic and international wholesale outreach.',
      client: 'Shubh Fabrics Limited (Ajay Sulz)',
      date: '2022-10-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'CMS'],
      skillsDemonstrated: [
        'B2B / manufacturing corporate website design',
        'Product catalogue design',
        'Export/international-audience positioning',
        'Client logo and social proof design',
        'Responsive layout',
      ],
      gallery: [
        '/project-images/shubh-fabrics/screenshot-1.png',
        '/project-images/shubh-fabrics/screenshot-2.png',
        '/project-images/shubh-fabrics/screenshot-3.png',
        '/project-images/shubh-fabrics/screenshot-4.png',
        '/project-images/shubh-fabrics/screenshot-5.png',
      ],
      liveUrl: 'https://shubhfabrics.com/home',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-happy-life-care',
      slug: 'happy-life-care',
      title: 'Happy Life Care — Direct Selling Healthcare Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/happy-life-care/screenshot-1.png',
      shortDescription:
        'Full-featured website and distributor portal for a direct-selling healthcare company in Gujarat, with product catalogue, distributor login, member joining, photo/video gallery, and downloads.',
      briefing:
        'A multi-section website and distributor web portal for Happy Life Care, a direct-selling healthcare company based in Bhavnagar, Gujarat. The site covers the company\'s full herbal healthcare product catalogue, business opportunity presentation, distributor login and member joining portal, legal documents, photo and video gallery, and downloadable business resources.',
      problemContext:
        'Direct-selling companies need two distinct audiences served from the same website — retail customers browsing products, and existing or prospective distributors accessing the business opportunity, member portal, and compliance documents. The site needed to serve both clearly without one audience experience undermining the other.',
      targetUsers:
        'Retail customers interested in the company\'s herbal health products; existing distributors who need to log in, access downloads, and manage their business; and prospective distributors evaluating the income opportunity.',
      challenge:
        'Balancing the product/lifestyle presentation for retail customers with the structured business-opportunity and compliance content required for a direct-selling company — including legal documents (DSA terms, privacy policy, disclaimer) and a distributor member portal — without the site feeling split between two brands.',
      solutionApproach:
        'Designed a homepage that leads with the product benefit story and business opportunity, with clear CTA paths to both "Login" (existing distributors) and "Join Us" (prospective distributors). Products, gallery, legal, and download pages are all accessible from the main nav. The distributor portal is integrated via a login-gated section.',
      keyFeatures: [
        'Product catalogue: 15+ herbal healthcare products (Daily Churan, Protein Powder, Noni, Hair Oil, Toothpaste, etc.)',
        'Business opportunity section',
        'Distributor login portal',
        'Member joining / registration flow',
        'Photo gallery and video gallery',
        'PDF downloads (business profile, legal documents)',
        'Legal compliance pages: Privacy Policy, DSA Terms, Disclaimer, Shipping',
        'Multi-language hero content (Hindi + English)',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The Login and Join Us buttons are surfaced in the top nav on every page — for a direct-selling site, the distributor conversion funnel is as important as the retail product funnel. Legal and compliance pages are accessible from the footer to meet direct-selling regulatory requirements without cluttering the main navigation.',
      frontendEngineering:
        'Built on the Versatile IT Solution CMS platform with ASP.NET for the distributor portal, member joining, and PDF download functionality.',
      resultsImpact:
        'Delivered a live direct-selling platform serving dual audiences — retail customers and distributors — with full product catalogue, business opportunity, member portal, and regulatory compliance content in a single unified website.',
      client: 'Happy Life Care',
      date: '2023-02-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'ASP.NET', 'CMS'],
      skillsDemonstrated: [
        'Direct-selling / MLM website design',
        'Dual-audience (retail + distributor) UX design',
        'Member portal and login/join flow design',
        'Legal compliance page design',
        'Product catalogue design',
        'Responsive layout',
      ],
      gallery: [
        '/project-images/happy-life-care/screenshot-1.png',
        '/project-images/happy-life-care/screenshot-2.png',
      ],
      liveUrl: 'https://happylifecare.in/',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-agw-lifecare',
      slug: 'agw-lifecare',
      title: 'AGW Lifecare Solutions — Direct Selling Healthcare Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/agw-lifecare/screenshot-1.png',
      shortDescription:
        'Corporate website and distributor portal for AGW Lifecare Solutions Pvt. Ltd., a direct-selling herbal healthcare company based in Dehradun, with product catalogue, franchise login, member joining, and full legal compliance pages.',
      briefing:
        'A multi-section website and distributor portal for AGW Lifecare Solutions Pvt. Ltd., a direct-selling herbal healthcare company headquartered in Dehradun, Uttarakhand. The site covers the company\'s healthcare product catalogue, business opportunity, franchise and member portals, photo gallery (distributor recognition), and full legal/compliance documentation.',
      problemContext:
        'AGW Lifecare needed a website that serves three distinct audiences simultaneously: retail customers evaluating products, distributors needing to log in and manage their business, and prospective franchise partners evaluating the business opportunity — each with different intent and different content needs.',
      targetUsers:
        'Retail customers exploring herbal healthcare products; existing distributors and franchisees accessing the member portal; and prospective distributors/franchise partners evaluating the income opportunity across North India.',
      challenge:
        'Designing a site that clearly routes three different audience types (customers, members, franchise partners) while maintaining a unified brand identity, meeting direct-selling regulatory compliance requirements, and running a photo gallery that recognises distributor achievements.',
      solutionApproach:
        'Designed a homepage that leads with the product and lifestyle story, with three prominent access points: Login, Franchise Login, and Join Us. The photo gallery doubles as a distributor recognition showcase, which is a motivation and recruitment tool for the network. Legal compliance pages (Privacy, Shipping, Terms, Disclaimer, FAQ) are linked from footer and a dedicated Legals section.',
      keyFeatures: [
        'Product catalogue: 8+ herbal healthcare products (He Revive, She Revive, Facewash, Onion Oil, Tulsi Drop, Digestive Powder, Goat Milk Shampoo, etc.)',
        'Business opportunity section with 20+ years experience highlight',
        'Member login portal',
        'Franchise login portal',
        'Member joining / registration flow',
        'Photo gallery: distributor recognition showcase',
        'Video gallery',
        'PDF downloads (business profile)',
        'Legal compliance pages: Privacy Policy, Shipping, Terms, Disclaimer, FAQ, Grievance',
        'Income Tax notice (PAN-Aadhaar link) banner',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'Three separate access CTAs (Login, Franchise Login, Join Us) are surfaced at the top of every page to make the routing decision immediate and unambiguous for each visitor type. The photo gallery features named distributor achievements rather than generic lifestyle images, which serves as both proof-of-results and a network recruitment tool.',
      frontendEngineering:
        'Built on the Versatile IT Solution CMS platform with ASP.NET for the member and franchise panels, joining flow, and PDF download functionality.',
      resultsImpact:
        'Delivered a live direct-selling platform with separate access paths for three audience types, full product and opportunity content, regulatory compliance documentation, and a distributor recognition gallery serving the North India network.',
      client: 'AGW Lifecare Solutions Pvt. Ltd.',
      date: '2023-03-15',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'ASP.NET', 'CMS'],
      skillsDemonstrated: [
        'Direct-selling / MLM website design',
        'Multi-audience (customer + member + franchise) UX routing',
        'Member and franchise portal design',
        'Distributor recognition gallery design',
        'Legal compliance page architecture',
        'Responsive layout',
      ],
      gallery: [
        '/project-images/agw-lifecare/screenshot-1.png',
        '/project-images/agw-lifecare/screenshot-2.png',
        '/project-images/agw-lifecare/screenshot-3.png',
      ],
      liveUrl: 'http://www.agwlifecare.com/',
      repoUrl: '',
      featured: false,
    },
    {
      id: 'proj-novabiz-global',
      slug: 'novabiz-global',
      title: 'Novabiz Global — Direct Selling Platform & Website',
      categoryId: 'cat-web-design',
      coverImage: '/project-images/novabiz-global/screenshot-1.png',
      shortDescription:
        'Website and member portal for Novabiz Global Pvt. Ltd., a Gurugram-based ISO 9001:2015 certified direct-selling company, with 40+ product catalogue, franchise and member login, QR payment, and mobile app download links.',
      briefing:
        'A full-featured website and member portal for Novabiz Global Pvt. Ltd., an ISO 9001:2015 certified direct-selling company headquartered in Gurugram, Haryana. The site serves retail customers, existing members, and prospective distributors with a 40+ product catalogue, business opportunity content, franchise and member login portals, photo and video galleries, legal compliance pages, and quick links to mobile app and QR-based payment.',
      problemContext:
        'Novabiz Global operates a national direct-selling network and needed a website that could simultaneously serve product customers, manage distributor recruitment, provide member and franchise portal access, and meet regulatory compliance requirements for a direct-selling entity — all while projecting an ISO-certified, professional brand.',
      targetUsers:
        'Retail customers evaluating healthcare and wellness products; existing distributors and members needing portal access; prospective franchise partners evaluating the business; and the company\'s national distributor network across India.',
      challenge:
        'Designing a clean, professional website for a company with 40+ products, multiple user types (retail/member/franchise), a national audience, and strict direct-selling regulatory requirements — without the page feeling overloaded or the compliance content undermining the brand appeal.',
      solutionApproach:
        'Structured the site around a multi-tab homepage that routes visitor types early: product shoppers to the catalogue, members to login, prospects to the opportunity section. The 40+ product grid is paginated and visually dense. Legal compliance section (Security & Privacy, Terms, Grievance, Social Media Policy, Shipping Policy) is comprehensive and accessible from the footer. Quick Pay QR code and app store links are surfaced prominently for existing members.',
      keyFeatures: [
        '40+ product catalogue (health supplements, personal care, nutrition)',
        'ISO 9001:2015 certification highlighted',
        'Member login and franchise login portals',
        'Register as Franchise flow',
        'Member joining / registration flow',
        'Photo gallery and video gallery',
        'PDF downloads section',
        'QR code for quick payment (member transactions)',
        'Google Play Store and App Store download links',
        'Legal compliance pages: Privacy, Terms, Grievance, Social Media Policy, Shipping Policy',
        'Dual customer care numbers (North India + general)',
        'Mobile-responsive layout',
      ],
      uxDecisions:
        'The Quick Pay QR code and app download links are surfaced in the footer — existing members need fast access to these utilities, and putting them in the nav would confuse first-time visitors. The product grid uses compact cards with category grouping to make 40+ products browsable without a full e-commerce filter UI.',
      frontendEngineering:
        'Built on the Versatile IT Solution CMS platform with ASP.NET for the member portal, franchise panel, and joining flow functionality.',
      resultsImpact:
        'Delivered a national-scale direct-selling platform website for an ISO-certified company, serving multi-audience needs with full product catalogue, member portal, compliance documentation, and QR payment and app access.',
      client: 'Novabiz Global Pvt. Ltd.',
      date: '2023-05-01',
      role: 'Front-End Developer & Product Designer',
      tools: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'ASP.NET', 'CMS'],
      skillsDemonstrated: [
        'Direct-selling platform website design',
        'Large product catalogue design (40+ products)',
        'Multi-audience portal routing (customer / member / franchise)',
        'QR payment and app download integration',
        'Legal compliance page architecture for direct-selling entities',
        'Responsive layout for national audience',
      ],
      gallery: [
        '/project-images/novabiz-global/screenshot-1.png',
        '/project-images/novabiz-global/screenshot-2.png',
      ],
      liveUrl: 'https://novabizglobal.com/',
      repoUrl: '',
      featured: false,
    },

  ],
}

export default defaultContent
