import { HttpStatusCodes, NOTIFICATION_ROUTES } from '@nihongo/shared/constants'
import { createAdminRoute, createPublicRoute, createSecuredRoute, ErrorSchema, jsonContent, jsonContentRequired } from '@nihongo/shared/openapi'
import {
  MessageResponseSchema,
  notificationPrefsSchema,
  pushDeviceParamSchema,
  pushDevicesQuerySchema,
  pushDevicesResponseSchema,
  pushSubscribeSchema,
  reminderRunResultSchema,
  testPushResultSchema,
  timezoneSchema,
  vapidKeyResponseSchema
} from '@nihongo/shared/types'

import adminMiddleware from '@/middlewares/admin.js'
import authMiddleware from '@/middlewares/auth.js'
import { strictLimiter } from '@/middlewares/rate-limit.js'

const tags = ['Notifications']

export const vapidKey = createPublicRoute({
  tags,
  path: NOTIFICATION_ROUTES.VAPID_KEY,
  method: 'get',
  summary: 'The public VAPID key',
  description: 'Null when push is not configured. The client should hide the option rather than fail.',
  responses: {
    [HttpStatusCodes.OK]: jsonContent(vapidKeyResponseSchema, 'Public key or null')
  }
})
export type VapidKeyRoute = typeof vapidKey

export const subscribe = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.SUBSCRIBE,
  method: 'post',
  summary: 'Register this browser for push',
  middleware: [authMiddleware],
  request: { body: jsonContentRequired(pushSubscribeSchema, 'Browser subscription') },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(MessageResponseSchema, 'Subscribed')
  }
})
export type SubscribeRoute = typeof subscribe

export const devices = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.DEVICES,
  method: 'get',
  summary: 'Devices that get push notifications',
  description: 'Every device subscribed for this account, with the asking device marked when its id is passed.',
  middleware: [authMiddleware],
  request: { query: pushDevicesQuerySchema },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(pushDevicesResponseSchema, 'Devices')
  }
})
export type DevicesRoute = typeof devices

export const removeDevice = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.DEVICE,
  method: 'delete',
  summary: 'Stop push to one device',
  middleware: [authMiddleware],
  request: { params: pushDeviceParamSchema },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(MessageResponseSchema, 'Removed'),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(ErrorSchema, 'Not one of your devices')
  }
})
export type RemoveDeviceRoute = typeof removeDevice

/**
 * Admin only: a tool for checking how reminders arrive, not something a
 * learner needs. The role is re-read from the database on the request
 * (middlewares/admin.ts), as on every admin route.
 */
export const testPush = createAdminRoute({
  tags,
  path: NOTIFICATION_ROUTES.TEST,
  method: 'post',
  summary: 'Send a test notification to your own devices (admin)',
  description: 'Delivered like a daily reminder: same words, link and badge. Not logged, so it never takes the slot of a real reminder.',
  middleware: [authMiddleware, adminMiddleware, strictLimiter],
  responses: {
    [HttpStatusCodes.OK]: jsonContent(testPushResultSchema, 'What it reached'),
    [HttpStatusCodes.FORBIDDEN]: jsonContent(ErrorSchema, 'Not an admin'),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(ErrorSchema, 'No device has push turned on'),
    [HttpStatusCodes.SERVICE_UNAVAILABLE]: jsonContent(ErrorSchema, 'Push is not configured on this server')
  }
})
export type TestPushRoute = typeof testPush

export const preferences = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.PREFERENCES,
  method: 'get',
  summary: 'Reminder preferences',
  middleware: [authMiddleware],
  responses: {
    [HttpStatusCodes.OK]: jsonContent(notificationPrefsSchema, 'Current preferences')
  }
})
export type PreferencesRoute = typeof preferences

export const updatePreferences = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.PREFERENCES,
  method: 'put',
  summary: 'Update reminder preferences',
  middleware: [authMiddleware],
  request: { body: jsonContentRequired(notificationPrefsSchema, 'New preferences') },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(notificationPrefsSchema, 'Saved')
  }
})
export type UpdatePreferencesRoute = typeof updatePreferences

/**
 * The reader's timezone, sent by the browser on every session load.
 *
 * Its own endpoint rather than a field on the preferences PUT: the client knows
 * this without asking anyone, and making it read the whole preferences object
 * back just to change one field would be a round trip and a race for no reason.
 */
export const setTimezone = createSecuredRoute({
  tags,
  path: NOTIFICATION_ROUTES.TIMEZONE,
  method: 'patch',
  summary: 'Set the reader timezone',
  middleware: [authMiddleware],
  request: { body: jsonContentRequired(timezoneSchema, 'IANA timezone') },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(timezoneSchema, 'Saved')
  }
})
export type SetTimezoneRoute = typeof setTimezone

/**
 * Fired by host cron, not by a user.
 *
 * Authenticated with a shared secret rather than a session, because there is no
 * user behind it. Rate-limited too: it is a public path, and without a limiter
 * a wrong guess could be brute-forced.
 */
export const runReminders = createPublicRoute({
  tags,
  path: NOTIFICATION_ROUTES.RUN_REMINDERS,
  method: 'post',
  summary: 'Send due reminders (cron)',
  description:
    'Idempotent per user per local day via a unique dedupe key, so overlapping or retried '
    + 'cron runs cannot double-send.',
  middleware: [strictLimiter],
  responses: {
    [HttpStatusCodes.OK]: jsonContent(reminderRunResultSchema, 'What was sent'),
    [HttpStatusCodes.UNAUTHORIZED]: jsonContent(ErrorSchema, 'Bad or missing cron secret')
  }
})
export type RunRemindersRoute = typeof runReminders
