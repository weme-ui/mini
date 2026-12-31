# Chart Config Provider

图表主题。包在外面。把共用默认值、各图表登记的主题，以及这里的 `theme` 合并后写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/chart-config-provider
```

## Usage

## Props

| 属性    | 说明                                                 | 类型               | 默认值 |
| ------- | ---------------------------------------------------- | ------------------ | ------ |
| `theme` | 覆盖合并后的主题。键会写成 `html` 上的 `--vis-{key}` | `ChartConfigTheme` | —      |

`theme` 是 `ChartConfigTheme`，也就是 `Record<string, string \| undefined>`。未传的公共键用默认值：`font-family` 为 `var(--font-sans)`，`color0` 到 `color5` 依次为 `var(--accent-9)`、`var(--info-9)`、`var(--warning-9)`、`var(--error-9)`、`var(--success-9)`、`var(--neutral-9)`，`axis-tick-color` 为 `var(--neutral-4)`，`axis-tick-label-color` 为 `var(--text-muted)`，`axis-grid-color` 为 `var(--neutral-3)`，`crosshair-line-stroke-color` 为 `var(--accent-7)`，`tooltip-background-color` 为 `var(--neutral-2)`，`tooltip-text-color` 为 `var(--neutral-12)`，`tooltip-border-color` 为 `var(--neutral-3)`，`tooltip-padding` 为 `4px 10px`，`scatter-fill-color` 为 `var(--vis-color-main)`，`scatter-stroke-color` 为 `none`，`scatter-stroke-width` 为 `1px`，`scatter-fill-opacity` 为 `1`。里面挂着的图表会登记自己的默认主题，一并写到 `html`。这里的 `theme` 盖住同名键。图表自己的 `theme` 写在组件根节点上，优先于 `html`。

## Slots

| 插槽      | 说明                     |
| --------- | ------------------------ |
| `default` | 被这份图表主题包住的内容 |
