import React from 'react'
import usePageMeta from '../hooks/usePageMeta.js'

/* ─── tiny helpers ─────────────────────────────────────────── */
function Section({ id, label, children }) {
  return (
    <section id={id} className="border-t border-ink/10 pt-10">
      <p className="eyebrow mb-4 text-brass">{label}</p>
      {children}
    </section>
  )
}

function Tag({ children }) {
  return (
    <span className="inline-block rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-ink/70">
      {children}
    </span>
  )
}

function Job({ role, company, period, children }) {
  return (
    <div className="mb-8 last:mb-0">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">{role}</h3>
          <p className="font-body text-sm font-medium text-brass">{company}</p>
        </div>
        <span className="shrink-0 font-mono text-xs text-ink/45">{period}</span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {children}
      </ul>
    </div>
  )
}

function Li({ children }) {
  return (
    <li className="flex gap-2 font-body text-sm text-ink/70 leading-relaxed">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
      <span>{children}</span>
    </li>
  )
}

function Project({ name, stack, children }) {
  return (
    <div className="mb-8 rounded-2xl border border-ink/10 bg-white p-6 last:mb-0">
      <h3 className="font-display text-base font-semibold text-ink">{name}</h3>
      <p className="mt-1 font-mono text-xs text-ink/45">{stack}</p>
      <ul className="mt-3 space-y-1.5">
        {children}
      </ul>
    </div>
  )
}

