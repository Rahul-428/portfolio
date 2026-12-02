const CONTENT_KEY = 'portfolio_content_v1'
const SEED_VERSION_KEY = 'portfolio_seed_version_v1'
const AUTH_KEY = 'portfolio_admin_session_v1'
const PASSWORD_KEY = 'portfolio_admin_password_v1'

export function loadContent(fallback) {
  try {
    const raw = localStorage.getItem(CONTENT_KEY)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.error('Failed to load site content, using defaults.', err)
    return fallback
  }
}

export function saveContent(content) {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(content))
}

export function clearContent() {
  localStorage.removeItem(CONTENT_KEY)
}

// --- Seed versioning ---
// The site prefers whatever is saved in localStorage over the built-in
// defaultContent.js, so that admin edits persist across refreshes. But that
// also means that if defaultContent.js is updated later (e.g. new starter
// projects), a browser that already has older saved content would keep
// showing the old data forever. Comparing seed versions lets us detect
// "the starter content shipped with this build is newer than what's cached"
// and reseed automatically, exactly once, without wiping edits made after
// that point.

export function getStoredSeedVersion() {
  const v = localStorage.getItem(SEED_VERSION_KEY)
  return v ? parseInt(v, 10) : 0
}

export function setStoredSeedVersion(version) {
  localStorage.setItem(SEED_VERSION_KEY, String(version))
}

// --- Admin auth (client-side only — see the guide's security note) ---

export function getStoredPassword(defaultPassword) {
  return localStorage.getItem(PASSWORD_KEY) || defaultPassword
}

export function setStoredPassword(password) {
  localStorage.setItem(PASSWORD_KEY, password)
}

export function isAdminLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === 'true'
}

export function setAdminLoggedIn(value) {
  if (value) sessionStorage.setItem(AUTH_KEY, 'true')
  else sessionStorage.removeItem(AUTH_KEY)
}
