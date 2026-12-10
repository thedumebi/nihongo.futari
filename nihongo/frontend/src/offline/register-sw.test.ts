import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { registerWorker } from './register-sw'

/** A service worker whose state the test moves on by hand. */
class FakeWorker extends EventTarget {
  postMessage = vi.fn()
  state: ServiceWorkerState
  constructor(state: ServiceWorkerState) {
    super()
    this.state = state
  }

  moveTo(state: ServiceWorkerState) {
    this.state = state
    this.dispatchEvent(new Event('statechange'))
  }
}

class FakeRegistration extends EventTarget {
  waiting: FakeWorker | null = null
  installing: FakeWorker | null = null
  update = vi.fn().mockResolvedValue(undefined)

  /** The browser found a new version: it starts installing. */
  find(worker: FakeWorker) {
    this.installing = worker
    this.dispatchEvent(new Event('updatefound'))
  }
}

class FakeContainer extends EventTarget {
  registration: FakeRegistration
  controller: object | null
  constructor(registration: FakeRegistration, controller: object | null) {
    super()
    this.registration = registration
    this.controller = controller
  }

  register = vi.fn(async () => this.registration)
}

/** Let the registration promise settle. */
async function settle() {
  await Promise.resolve()
  await Promise.resolve()
}

function setup(controller: object | null = {}) {
  const registration = new FakeRegistration()
  const container = new FakeContainer(registration, controller)
  const onNeedRefresh = vi.fn()
  const reloadPage = vi.fn()
  const apply = registerWorker(container as unknown as ServiceWorkerContainer, onNeedRefresh, reloadPage)
  return { registration, container, onNeedRefresh, reloadPage, apply }
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('registerWorker', () => {
  it('announces every update for the life of the page, not just the first', async () => {
    const { registration, onNeedRefresh } = setup()
    await settle()

    const first = new FakeWorker('installing')
    registration.find(first)
    first.moveTo('installed')

    const second = new FakeWorker('installing')
    registration.find(second)
    second.moveTo('installed')

    expect(onNeedRefresh).toHaveBeenCalledTimes(2)
  })

  it('announces a version that installed on an earlier visit and is still waiting', async () => {
    const registration = new FakeRegistration()
    registration.waiting = new FakeWorker('installed')
    const container = new FakeContainer(registration, {})
    const onNeedRefresh = vi.fn()
    registerWorker(container as unknown as ServiceWorkerContainer, onNeedRefresh, vi.fn())
    await settle()

    expect(onNeedRefresh).toHaveBeenCalledTimes(1)
  })

  it('stays quiet for the first install, when no version is in control yet', async () => {
    const { registration, onNeedRefresh } = setup(null)
    await settle()

    const worker = new FakeWorker('installing')
    registration.find(worker)
    worker.moveTo('installed')

    expect(onNeedRefresh).not.toHaveBeenCalled()
  })

  it('tells the waiting version to take over, and reloads once it does', async () => {
    const { registration, container, reloadPage, apply } = setup()
    await settle()
    const waiting = new FakeWorker('installed')
    registration.waiting = waiting

    await apply(true)
    expect(waiting.postMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' })
    expect(reloadPage).not.toHaveBeenCalled()

    container.dispatchEvent(new Event('controllerchange'))
    container.dispatchEvent(new Event('controllerchange'))
    expect(reloadPage).toHaveBeenCalledTimes(1)
  })

  it('does nothing when no version is waiting', async () => {
    const { container, reloadPage, apply } = setup()
    await settle()

    await apply(true)
    container.dispatchEvent(new Event('controllerchange'))
    expect(reloadPage).not.toHaveBeenCalled()
  })

  it('checks for a new version when the app comes back to the foreground', async () => {
    const { registration } = setup()
    await settle()

    document.dispatchEvent(new Event('visibilitychange'))
    expect(registration.update).toHaveBeenCalledTimes(1)
  })
})
