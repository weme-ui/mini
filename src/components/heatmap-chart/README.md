---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Heatmap Chart

热力图。把一列数据铺成格子。默认读 `value`，格子边长 `16`，按容器宽度计算列数并平铺，多出来的数据换行。`value` 为 `null` 时格子空着。颜色、字体由外面的 `ChartConfigProvider` 写到 `html` 上。热力图自己的标签色和色阶也会登记进去，写到 `html`。实例上的 `theme` 写在根节点上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/heatmap-chart
```

## Usage

## Props

| 属性               | 说明                                                                       | 类型                                                             | 默认值                    |
| ------------------ | -------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------- |
| `data`             | 图表数据。每项至少有 `value`。`value` 为 `null` 时该格为空。其余字段可自定 | `D[]`                                                            | —                         |
| `valueKey`         | 取值字段                                                                   | `keyof D`                                                        | `'value'`                 |
| `numRows`          | 行数。写了之后按行数和数据量计算列数                                       | `number`                                                         | —                         |
| `numColumns`       | 列数。未写时按 `cellSize` 和容器宽度计算                                   | `number`                                                         | —                         |
| `cellSize`         | 格子边长。单个数字画正方形                                                 | `number \| [number, number]`                                     | `16`                      |
| `cellPadding`      | 格子间距                                                                   | `number`                                                         | `3`                       |
| `cellCornerRadius` | 格子圆角                                                                   | `number \| boolean`                                              | `3`                       |
| `tooltipTemplate`  | 格子提示内容。有值才渲染 `VisTooltip`                                      | `(d: D) => string`                                               | —                         |
| `width`            | 图表宽度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`               | `number \| string`                                               | —                         |
| `height`           | 图表高度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`               | `number \| string`                                               | —                         |
| `container`        | 传给 `VisSingleContainer` 的配置。会和默认 `sizing` 合并                   | `Omit<SingleContainerConfigInterface<D[]>, 'width' \| 'height'>` | `{ sizing: 'fit_width' }` |
| `theme`            | 覆盖这一份热力图的主题。键会写成根节点上的 `--vis-{key}`                   | `HeatmapChartTheme`                                              | —                         |

未传 `theme` 时用默认值：`heatmap-label-color` 为 `var(--text-subtle)`，`heatmap-color-1` 到 `heatmap-color-4` 依次为 `var(--success-4)`、`var(--success-6)`、`var(--success-9)`、`var(--success-11)`。这些默认值登记后由 `ChartConfigProvider` 写到 `html`。`ChartConfigProvider` 的 `theme` 可以盖住同名键。这里的 `theme` 写在根节点上，优先于 `html`。

其余字段透传 Unovis `VisHeatmap`。`value` 始终由 `valueKey` 生成。未写的字段用 Unovis 默认：`layout` 为 `'column'`，`offset` 为 `0`，`labelHideOverlapping` 为 `true`。写了 `numRows` 或 `numColumns` 时，`container.sizing` 默认改为 `'extend'`，按格子固有尺寸排布。写了 `numRows` 时按列从上到下填，适合星期行。`container` 未写的字段用 Unovis 默认：`margin` 和 `padding` 为 `{ top: 0, bottom: 0, left: 0, right: 0 }`。`ariaLabel` 写在 `container` 里。

## Slots

| 插槽      | 说明                         |
| --------- | ---------------------------- |
| `default` | 渲染在容器内，位于热力图之后 |

## Accessibility

根节点是 Unovis `VisSingleContainer` 的 `div`，带 `data-vis-single-container` 和 `data-slot="heatmap-chart"`。设置 `container.ariaLabel` 后，渲染时写到该节点的 `aria-label`。
