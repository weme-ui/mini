import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { usePopover } from './use-popover'

describe('usePopover', () => {
  it('exports usePopover', () => {
    expect(typeof usePopover).toBe('function')
  })

  it('uses zero height when height is omitted', () => {
    const morph = usePopover()
    expect(morph.value.initial).toEqual({ height: 0, opacity: 0, y: 0 })
    expect(morph.value.animate).toMatchObject({ height: 0 })
    expect(morph.value.transition).toEqual({
      type: 'spring',
      duration: 0.5,
      bounce: 0.2,
    })
  })

  it('opens downward with the default offset', () => {
    const morph = usePopover({ open: ref(true), height: 'auto' })
    expect(morph.value.animate).toEqual({ height: 'auto', opacity: 1, y: 6 })
  })

  it('opens upward with a negative offset', () => {
    const morph = usePopover({ open: ref(true), height: 120, side: 'top', offset: 8 })
    expect(morph.value.initial).toEqual({ height: 0, opacity: 0, y: 0 })
    expect(morph.value.animate).toEqual({ height: 120, opacity: 1, y: -8 })
  })

  it('shifts sideways from a negative initial y', () => {
    const left = usePopover({ open: ref(true), height: 'auto', side: 'left', offset: 10 })
    expect(left.value.initial).toEqual({ height: 0, opacity: 0, y: -10 })
    expect(left.value.animate).toEqual({ height: 'auto', opacity: 1, y: 0 })

    const right = usePopover({ open: ref(false), height: 'auto', side: 'right' })
    expect(right.value.initial).toEqual({ height: 0, opacity: 0, y: -6 })
    expect(right.value.animate).toMatchObject({ height: 'auto' })
  })
})
