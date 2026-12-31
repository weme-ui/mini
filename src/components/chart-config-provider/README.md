# Chart Config Provider

图表主题。包在外面。把 Unovis 用的颜色、字体和轴样式写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/chart-config-provider
```

## Usage

## Props

| 属性    | 说明                                             | 类型               | 默认值 |
| ------- | ------------------------------------------------ | ------------------ | ------ |
| `theme` | 覆盖默认主题。键会写成 `html` 上的 `--vis-{key}` | `ChartConfigTheme` | —      |

`theme` 是 `ChartConfigTheme`，也就是 `Record<string, string>`。未传的键用默认值：`font-family` 为 `var(--font-sans)`，`color0` 到 `color5` 依次为 `var(--accent-9)`、`var(--info-9)`、`var(--warning-9)`、`var(--error-9)`、`var(--success-9)`、`var(--neutral-9)`，`axis-tick-color` 为 `var(--neutral-4)`，`axis-tick-label-color` 为 `var(--text-muted)`，`axis-grid-color` 为 `var(--neutral-3)`，`crosshair-line-stroke-color` 为 `var(--accent-7)`，`tooltip-background-color` 为 `var(--neutral-2)`，`tooltip-text-color` 为 `var(--neutral-12)`，`tooltip-border-color` 为 `var(--neutral-3)`，`tooltip-padding` 为 `4px 10px`，`donut-background-color` 为 `var(--bg-muted)`，`donut-central-label-text-color` 为 `var(--text-highlighted)`，`donut-central-sub-label-text-color` 为 `var(--text-subtle)`，`heatmap-label-color` 为 `var(--text-subtle)`，`heatmap-color-1` 到 `heatmap-color-4` 依次为 `var(--success-4)`、`var(--success-6)`、`var(--success-9)`、`var(--success-11)`。每个键写到 `html` 的 `--vis-{key}`。

## Slots

| 插槽      | 说明                     |
| --------- | ------------------------ |
| `default` | 被这份图表主题包住的内容 |
