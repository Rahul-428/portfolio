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
    'Full-Stack Developer resume of Rahul Mathur — React, React Native, Node.js, PHP, PostgreSQL, MySQL, TypeScript.'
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
            Full-Stack Developer · Web & Mobile Applications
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
              Full-Stack Developer with 4+ years of experience building web and mobile applications across React, React Native, TypeScript, JavaScript, Node.js, Express, PHP, PostgreSQL, and MySQL. Experienced in taking products from requirements and UI design through frontend development, backend/API development, database design, authentication, authorization, third-party integrations, testing, deployment, and production support. Built enterprise HR, workforce, fire-safety asset management, real-estate, trading, employee engagement, and community applications. Hands-on experience with Google Play Store publishing, cPanel/hPanel/FTP deployment, payment gateway integration, REST APIs, OTP, email, push notifications, role-based access control, audit logging, and reporting. Strong product-design background enables efficient design-to-development execution with a focus on usability and maintainable solutions.
            </p>
          </Section>

          {/* Skills */}
          <Section id="skills" label="Technical Skills">
            <div className="space-y-5">
              {[
                {
                  cat: 'Frontend',
                  items: ['React.js', 'React Native', 'Expo', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5', 'Vite', 'Vue.js', 'Responsive Design'],
                },
                {
                  cat: 'Backend & APIs',
                  items: ['Node.js', 'Express.js', 'Fastify', 'PHP', 'REST APIs', 'tRPC', 'API Integration', 'Authentication', 'Authorization', 'RBAC'],
                },
                {
                  cat: 'Databases & ORM',
                  items: ['PostgreSQL', 'MySQL', 'SQL', 'Prisma', 'Sequelize', 'PDO', 'MongoDB'],
                },
                {
                  cat: 'Mobile',
                  items: ['React Native', 'Expo', 'Expo Router', 'Android', 'OTP Authentication', 'Push Notifications', 'Mobile App Deployment'],
                },
                {
                  cat: 'Security',
                  items: ['JWT', 'Refresh Tokens', 'BCrypt', 'CSRF Protection', 'Input Validation', 'Prepared Statements', 'Audit Logging', 'RBAC'],
                },
                {
                  cat: 'Deployment & Production',
                  items: ['cPanel', 'hPanel', 'FTP/SFTP', 'Web Hosting', 'Server Deployment', 'Domain/SSL Configuration', 'Environment Configuration', 'Production Builds', 'Google Play Console'],
                },
                {
                  cat: 'Integrations',
                  items: ['Payment Gateway', 'REST/Third-Party APIs', 'Email/SMTP', 'OTP/SMS', 'Push Notifications', 'File Uploads'],
                },
                {
                  cat: 'Tools & Practices',
                  items: ['Git', 'GitHub', 'Postman', 'Chart.js', 'Figma', 'Adobe XD', 'Design Systems', 'Agile'],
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
              <Li>Designed and developed enterprise web portals and internal digital systems used by 200+ employees, working across frontend interfaces, backend integrations, business workflows, and production deployment.</Li>
              <Li>Built responsive interfaces and integrated applications with backend services to support operational, employee, visitor-management, reporting, and administrative workflows.</Li>
              <Li>Developed reusable UI and application patterns for enterprise dashboards and business applications, improving consistency and maintainability.</Li>
              <Li>Worked with technical and business teams to translate operational requirements into functional software solutions.</Li>
              <Li>Performed usability reviews, implementation troubleshooting, deployment coordination, and production issue resolution.</Li>
              <Li>Contributed to end-to-end product delivery from requirements and interface design through implementation and deployment.</Li>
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
              stack="React · TypeScript · Vite · Tailwind CSS · Node.js · Express · PostgreSQL · React Native · Expo"
            >
              <Li>Built a three-part enterprise platform consisting of a React admin console, Node.js/Express API, and React Native/Expo mobile scanner application for fire-safety asset management.</Li>
              <Li>Developed asset tracking, QR-based identification, inspections, service records, notifications, audit logs, device registration, reporting, and technician workflows.</Li>
              <Li>Implemented mobile field workflows supporting offline operation, queued synchronization, QR scanning, inspection, and service activities.</Li>
              <Li>Developed authentication, role-based access, unit-level authorization, API validation, database migrations, and administrative workflows.</Li>
            </Project>

            <Project
              name="Axis — Real Estate Platform"
              stack="TypeScript · React · Next.js · React Native · Fastify · tRPC · Prisma · PostgreSQL"
            >
              <Li>Built a multi-application real-estate platform spanning web, mobile, API, and marketing applications within a shared TypeScript monorepo.</Li>
              <Li>Developed property search and filtering, saved listings, authentication, user conversations, and AI-assisted property discovery backed by PostgreSQL and Prisma.</Li>
              <Li>Implemented typed API contracts, input validation, protected procedures, database relationships, rate limiting, and automated backend tests.</Li>
              <Li>Structured reusable packages for API clients, shared types, design tokens, mock data, and cross-application development.</Li>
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
                  name: 'Employee Event Reminder — HR Automation Platform',
                  stack: 'PHP · MySQL · PHPMailer',
                  points: [
                    'Built an employee event automation system for birthdays, marriage anniversaries, and work anniversaries, with configurable reminder rules and email templates.',
                    'Implemented employee, department, unit, reminder-setting, email-log, and audit-log workflows with role and unit-based access.',
                    'Developed automated email delivery with idempotent/duplicate-prevention processing, employee and colleague notifications, and Excel import functionality.',
                    'Applied CSRF protection, password hashing, parameterized SQL, login throttling, and authorization controls.',
                  ],
                },
                {
                  name: 'Abhivyakti — Employee Suggestion Portal',
                  stack: 'PHP · MySQL · Bootstrap 5 · Chart.js · Web Speech API',
                  points: [
                    'Built a bilingual Hindi/English employee suggestion platform with submission, image upload, administrative review, status management, and reward workflows.',
                    'Developed department-wise analytics, PDF reporting, role-based access, CSRF protection, BCrypt hashing, and PDO prepared statements.',
                    'Implemented voice-to-text submission and administrative dashboards for employee engagement and suggestion tracking.',
                  ],
                },
                {
                  name: 'Staff GoodWork — Employee Overtime Management',
                  stack: 'PHP · MySQL',
                  points: [
                    'Developed a multi-unit HR portal for overtime management with Super Admin, Central Admin, and Unit Admin roles.',
                    'Implemented overtime calculation, approval workflows, employee statements, payroll reporting, CSV import/export, and audit trails.',
                    'Added bulk employee data processing, duplicate detection, validation, and transactional database operations.',
                  ],
                },
                {
                  name: 'Visitor Management System',
                  stack: 'PHP · HTML5 · CSS3 · JavaScript · Java',
                  points: [
                    'Designed an enterprise visitor-management ecosystem spanning a mobile application and administrative web portal.',
                    'Implemented visitor entry/exit tracking, department and designation management, administrative workflows, and email notifications.',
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
                  body: 'Android application production builds, release preparation, and Google Play Console publishing.',
                },
                {
                  heading: 'Web Deployment',
                  body: 'Application deployment using cPanel, hPanel, FTP/SFTP, hosting environments, production configuration, and server-side troubleshooting.',
                },
                {
                  heading: 'Payment Systems',
                  body: 'Payment gateway purchase, merchant configuration, integration, API handling, and application-side payment workflows.',
                },
                {
                  heading: 'API Integrations',
                  body: 'REST APIs, third-party services, authentication services, OTP/SMS, email/SMTP, push notifications, and external service integrations.',
                },
                {
                  heading: 'Production Support',
                  body: 'Environment configuration, deployment troubleshooting, application updates, hosting/server issues, and production issue resolution.',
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
