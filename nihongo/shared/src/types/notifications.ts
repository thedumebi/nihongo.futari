import { z } from '@hono/zod-openapi'

import type { DECLARATIVE_PUSH_MARKER, PUSH_NOTIFICATION_TAG } from '@/constants/push.js'
import type {
  notificationLog,
  pushSubscriptions
} from '@/db/schema/notifications.js'

/**
 * Push subscriptions and the notification dedupe log.
 *
 * Derived from the Drizzle tables — the schema is the single source of truth.
 * Never hand-write a shape that duplicates one of these.
 */
export type PushSubscription = typeof pushSubscriptions.$inferSelect
export type NewPushSubscription = typeof pushSubscriptions.$inferInsert
export type NotificationLogEntry = typeof notificationLog.$inferSelect

export const vapidKeyResponseSchema = z.object({
  /** Null when push isn't configured on this deployment. */
  publicKey: z.string().nullable()
}).openapi('VapidKey')

export type VapidKeyResponse = z.infer<typeof vapidKeyResponseSchema>

export const pushSubscribeSchema = z.object({
  endpoint: z.url(),
  keys: z.object({ p256dh: z.string(), auth: z.string() }),
  deviceId: z.string().optional()
}).openapi('PushSubscribe')

export type PushSubscribeInput = z.infer<typeof pushSubscribeSchema>

/** A device that gets this account's push notifications. */
export const pushDeviceSchema = z.object({
  id: z.string(),
  /** From the browser it subscribed in, e.g. "iPhone (Home Screen app)". */
  label: z.string(),
  /** The device asking: its own app copy's subscription. */
  thisDevice: z.boolean(),
  createdAt: z.string(),
  /** When this device last checked in (the app re-sends its subscription on start). */
  lastSeenAt: z.string()
}).openapi('PushDevice')
export type PushDevice = z.infer<typeof pushDeviceSchema>

export const pushDevicesResponseSchema = z.object({
  devices: z.array(pushDeviceSchema)
}).openapi('PushDevices')
export type PushDevicesResponse = z.infer<typeof pushDevicesResponseSchema>

/** What a test notification reached: devices it was delivered to, and ones that refused it. */
export const testPushResultSchema = z.object({
  sent: z.number().int(),
  failed: z.number().int()
}).openapi('TestPushResult')
export type TestPushResult = z.infer<typeof testPushResultSchema>

export const pushDevicesQuerySchema = z.object({
  /** The asking device's id, so its own row can be marked. */
  deviceId: z.string().optional()
})

export const pushDeviceParamSchema = z.object({
  id: z.string().min(1)
})

export const notificationPrefsSchema = z.object({
  reminderEmailEnabled: z.boolean(),
  reminderPushEnabled: z.boolean(),
  /** Local hour to send. Compared against the user's own timezone. */
  reminderHour: z.number().int().min(0).max(23),
  /**
   * Minutes past the hour: 0, 15, 30 or 45.
   *
   * Constrained to quarters because the cron runs every fifteen minutes, and
   * offering a free minute field would promise a precision the scheduler
   * cannot keep.
   */
  reminderMinute: z.union([z.literal(0), z.literal(15), z.literal(30), z.literal(45)]).default(0),
  weeklySummaryEnabled: z.boolean(),
  /** An evening push when a streak of 3+ days has nothing in it yet today. */
  streakRiskEnabled: z.boolean().default(true),
  /** A weekly push when several cards keep being forgotten. */
  ghostAlertEnabled: z.boolean().default(true),
  /** A daytime push when 10 or more reviews are waiting, at most once a day. Off unless turned on. */
  dueAlertEnabled: z.boolean().default(false),
  /** News about go itself, sent by an admin. On unless turned off. */
  productUpdatesEmail: z.boolean().default(true),
  /**
   * The reader's IANA timezone, e.g. `Asia/Tokyo`.
   *
   * Optional on the way in and detected by the browser rather than asked for.
   * It lives on `users`, not here, but it travels with the preference it
   * governs: a reminder hour is meaningless without the zone it is measured in,
   * and nothing else was ever setting it — so every account sat on the `UTC`
   * default and reminders fired at the wrong time of day, or never.
   */
  timezone: z.string().optional()
}).openapi('NotificationPrefs')

