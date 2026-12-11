import { z } from 'zod'

// Postgres connection parts. DATABASE_URL is built from these in env.ts, so
// the create-db / remove-db scripts can connect to the admin `postgres` db
// with the same credentials (mirrors ofuma).
export const postgresEnvSchema = z.object({
  PG_DATABASE: z.string().default('nihongo'),
  PG_HOST: z.string().default('localhost'),
  PG_PASSWORD: z.string(),
  PG_PORT: z.string().default('5432'),
  PG_USERNAME: z.string().default('postgres')
})
export type postgresEnvType = z.infer<typeof postgresEnvSchema>

const stringBoolean = z.coerce.string().transform(val => val === 'true').default(false)

/** As above, but only an explicit 'false' turns it off. */
const stringBooleanDefaultTrue = z.coerce.string().transform(val => val !== 'false').default(true)

const stringArray = z.coerce.string()
  .transform(val => val.split(',').map(item => item.trim()).filter(Boolean))
  .default([])

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['test', 'development', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  APP_NAME: z.string().default('go'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),

  // Database
  PG_DATABASE: z.string().default('nihongo'),
  PG_HOST: z.string().default('localhost'),
  PG_PASSWORD: z.string(),
  PG_PORT: z.coerce.number().default(5432),
  PG_USERNAME: z.string().default('postgres'),
  DATABASE_URL: z.url(),
  DB_MIGRATING: stringBoolean,
  DB_SEEDING: stringBoolean,
  // Opt-in TLS for the DB connection. Off for a self-hosted Postgres on the
  // private docker network; set true (and optionally DB_SSL_CA) for a managed
  // DB like Neon/RDS that requires SSL.
  DB_SSL: stringBoolean,
  DB_SSL_CA: z.string().optional(),
  // Today alone runs a dozen queries side by side, so 10 let one learner's
  // open fill the pool and queue the next request behind it. pg-main allows
  // 100 connections across every site on the box.
  DB_POOL_MAX: z.coerce.number().default(20),
  // Opening a connection costs more than most queries on this box, and with
  // so little traffic a 30s idle timeout meant nearly every app open found the
  // pool empty and waited on fresh handshakes (620-900 ms summed on Today).
  // Ten minutes keeps a pool that is in use warm.
  DB_POOL_IDLE_TIMEOUT_MS: z.coerce.number().default(600_000),
  // ...and this many are kept past it, so the first open after a quiet hour
  // does not pay for new backends either: a fresh one's first query took
  // 110-155 ms in production, against 3-20 ms on a connection already open.
  // Twelve covers Today, which asks about that many queries at once; with
  // four kept, a warm Today still waited 27-40 ms on new handshakes. The boot
  // warm-up opens them all (`warm.service.ts`).
  DB_POOL_MIN: z.coerce.number().default(12),
  DB_POOL_CONNECTION_TIMEOUT_MS: z.coerce.number().default(10000),

  // Auth
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string(),
  COOKIE_DOMAIN: z.string().optional(),
  /**
   * Google sign-in, both optional so every environment boots without them.
   *
   * Absent means the button never renders; the invite gate applies to Google
   * exactly as it does to a code or a password, because better-auth funnels
   * social sign-up through the same `user.create.before` hook.
   */
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),

  /**
   * How self-signup is gated.
   *
   *   closed — NOBODY may sign themselves up, invited or not. An outstanding
   *            invite stops working the moment this is set: the code is
   *            checked after this gate, never before, and no verification
   *            email is sent either. An admin creates accounts directly.
   *   invite — a valid invite code is required. This is invite-only; `closed`
   *            is not.
   *   open   — anyone with an email address.
   *
   * Defaults to `invite` because an open registration form on a public URL
   * collects spam long before it collects learners.
   *
   * The distinction is worth stating because the names invite the opposite
   * reading: `closed` sounds like the strict form of invite-only, and is
   * instead the form where invites do not work at all.
   */
  SIGNUP_MODE: z.enum(['closed', 'invite', 'open']).default('invite'),
  /** Optional extra gate: only these email domains may register at all. */
  SIGNUP_ALLOWED_DOMAINS: stringArray,
  /**
   * Whether an emailed code can SIGN somebody IN (and so create an account).
   *
   * Off, the code is still sent for the jobs that prove an address rather than
   * open a session: confirming the email after a password sign-up, setting or
   * resetting a password. What goes is the code as a login, which is the path
   * that lets anybody make the app mail any address. Google and passwords carry
   * sign-in instead. On by default so nothing changes until it is chosen.
   */
  EMAIL_CODE_SIGNIN: stringBooleanDefaultTrue,
  /**
   * Cloudflare Turnstile, asked of every anonymous request that sends an email.
   *
   * No secret means no check, so local development and tests run without one.
   * The site key is public and belongs to the widget for go.futari.live (and nihongo.futari.live);
   * it defaults to that one so production needs only the secret. Locally, set
   * both to Cloudflare's test pair to exercise the widget.
   */
  TURNSTILE_SECRET_KEY: z.string().optional(),
  TURNSTILE_SITE_KEY: z.string().default('0x4AAAAAAFlJoD_AnBgrIgz4'),

  // Public frontend origin (used to build email links back to the SPA)
  FRONTEND_URL: z.url(),

  // Redis (ofuma-style host/port/password)
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.coerce.number().default(6379),
  REDIS_PASSWORD: z.string().optional(),

  // Email (Nodemailer / SMTP — Mailpit or Ethereal in dev)
  EMAIL_HOST: z.string().default('localhost'),
  EMAIL_PORT: z.coerce.number().default(1025),
  EMAIL_SECURE: stringBoolean,
  EMAIL_USER: z.string().optional(),
  EMAIL_PASSWORD: z.string().optional(),
  EMAIL_LOGGER: stringBoolean,
  EMAIL_FROM: z.email().default('hello@nihongo.local'),
  EMAIL_FROM_NAME: z.string().default('go'),
  // Brevo transactional email (used in production; dev uses SMTP/Ethereal)
  BREVO_API_KEY: z.string().optional().default(''),

  // ImageKit
  IMAGEKIT_PUBLIC_KEY: z.string().optional(),
  IMAGEKIT_PRIVATE_KEY: z.string().optional(),
  IMAGEKIT_URL_ENDPOINT: z.string().optional(),

  // Cloudflare R2 — pre-generated TTS audio and stroke assets. Public bucket,
  // zero egress; the app only ever reads, the import pipeline writes.
  R2_PUBLIC_BASE_URL: z.string().optional(),
  R2_BUCKET: z.string().optional(),
  R2_ENDPOINT: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),

  // Anthropic — content enrichment only. Never called on a request path; the
  // pipeline runs offline via the Batch API and everything it produces goes
  // through human review before publication.
  ANTHROPIC_API_KEY: z.string().optional(),

  // Web Push (VAPID). Generate once with `npx web-push generate-vapid-keys`.
  VAPID_PUBLIC_KEY: z.string().optional(),
  VAPID_PRIVATE_KEY: z.string().optional(),
  VAPID_SUBJECT: z.string().optional(),

  // Shared secret for the host-cron reminder trigger (no in-app scheduler).
  CRON_SECRET: z.string().optional(),

  // CORS
  ALLOWED_ORIGINS: stringArray,
  // Directory holding the GeoLite2 .mmdb for per-view country lookup. Defaults to
  // the package-relative ./geodata, which is where geolite2-redist downloads in
  // dev; in production compose points it at the host directory shared with dmb.
  GEOLITE_DB_DIR: z.string().default('./geodata'),

  TRUSTED_PROXY_CIDRS: stringArray,

  // Admin contact recipients
  ADMIN_NOTIFICATION_EMAILS: stringArray
})

export type envType = z.infer<typeof EnvSchema>
