import { describe, expect, it } from 'vitest'
import { chartDataAccessors, chartThemeToStyle } from './chart'

describe('chartThemeToStyle', () => {
  it('turns theme keys into --vis css vars', () => {
    expect(chartThemeToStyle({ color0: 'var(--accent-9)' })).toEqual({
      '--vis-color0': 'var(--accent-9)',
    })
  })
})

describe('chartYAccessors', () => {
  it('returns a single accessor when values are numbers', () => {
    const data = [{ value: 42 }, { value: 58 }]
    const y = chartDataAccessors(data, 'value')

    expect(typeof y).toBe('function')
    expect((y as (d: (typeof data)[number]) => unknown)(data[0])).toBe(42)
    expect((y as (d: (typeof data)[number]) => unknown)(data[1])).toBe(58)
  })

  it('returns one accessor per series when values are arrays', () => {
    const data = [{ value: [42, 43, 44] }, { value: [58, 59] }]
    const y = chartDataAccessors(data, 'value')

    expect(Array.isArray(y)).toBe(true)
    const accessors = y as Array<(d: (typeof data)[number]) => unknown>
    expect(accessors).toHaveLength(3)
    expect(accessors[0](data[0])).toBe(42)
    expect(accessors[1](data[0])).toBe(43)
    expect(accessors[2](data[0])).toBe(44)
    expect(accessors[0](data[1])).toBe(58)
    expect(accessors[1](data[1])).toBe(59)
    expect(accessors[2](data[1])).toBeUndefined()
  })
})
