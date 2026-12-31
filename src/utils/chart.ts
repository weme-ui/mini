export function chartYAccessors<D>(data: D[], yKey: keyof D) {
  let series = 0
  for (const d of data) {
    const value = d[yKey]
    if (Array.isArray(value)) series = Math.max(series, value.length)
  }

  if (series === 0) return (d: D) => d[yKey]

  return Array.from({ length: series }, (_, i) => (d: D) => {
    const value = d[yKey]
    return Array.isArray(value) ? value[i] : i === 0 ? value : undefined
  })
}
