---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Radial Bar Chart

径向条形图。每条数据画一圈轨道，再按数值填一段弧。默认读 `value`。中间可以写 `centralLabel` 和 `centralSubLabel`。颜色、字体由外面的 `ChartConfigProvider` 写到 `html` 上。径向条自己的背景和中心文字颜色也会登记进去，写到 `html`。实例上的 `theme` 写在根节点上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/radial-bar-chart
```

## Usage

## Props

| 属性              | 说明                                                                               | 类型                                                             | 默认值    |
| ----------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------- |
| `data`            | 图表数据。每项至少有 `value`。`value` 为 `null` 时该圈只留背景轨道。其余字段可自定 | `D[]`                                                            | —         |
| `valueKey`        | 取值字段                                                                           | `keyof D`                                                        | `'value'` |
| `gradient`        | 条填充渐变。`true` 用默认渐变                                                      | `boolean \| Gradient`                                            | `true`    |
| `showBackground`  | 是否画每圈的背景轨道                                                               | `boolean`                                                        | `true`    |
| `tooltipTemplate` | 条提示内容。有值才渲染 `VisTooltip`                                                | `(d: D) => string`                                               | —         |
| `width`           | 图表宽度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                       | `number \| string`                                               | —         |
| `height`          | 图表高度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                       | `number \| string`                                               | —         |
| `container`       | 传给 `VisSingleContainer` 的配置                                                   | `Omit<SingleContainerConfigInterface<D[]>, 'width' \| 'height'>` | —         |
| `theme`           | 覆盖这一份径向条的主题。键会写成根节点上的 `--vis-{key}`                           | `RadialBarChartTheme`                                            | —         |

未传 `theme` 时用默认值：`radial-bar-background-color` 为 `var(--bg-muted)`，`radial-bar-central-label-text-color` 为 `var(--text-highlighted)`，`radial-bar-central-sub-label-text-color` 为 `var(--text-subtle)`。这些默认值登记后由 `ChartConfigProvider` 写到 `html`。`ChartConfigProvider` 的 `theme` 可以盖住同名键。这里的 `theme` 写在根节点上，优先于 `html`。

其余字段透传 Unovis `VisRadialBar`。`value` 始终由 `valueKey` 生成。未写的字段用 Unovis 默认：`trackWidth` 为 `16`，`trackPadding` 为 `4`，`cornerRadius` 为 `0`，`padAngle` 为 `0`，`barMinAngle` 为 `0.01`，`reverseOrder` 为 `false`，`centralSubLabelWrap` 为 `true`，`angleRange` 为 `[0, 2 * Math.PI]`。`maxValue` 未写时按数据推最大值。`container` 未写的字段用 Unovis 默认：`sizing` 为 `'fit'`，`margin` 和 `padding` 为 `{ top: 0, bottom: 0, left: 0, right: 0 }`。`ariaLabel` 写在 `container` 里。

## Slots

| 插槽      | 说明                             |
| --------- | -------------------------------- |
| `default` | 渲染在容器内，位于径向条形图之后 |

## Accessibility

根节点是 Unovis `VisSingleContainer` 的 `div`，带 `data-vis-single-container` 和 `data-slot="radial-bar-chart"`。设置 `container.ariaLabel` 后，渲染时写到该节点的 `aria-label`。