export default function Resume() {
  usePageMeta(
    'Resume',
    'Full-Stack Developer resume of Rahul Mathur — React 19, Next.js, React Native, NestJS, Fastify, Node.js, PHP, PostgreSQL, Prisma, TypeScript.'
  )

  return (
    <div className="bg-paper">
      {/* ── Hero ────────────────────────────────────────────── */}
      <div className="border-b border-ink/10 bg-ink text-paper">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow text-brass">Résumé</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl">
            Rahul Mathur
          </h1>
          <p className="mt-3 font-body text-lg text-paper/70">
            Full-Stack Developer · Enterprise Web, APIs & Mobile Apps
          </p>

          {/* contact row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-sm text-paper/60">
            <span>Bhilwara, Rajasthan, India</span>
            <span className="hidden sm:inline text-paper/25">·</span>
            <a href="tel:+918949576772" className="hover:text-brass transition-colors">+91 89495 76772</a>
            <span className="hidden sm:inline text-paper/25">·</span>
            <a href="mailto:rahulmathur04rm@gmail.com" className="hover:text-brass transition-colors">rahulmathur04rm@gmail.com</a>
            <span className="hidden sm:inline text-paper/25">·</span>
            <a href="https://www.linkedin.com/in/rahul-mathur-a38349217" target="_blank" rel="noreferrer" className="hover:text-brass transition-colors">LinkedIn</a>
            <span className="hidden sm:inline text-paper/25">·</span>
            <a href="https://github.com/Rahul-428" target="_blank" rel="noreferrer" className="hover:text-brass transition-colors">GitHub</a>
            <span className="hidden sm:inline text-paper/25">·</span>
            <a href="https://www.behance.net/rahulmathur17/" target="_blank" rel="noreferrer" className="hover:text-brass transition-colors">Behance</a>
          </div>

          {/* download btn */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/Rahul-Mathur-CV.pdf"
              download="Rahul-Mathur-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-2.5 font-body text-sm font-medium text-ink transition-opacity hover:opacity-90 print:hidden"
            >
              ↓ Download CV (PDF)
            </a>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-2.5 font-body text-sm font-medium text-paper/80 transition-colors hover:border-brass hover:text-brass print:hidden"
            >
              ⎙ Print / Save as PDF
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="container-page py-14 md:py-20">
        <div className="mx-auto max-w-4xl space-y-12">

          {/* Summary */}
          <Section id="summary" label="Professional Summary">
            <p className="font-body text-base leading-relaxed text-ink/75 max-w-3xl">
              Full-Stack Developer with 4+ years of experience designing and shipping production web platforms, REST APIs, and cross-platform mobile applications. Delivered enterprise systems for contract-labour payroll, fire-safety compliance, supplier document management, HR operations, and knowledge sharing. Works end-to-end across the TypeScript/React ecosystem (React 19, Next.js, React Native/Expo, TanStack, Tailwind, shadcn/ui) and Node.js backends (NestJS, Fastify, Express) with PostgreSQL/Prisma and Sequelize — and is equally productive in PHP 8/MySQL. Strong in granular RBAC and permission matrices, secure authentication (JWT, hashed opaque sessions, scrypt/bcrypt), audit logging, statutory payroll engines, payment gateways (Razorpay orders, subscriptions, idempotent webhooks), Excel import/export reporting, offline-first mobile sync, and deployment to Linux hosting, cPanel, Docker, and Google Play. A product-design background (Figma, Adobe XD) enables efficient design-to-code execution with attention to usability and maintainable architecture.
            </p>
          </Section>

          {/* Highlights */}
          <Section id="highlights" label="Career Highlights">
            <ul className="max-w-3xl space-y-2">
              <Li>Shipped 25+ web, mobile, and platform projects across manufacturing, HR and payroll, compliance, real estate, healthcare, retail, trading, and community sectors.</Li>
              <Li>Engineered a contractor-workforce ERP with Excel attendance import, statutory payroll (PF 12% on a ₹15,000 wage ceiling, ESIC, PT, LWF, TDS), a five-stage approval workflow, and a 36-permission RBAC model.</Li>
              <Li>Built a three-part fire-safety compliance platform — Express API, React admin console, and offline-first Expo scanner — unified by QR asset identity and audit-ready PDF/Excel exports.</Li>
              <Li>Re-platformed a legacy PHP learning portal to React 19 + Fastify 5 + PostgreSQL 18 with hardened session authentication, scoped bulk upload, and XLSX/CSV reporting.</Li>
              <Li>Integrated Razorpay one-time orders, recurring subscriptions, and idempotent webhooks, including UPI-screenshot verification via Tesseract OCR.</Li>
              <Li>Published Android applications to Google Play and deployed production web systems to cPanel/hPanel, FTP/SFTP, and Docker environments.</Li>
            </ul>
          </Section>

          {/* Skills */}
          <Section id="skills" label="Technical Skills">
            <div className="space-y-5">
              {[
                {
                  cat: 'Frontend',
                  items: ['React 19', 'Next.js', 'TypeScript', 'JavaScript (ES2022+)', 'TanStack Query', 'TanStack Router', 'TanStack Table', 'Redux Toolkit', 'Zustand', 'React Hook Form', 'Zod', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Bootstrap 5', 'HTML5', 'CSS3', 'Vite', 'Recharts', 'Chart.js', 'Responsive Design', 'Vue.js'],
                },
                {
                  cat: 'Backend & APIs',
                  items: ['Node.js', 'NestJS', 'Express.js', 'Fastify', 'PHP 8', 'REST APIs', 'tRPC', 'Swagger / OpenAPI', 'JWT', 'Session Auth', 'File Uploads', 'Rate Limiting'],
                },
                {
                  cat: 'Databases & Data',
                  items: ['PostgreSQL', 'MySQL', 'Prisma', 'Sequelize', 'PDO', 'MongoDB', 'SQL Schema Design', 'Migrations', 'Parameterised SQL'],
                },
                {
                  cat: 'Mobile',
                  items: ['React Native', 'Expo', 'Expo Router', 'Android', 'Google Play Console', 'OTP Authentication', 'Push Notifications', 'Offline-First Sync', 'Camera / QR Scanning'],
                },
                {
                  cat: 'Security',
                  items: ['JWT Access & Refresh Tokens', 'Opaque Session Tokens (Hashed at Rest)', 'BCrypt', 'scrypt', 'CSRF Protection', 'HttpOnly Cookies', 'Input Validation', 'Prepared Statements', 'Audit Logging', 'Account Lockout'],
                },
                {
                  cat: 'Payments & Integrations',
                  items: ['Razorpay Orders', 'Razorpay Subscriptions', 'Webhooks', 'UPI / QR Payments', 'Tesseract OCR', 'PHPMailer / SMTP', 'OTP / SMS', 'Third-Party REST APIs'],
                },
                {
                  cat: 'Reporting & Data Exchange',
                  items: ['Excel Import/Export (xlsx, ExcelJS)', 'CSV', 'PDF Reports', 'Dashboard Analytics', 'DataTables'],
                },
                {
                  cat: 'Architecture',
                  items: ['Monorepos', 'Multi-Tenant / Scoped Data Access', 'Permission Matrices (RBAC)', 'Payroll Rule Engines', 'Approval Workflows', 'Email Outbox Pattern', 'Database Migration Runners'],
                },
                {
                  cat: 'Deployment & Tools',
                  items: ['Docker', 'cPanel', 'hPanel', 'FTP/SFTP', 'Domain & SSL', 'Environment Configuration', 'Production Builds', 'Cron Jobs', 'Git', 'GitHub', 'Postman', 'Figma', 'Adobe XD', 'Design Systems', 'Agile / Scrum'],
                },
              ].map(({ cat, items }) => (
                <div key={cat} className="flex flex-col gap-2 sm:flex-row sm:gap-6">
                  <p className="w-44 shrink-0 font-body text-xs font-semibold uppercase tracking-widest text-ink/40 pt-1">{cat}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((t) => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Experience */}
          <Section id="experience" label="Professional Experience">
            <Job role="Full-Stack Developer" company="RSWM Ltd." period="2023 – Present">
              <Li>Designed and delivered enterprise internal platforms — contractor workforce and payroll, labor management, fire-safety compliance, supplier document collection, HR portals, and a knowledge-sharing portal — used daily across multiple business units.</Li>
              <Li>Architected API-first applications with React 19/TypeScript frontends and Node.js (NestJS/Fastify/Express) or PHP backends over PostgreSQL and MySQL, including relational schema design, migrations, and Prisma/Sequelize data layers.</Li>
              <Li>Implemented granular role-based access control (up to 36 permissions), unit-scoped data isolation, JWT and hardened session authentication, audit logging, and server-side authorization enforced on every request.</Li>
              <Li>Built payroll and business-rule engines encoding statutory deductions (PF, ESIC, professional tax, LWF, TDS) and overtime, with multi-stage approval workflows and complete audit trails.</Li>
              <Li>Developed Excel/CSV import pipelines with row-level validation, plus Excel/PDF reporting, dashboards, and analytics for HR, payroll, attendance, and compliance teams.</Li>
              <Li>Owned deployment and production support across Linux hosting, cPanel/hPanel, domain and SSL configuration, Docker, cron jobs, performance troubleshooting, and Google Play releases.</Li>
            </Job>

            <Job role="Front-End Developer & Product Designer" company="Versatile Prime Infosoft Pvt. Ltd." period="2021 – 2023">
              <Li>Designed and developed 20+ responsive websites and digital interfaces using HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, and jQuery.</Li>
              <Li>Built mobile-first interfaces and reusable components focused on responsive behavior, usability, and consistent user experience.</Li>
              <Li>Collaborated with frontend and backend developers to deliver complete web-based product solutions.</Li>
              <Li>Participated in client discussions and requirement-gathering sessions and translated business requirements into functional UI solutions.</Li>
              <Li>Created wireframes, prototypes, user flows, and interface designs using Figma and Adobe XD.</Li>
            </Job>
          </Section>

          {/* Selected projects */}
          <Section id="projects" label="Selected Full-Stack Projects">
            <Project
              name="Contractor Workforce — Attendance, Payroll & Wage ERP"
              stack="React 19 · TypeScript · NestJS · Prisma · PostgreSQL · TanStack Query · Zustand · Tailwind CSS · shadcn/ui · Docker"
            >
              <Li>Built a multi-tenant contractor-labour ERP covering the organization → unit → contractor → department hierarchy, employee masters with PF/ESIC applicability, leave, and audit logging across a 35+ table schema.</Li>
              <Li>Implemented an Excel IN/OUT attendance importer that validates and normalizes DD-MM-YYYY dates, HH.MM times, and status codes (PP/A/WO/HL/OT) with row-level error preview before commit.</Li>
              <Li>Engineered a statutory payroll engine (PF 12% on a ₹15,000 ceiling, ESIC 0.75%/3.25% under ₹21,000 gross, PT slabs, LWF, TDS, advances, overtime) driving a Draft → Calculated → Verified → Approved → Finalized workflow.</Li>
              <Li>Delivered attendance, wage-sheet, overtime, leave, bank-payment, and payroll-summary reports with Excel/CSV export and a Swagger-documented REST API.</Li>
            </Project>

            <Project
              name="Labor Management System — Enterprise Workforce Platform"
              stack="React · Node.js · Express · PostgreSQL · Sequelize · Redux Toolkit · React Query"
            >
              <Li>Developed an enterprise workforce-management platform covering employee management, attendance, overtime, recruitment, contractor performance, labor-loss analysis, alerts, reporting, and workforce forecasting.</Li>
              <Li>Implemented organization and unit-based RBAC, JWT authentication, refresh-token management, audit logging, validation, and scoped data access.</Li>
              <Li>Built dashboards, reporting workflows, Excel import/export functionality, scheduled jobs, and rule-based workforce forecasting incorporating operational and seasonal factors.</Li>
              <Li>Designed a structured backend architecture with controllers, services, middleware, database migrations, and centralized access-scope management.</Li>
            </Project>

            <Project
              name="Fire & Safety Asset Management System"
              stack="React · TypeScript · Vite · Tailwind CSS · Node.js · Express 5 · Sequelize · PostgreSQL · React Native · Expo"
            >
              <Li>Built a three-part enterprise platform consisting of a React admin console, Express/PostgreSQL API, and React Native/Expo mobile scanner for fire-safety asset management.</Li>
              <Li>Developed QR-based asset identity, inspections, service records, notifications, audit logs, device registration, reporting, and technician workflows.</Li>
              <Li>Implemented offline-first mobile capture with a queued sync layer that retries on reconnect, plus authenticated photo access and unit-scoped authorization.</Li>
              <Li>Built exception-driven admin dashboards (TanStack Query, Recharts), JWT access/refresh authentication, migration runner, and audit-ready PDF/Excel exports.</Li>
            </Project>

            <Project
              name="LNJ Knowledge Sharing & Self-Learning Portal"
              stack="React 19 · TypeScript · Fastify 5 · PostgreSQL 18 · TanStack Router/Query/Table · Zod · Tailwind CSS · shadcn/ui · ExcelJS"
            >
              <Li>Re-platformed a legacy PHP learning portal into a React 19 + Fastify 5 + PostgreSQL 18 application with a public, no-login knowledge catalogue and a four-role permission matrix.</Li>
              <Li>Implemented opaque session authentication (SHA-256-hashed tokens in HttpOnly cookies), scrypt password hashing, rate limiting, and account lockout.</Li>
              <Li>Built scoped bulk upload with validation, XLSX/CSV report exports via ExcelJS, a database-backed email outbox, and an administrative audit log over parameterised raw SQL with a custom migration runner.</Li>
              <Li>Delivered a typed SPA architecture with TanStack Router/Query/Table, React Hook Form + Zod validation, and Recharts usage analytics.</Li>
            </Project>

            <Project
              name="Trade Mania — Market Signals Mobile App"
              stack="React Native · Expo · TypeScript"
            >
              <Li>Developed a mobile market-information application featuring market indices, trading signals, financial news, charts, AI-assisted features, subscriptions, and push notifications.</Li>
              <Li>Built reusable data-dense mobile components including market cards, signal cards, and statistical UI components.</Li>
              <Li>Integrated backend services and APIs and implemented authentication, local persistence, notification handling, and mobile-specific workflows.</Li>
              <Li>Worked with Android-specific storage and notification requirements and prepared mobile applications for production deployment.</Li>
            </Project>
          </Section>

          {/* Additional Projects */}
          <Section id="additional" label="Additional Project Experience">
            <div className="space-y-6">
              {[
                {
                  name: 'Axis — Real Estate Platform',
                  stack: 'TypeScript · React · Next.js · React Native · Fastify · tRPC · Prisma · PostgreSQL',
                  points: [
                    'Built a multi-application real-estate platform spanning web, mobile, API, and marketing apps within a shared TypeScript monorepo.',
                    'Implemented property search and filtering, saved listings, authentication, user conversations, and AI-assisted discovery with typed tRPC contracts, Prisma relationships, rate limiting, and automated backend tests.',
                    'Structured reusable packages for API clients, shared types, design tokens, and cross-application development.',
                  ],
                },
                {
                  name: 'ISKCON Bijainagar — Temple Website & Member Portal',
                  stack: 'PHP 8 · MySQL · PDO · Razorpay · Tesseract OCR · Bootstrap 5 · PHPMailer',
                  points: [
                    'Built a temple platform with a public site, member portal, daily Sadhana tracking, and a permission-granular Admin/Super Admin panel with separated session namespaces.',
                    'Integrated Razorpay donations across seva pages (orders, recurring subscriptions, idempotent webhooks) plus UPI-screenshot verification with Tesseract OCR, receipt emails, and Braj Pass generation.',
                    'Implemented a self-updating database schema, CSRF-protected forms, rate-limited authentication, and server-side permission enforcement.',
                  ],
                },
                {
                  name: 'DocCollect — Supplier Document Collection Portal',
                  stack: 'PHP 8 · MySQL · PDO · Bootstrap 5 · CSV Import/Export · Excel Export',
                  points: [
                    'Developed a vendor self-service compliance portal for item-level certificate collection (ZDHC, RSL, GOTS, OEKO-TEX, MSDS, TDS, CAS) with upload, already-available, not-applicable, and text modes.',
                    'Implemented expiry tracking, CSV bulk upload with automatic column detection, Excel export reports, ZIP document downloads, and permission-gated reopen and delete workflows.',
                  ],
                },
                {
                  name: 'Employee Event Reminder — HR Automation Platform',
                  stack: 'PHP · MySQL · PHPMailer',
                  points: [
                    'Built an employee event automation system for birthdays, marriage anniversaries, and work anniversaries, with configurable reminder rules and email templates.',
                    'Implemented employee, department, unit, reminder-setting, email-log, and audit-log workflows with role and unit-based access.',
                    'Developed automated email delivery with duplicate prevention, Excel import, CSRF protection, password hashing, parameterized SQL, and login throttling.',
                  ],
                },
                {
                  name: 'Abhivyakti — Employee Suggestion Portal',
                  stack: 'PHP 8 · MySQL · Bootstrap 5 · Chart.js · DataTables · Web Speech API',
                  points: [
                    'Built a bilingual Hindi/English employee suggestion platform with voice-to-text submission, image uploads, QR-code access per unit, and review and reward workflows.',
                    'Developed department-wise analytics with Chart.js, DataTables reporting, CSV/printable exports, four-tier role-based access, CSRF protection, bcrypt hashing, and PDO prepared statements.',
                  ],
                },
                {
                  name: 'Staff GoodWork — Overtime Management Portal',
                  stack: 'PHP · MySQL',
                  points: [
                    'Developed a multi-unit HR portal with Super Admin, Central Admin, and Unit Admin roles and unit-scoped data isolation.',
                    'Implemented the overtime formula (monthly salary ÷ 30 ÷ 8 × 2 with a four-hour minimum threshold), approval workflows, employee statements, payroll CSV/PDF reports, bulk import, and audit trails.',
                  ],
                },
                {
                  name: 'Visitor — Multi-Branch Gate Management System',
                  stack: 'PHP · MySQL · PHPMailer · React Native · Expo · TypeScript',
                  points: [
                    'Designed an enterprise visitor-management ecosystem spanning a React Native/Expo mobile app and a PHP administrative web portal.',
                    'Implemented visitor check-in/check-out with photo capture, automated host email alerts, department and designation master data, and date-wise inside/outside reporting.',
                  ],
                },
                {
                  name: 'Mahaveer Nav Yuvak Mandal — Community App',
                  stack: 'React Native · Expo · TypeScript',
                  points: [
                    'Developed a community engagement mobile application featuring animated onboarding, OTP login, membership registration, and dashboard navigation.',
                    'Designed modules covering events, donations, blood-related services, membership, and user profiles.',
                  ],
                },
              ].map(({ name, stack, points }) => (
                <div key={name} className="pl-4 border-l-2 border-ink/10">
                  <h3 className="font-display text-sm font-semibold text-ink">{name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-ink/40">{stack}</p>
                  <ul className="mt-2 space-y-1">
                    {points.map((p, i) => <Li key={i}>{p}</Li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          {/* Production & Deployment */}
          <Section id="deployment" label="Production, Deployment & Integration Experience">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  heading: 'Google Play Store',
                  body: 'Android production builds, release preparation, versioning, and Google Play Console publishing.',
                },
                {
                  heading: 'Web & Container Deployment',
                  body: 'Deployment on cPanel, hPanel, FTP/SFTP, and Docker; domain and SSL configuration, environment setup, cron jobs, and production troubleshooting.',
                },
                {
                  heading: 'Payments & Billing',
                  body: 'Razorpay merchant configuration and integration across one-time orders, recurring subscriptions, and idempotent server-side webhooks; UPI/QR payment flows.',
                },
                {
                  heading: 'Auth & Security',
                  body: 'JWT access/refresh tokens, opaque session tokens hashed at rest, bcrypt/scrypt hashing, CSRF protection, rate limiting, account lockout, audit logging, and RBAC.',
                },
                {
                  heading: 'Data & Reporting',
                  body: 'Excel and CSV import pipelines with validation, ExcelJS/xlsx exports, PDF reports, and dashboard analytics for operational and payroll teams.',
                },
                {
                  heading: 'Integrations',
                  body: 'REST APIs, tRPC, Swagger/OpenAPI contracts, SMTP email and outbox delivery, OTP/SMS, push notifications, Tesseract OCR, and third-party services.',
                },
              ].map(({ heading, body }) => (
                <div key={heading} className="rounded-xl border border-ink/10 bg-white p-5">
                  <p className="font-body text-sm font-semibold text-ink">{heading}</p>
                  <p className="mt-1.5 font-body text-sm text-ink/60 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Product & UX */}
          <Section id="ux" label="Product & UX Strengths">
            <div className="flex flex-wrap gap-2">
              {['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'Design Systems', 'User Flows', 'Usability Testing', 'Responsive Design', 'Accessibility Fundamentals', 'Design-to-Code Handoff'].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Section>

          {/* Education */}
          <Section id="education" label="Education">
            <div className="space-y-6">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Master of Computer Application (MCA)</h3>
                  <p className="font-body text-sm text-ink/60">Mewar University</p>
                </div>
                <span className="font-mono text-xs text-ink/40">2023 – 2025</span>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Bachelor of Computer Application (BCA)</h3>
                  <p className="font-body text-sm text-ink/60">Vidya Professional & Technical College</p>
                </div>
                <span className="font-mono text-xs text-ink/40">2019 – 2022</span>
              </div>
            </div>
          </Section>

          {/* Certification */}
          <Section id="certification" label="Certification">
            <div className="flex items-center justify-between rounded-xl border border-ink/10 bg-white p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-ink">UI/UX Design</h3>
                <p className="font-body text-sm text-ink/60">Great Learning</p>
              </div>
              <span className="rounded-full bg-brass/15 px-3 py-1 font-mono text-xs text-ink/60">Certified</span>
            </div>
          </Section>

          {/* CTA */}
          <div className="rounded-2xl bg-ink p-8 text-center">
            <p className="font-display text-xl font-semibold text-paper">Interested in working together?</p>
            <p className="mt-2 font-body text-sm text-paper/60">Available for full-stack and mobile development projects.</p>
            <a
              href="mailto:rahulmathur04rm@gmail.com"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-2.5 font-body text-sm font-medium text-ink hover:opacity-90 transition-opacity"
            >
              Get in touch →
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}
