/**
 * The one tag every push notification carries, so a new one replaces the last
 * rather than stacking three days of unread nudges. The server writes it into
 * each message and the service worker closes the old one by it.
 */
export const PUSH_NOTIFICATION_TAG = 'go-reminder'

/** Declarative Web Push's opt-in marker: a message carrying it is parsed declaratively. */
export const DECLARATIVE_PUSH_MARKER = 8030

/** The language every notification is written in: the app's own copy is English. */
export const PUSH_NOTIFICATION_LANG = 'en'
