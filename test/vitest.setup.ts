import { expect } from 'vitest'
import * as matchers from 'vitest-axe/matchers'

expect.extend(matchers)

if (typeof window !== 'undefined') {
  // oxlint-disable-next-line typescript/unbound-method
  window.HTMLElement.prototype.scrollIntoView ??= () => {}
  window.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  // motion-v cancels in-flight WAAPI animations on unmount. happy-dom rejects
  // `animation.finished` with AbortError and nobody catches it.
  // oxlint-disable-next-line typescript/unbound-method
  const cancelAnimation = window.Animation?.prototype.cancel
  if (cancelAnimation) {
    window.Animation.prototype.cancel = function (this: Animation) {
      void this.finished.catch(() => {})
      return cancelAnimation.call(this)
    }
  }

  // happy-dom can fire Animation.finish after motion-v has already cleared
  // the pooled animation's `tracks`. onNativeFinish then reads undefined.
  // oxlint-disable-next-line typescript/unbound-method
  const finishAnimation = window.Animation?.prototype.finish
  if (finishAnimation) {
    window.Animation.prototype.finish = function (this: Animation & { tracks?: unknown }) {
      if ('tracks' in this && this.tracks == null) return
      try {
        return finishAnimation.call(this)
      } catch (error) {
        if (error instanceof TypeError && String(error.message).includes("reading 'tracks'")) {
          return
        }
        throw error
      }
    }
  }
}