export type NotificationPrefs = z.infer<typeof notificationPrefsSchema>

export const timezoneSchema = z.object({
  /** IANA zone, e.g. `Asia/Tokyo`. Detected by the browser, never typed. */
  timezone: z.string().min(1).max(64)
}).openapi('Timezone')

export type TimezoneInput = z.infer<typeof timezoneSchema>

/**
 * What one reminder run did, and why it did not do more.
 *
 * `skipped` alone was useless for diagnosis: a run that sent nothing reported
 * `skipped: 2` whether the hour was wrong, the queue was empty, or the mail had
 * already gone out that day. Every silent evening looked the same in the log.
 * The reasons are broken out so a quiet run explains itself.
 */
export const reminderRunResultSchema = z.object({
  considered: z.number().int(),
  emailed: z.number().int(),
  pushed: z.number().int(),
  skipped: z.number().int(),
  /** Right person, wrong time — their reminder is not this quarter hour. */
  skippedNotDue: z.number().int(),
  /** Already reminded today; a second cron run must not send twice. */
  skippedAlreadySent: z.number().int(),
  /** Reminders attempted but rejected by the MAIL provider. */
  failed: z.number().int(),
  /**
   * Push outcomes, counted separately because they were invisible.
   *
   * The push branch had four silent exits — the channel off, no VAPID keys, no
   * subscriptions, or a rejected send — none of which touched a counter. A run
   * that pushed nothing was indistinguishable from one that pushed
   * successfully, which is precisely the question the log exists to answer.
   */
  pushFailed: z.number().int(),
  /** Reminders wanting push where the user has no live subscription. */
  pushNoSubscription: z.number().int(),
  /** Reminders wanting push while the server has no VAPID keys configured. */
  pushNotConfigured: z.number().int()
}).openapi('ReminderRunResult')

export type ReminderRunResult = z.infer<typeof reminderRunResultSchema>

/**
 * What one push says, before it is put on the wire: the words, the in-app path
 * a tap opens, and, when the sender knows it, how many reviews are waiting
 * (the app icon's badge).
 *
 * `PushContent` and `PushMessage` are plain types, not Zod, on purpose. The
 * server builds the message (`lib/push-message.ts`) and nothing validates it
 * on the way in: the service worker reads it with a tolerant reader
 * (`offline/push-message.ts`) that never rejects, because on iPhone a push
 * the worker does not show costs the subscription. Zod there would only add
 * weight to the worker.
 */
export interface PushContent {
  title: string
  body: string
  /** An in-app path such as `/study?mode=due`. */
  url: string
  badge?: number
}

/**
 * A push as it goes on the wire: a Declarative Web Push message.
 *
 * Safari (iOS 18.4 and later, macOS 15.5 and later) can show `notification` by
 * itself. Our worker is still the one that shows it wherever it runs
 * (`mutable`), so every browser shows the same thing. But if the worker is
 * missing or fails, Safari shows this copy rather than dropping the push and
 * revoking the subscription, which is what happens to a push nothing shows.
 * Chrome has no declarative support and hands the JSON to the worker as before.
 *
 * `title`, `body` and `url` at the top level are what workers older than this
 * change read. They stay so a phone still running an old worker shows the
 * right words until it updates.
 *
 * The badge goes in twice. Safari 26 and later read `app_badge` only at the
 * top level (WebKit bug 293457, moved there from `notification` in May 2025);
 * Safari 18.4 to 18.x read it inside `notification`. WebKit ignores keys it
 * does not know, so carrying both is safe on either.
 */
export type PushMessage = Pick<PushContent, 'title' | 'body' | 'url'> & {
  web_push: typeof DECLARATIVE_PUSH_MARKER
  mutable: true
  /** A string, as WebKit writes it; "0" clears the badge. Where Safari 26+ reads it. */
  app_badge?: string
  notification: {
    title: string
    body: string
    /** Absolute: Safari opens it without any of the app's code. */
    navigate: string
    /** One tag for everything, so a new push replaces the last one. */
    tag: typeof PUSH_NOTIFICATION_TAG
    lang: string
    /** The same badge, where Safari 18.4 to 18.x read it. */
    app_badge?: string
  }
}
