import { AxiosError, AxiosHeaders } from 'axios'
import { describe, expect, it } from 'vitest'

import { apiErrorMessage } from './api-error'

function refused(status: number, data: unknown) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('refused', 'ERR_BAD_REQUEST', config, null, { status, statusText: '', headers: {}, config, data })
}

describe('apiErrorMessage', () => {
  it('reads the message the server sent with a refusal', () => {
    expect(apiErrorMessage(refused(404, { message: 'No device has push turned on.' }))).toBe('No device has push turned on.')
  })

  it('is undefined when the refusal carries no message', () => {
    expect(apiErrorMessage(refused(500, '<html>Bad gateway</html>'))).toBeUndefined()
    expect(apiErrorMessage(refused(500, { message: 42 }))).toBeUndefined()
  })

  it('is undefined for an error that never reached the server', () => {
    expect(apiErrorMessage(new AxiosError('Network Error', 'ERR_NETWORK'))).toBeUndefined()
    expect(apiErrorMessage(new TypeError('x is undefined'))).toBeUndefined()
  })
})
