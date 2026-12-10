import type { MaybeElementRef } from '@vueuse/core'
import type { Ref } from 'vue'

import { unrefElement } from '@vueuse/core'
import { onBeforeUnmount, ref, watch } from 'vue'

/**
 * Whether `target` has gone out of sight: scrolled off the screen, or tucked
 * under `cover`, a header pinned to the top of the page that the page
 * scrolls beneath.
 *
 * False until the target exists and has been measured, so whatever depends on
 * it (a floating shortcut to the same place) never flashes up on arrival.
 * Watches the target, so one that only renders once its data arrives is
 * picked up when it does.
 */
export function useOutOfView(target: MaybeElementRef, cover?: MaybeElementRef): { outOfView: Ref<boolean> } {
  const outOfView = ref(false)
  let observer: IntersectionObserver | null = null

  function stop() {
    observer?.disconnect()
    observer = null
  }

  watch(() => unrefElement(target), (el) => {
    stop()
    outOfView.value = false
    if (!(el instanceof Element) || typeof IntersectionObserver === 'undefined')
      return
    // The pinned header's height, taken off the top of the viewport: a card
    // behind it is on the screen but not in sight.
    const coverEl = unrefElement(cover)
    const covered = coverEl instanceof HTMLElement ? coverEl.offsetHeight : 0
    observer = new IntersectionObserver(([entry]) => {
      if (entry)
        outOfView.value = !entry.isIntersecting
    }, { rootMargin: `-${covered}px 0px 0px 0px` })
    observer.observe(el)
  }, { immediate: true, flush: 'post' })

  onBeforeUnmount(stop)

  return { outOfView }
}
