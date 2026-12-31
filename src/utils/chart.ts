export type ChartTheme = Record<string, string | undefined>

export type ChartComponentTheme<E extends ChartTheme> = Partial<E> &
  Partial<typeof DefaultChartTheme>

/**
 * 默认图表主题
 */
export const DefaultChartTheme: ChartTheme = {
  // Font
  'font-family': 'var(--font-sans)',

  // Colors
  color0: 'var(--accent-9)',
  color1: 'var(--info-9)',
  color2: 'var(--warning-9)',
  color3: 'var(--error-9)',
  color4: 'var(--success-9)',
  color5: 'var(--neutral-9)',

  // Axis
  'axis-tick-color': 'var(--neutral-4)',
  'axis-tick-label-color': 'var(--text-muted)',
  'axis-grid-color': 'var(--neutral-3)',

  // Crosshair
  'crosshair-line-stroke-color': 'var(--accent-7)',

  // Tooltip
  'tooltip-background-color': 'var(--neutral-2)',
  'tooltip-text-color': 'var(--neutral-12)',
  'tooltip-border-color': 'var(--neutral-3)',
  'tooltip-padding': '4px 10px',

  // Scatter
  'scatter-fill-color': 'var(--vis-color-main)',
  'scatter-stroke-color': 'none',
  'scatter-stroke-width': '1px',
  'scatter-fill-opacity': '1',
}

/**
 * 图表数据访问器
 *
 * @param data - 数据
 * @param key - 数据键
 * @returns 数据访问器
 */
export function chartDataAccessors<D>(data: D[], key: keyof D) {
  let series = 0
  for (const d of data) {
    const value = d[key]
    if (Array.isArray(value)) series = Math.max(series, value.length)
  }

  if (series === 0) return (d: D) => d[key]

  return Array.from({ length: series }, (_, i) => (d: D) => {
    const value = d[key]
    return Array.isArray(value) ? value[i] : i === 0 ? value : undefined
  })
}

/**
 * 将图表主题转换为样式
 *
 * @param theme - 图表主题
 * @returns 样式
 */
export function chartThemeToStyle(theme?: ChartTheme): ChartTheme {
  const style: ChartTheme = {}
  if (!theme) return style

  for (const [key, value] of Object.entries(theme)) {
    if (value === undefined) continue
    style[`--vis-${key}`] = value
  }
  return style
}

/**
 * 创建默认的刻度格式化器
 *
 * @param data - 数据
 * @param key - 数据键
 * @returns 刻度格式化器
 */
export function createDefaultTickFormatter<D extends Record<string, any>>(
  data: D[],
  key: keyof D,
): (tick: number) => string {
  return (tick: number) => data.find((d) => d[key] === tick)?.label ?? tick.toString()
}
