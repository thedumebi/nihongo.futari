/* eslint-disable no-console */

/**
 * A learner account for previewing the app locally: screenshots, a quick look
 * at a change before it is committed, a browser driven by a script.
 *
 * LOCAL ONLY. It refuses any database that is not on this machine, and the
 * password below is a test value for that database and nothing else. It is
 * kept here, in the repo, so the account can be signed into and recreated
 * without anyone having to remember or invent it.
 *
 *   pnpm -C nihongo/backend dev:test-user
 *
 * Idempotent: an existing account keeps its id and data and has its password
 * set back to this one.
 */
export const TEST_USER_EMAIL = 'preview@go.test'
export const TEST_USER_PASSWORD = 'go-preview-a9546b82'

async function main() {
  const { default: appEnv } = await import('@nihongo/shared/env')
  const { default: db, connection } = await import('@nihongo/shared/db')
  const { users, accounts } = await import('@nihongo/shared/db/schema')
  const { and, eq } = await import('drizzle-orm')
  const { auth } = await import('../lib/auth.js')

  const host = new URL(appEnv.DATABASE_URL).host
  const nodeEnv = appEnv.NODE_ENV
  if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::|$)/.test(host) || nodeEnv === 'production' || nodeEnv === 'staging') {
    console.error(`✗ Refusing: ${host} (${nodeEnv}) is not a local database. This account is for local previews only.`)
    process.exit(1)
  }

  try {
    const hashed = await (await auth.$context).password.hash(TEST_USER_PASSWORD)
    const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, TEST_USER_EMAIL)).limit(1)

    if (existing) {
      const [account] = await db.select({ id: accounts.id }).from(accounts).where(and(eq(accounts.userId, existing.id), eq(accounts.providerId, 'credential'))).limit(1)
      if (account)
        await db.update(accounts).set({ password: hashed }).where(eq(accounts.id, account.id))
      else
        await db.insert(accounts).values({ id: crypto.randomUUID(), issuer: 'local:credential', accountId: existing.id, providerId: 'credential', userId: existing.id, password: hashed })
      console.log(`✓ ${TEST_USER_EMAIL} already existed; password reset to the test value`)
      return
    }

    const userId = crypto.randomUUID()
    await db.transaction(async (tx) => {
      await tx.insert(users).values({
        id: userId,
        name: 'Preview',
        email: TEST_USER_EMAIL,
        emailVerified: true,
        role: 'user',
        active: true,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      })
      await tx.insert(accounts).values({ id: crypto.randomUUID(), issuer: 'local:credential', accountId: userId, providerId: 'credential', userId, password: hashed })
    })
    console.log(`✓ created ${TEST_USER_EMAIL}`)
  } finally {
    await connection.end()
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
