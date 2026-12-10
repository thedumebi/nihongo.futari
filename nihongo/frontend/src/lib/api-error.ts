import { isAxiosError } from 'axios'

/**
 * The message the server put on a refused request (`{ message }`, as every
 * handler answers an error), for a toast. Undefined for anything else: a
 * network failure, a timeout, a bug; the caller then says its own fallback.
 */
export function apiErrorMessage(error: unknown): string | undefined {
  if (!isAxiosError<{ message?: unknown }>(error))
    return undefined
  const message = error.response?.data?.message
  return typeof message === 'string' && message ? message : undefined
}
