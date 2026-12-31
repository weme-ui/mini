---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Bar Chart

柱状图。按数据画出一组柱。默认横轴用数据下标，纵轴读 `value`。X 轴刻度有 `label` 时显示 `label`。颜色、字体和轴的样式由外面的 `ChartConfigProvider` 写到 `html` 上。柱自己的填充和描边也会登记进去，写到 `html`。实例上的 `theme` 写在根节点上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/bar-chart
```

## Usage

## Props

| 属性              | 说明                                                                                                                                 | 类型                                                       | 默认值    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | --------- |
| `data`            | 图表数据。每项至少有 `value`。`value` 是数字时画一根柱，是数字数组时按组画多根柱。有 `label` 时 X 轴刻度显示 `label`。其余字段可自定 | `D[]`                                                      | —         |
| `axis`            | 是否画轴。`true` 画两轴，`'x'` / `'y'` 只画对应轴                                                                                    | `boolean \| 'x' \| 'y'`                                    | `false`   |
| `grid`            | 是否画网格。`true` 两轴都画，`'x'` / `'y'` 只给对应轴加网格                                                                          | `boolean \| 'x' \| 'y'`                                    | `false`   |
| `xKey`            | 横轴字段                                                                                                                             | `keyof D`                                                  | `'x'`     |
| `yKey`            | 纵轴字段                                                                                                                             | `keyof D`                                                  | `'value'` |
| `barPadding`      | 组内柱间距，范围 `[0, 1)`                                                                                                            | `number`                                                   | `0.25`    |
| `gradient`        | 柱填充渐变。`true` 用默认渐变                                                                                                        | `boolean \| Gradient`                                      | `true`    |
| `roundedCorners`  | 柱圆角。`true` 用默认半径                                                                                                            | `number \| boolean`                                        | `true`    |
| `tooltipTemplate` | 十字准星提示内容。有值才渲染 `VisTooltip` 和 `VisCrosshair`                                                                          | `(d: D) => string`                                         | —         |
| `width`           | 图表宽度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                                                                         | `number \| string`                                         | —         |
| `height`          | 图表高度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                                                                         | `number \| string`                                         | —         |
| `container`       | 传给 `VisXYContainer` 的配置                                                                                                         | `Omit<XYContainerConfigInterface<D>, 'width' \| 'height'>` | —         |
| `theme`           | 覆盖这一份柱状图的主题。键会写成根节点上的 `--vis-{key}`                                                                             | `BarChartTheme`                                            | —         |

未传 `theme` 时用默认值：`grouped-bar-fill-color` 为 `var(--vis-color-main)`，`grouped-bar-stroke-color` 为 `none`，`grouped-bar-stroke-width` 为 `0px`。这些默认值登记后由 `ChartConfigProvider` 写到 `html`。`ChartConfigProvider` 的 `theme` 可以盖住同名键。这里的 `theme` 写在根节点上，优先于 `html`。

其余字段透传 Unovis `VisGroupedBar`。`x`、`y` 始终由 `xKey`、`yKey` 生成。未写的字段用 Unovis 默认：`groupPadding` 为 `0.05`，`barMinHeight` 为 `2`，`orientation` 为 `'vertical'`。`container` 未写的字段用 Unovis 默认：`autoMargin` 为 `true`，`sizing` 为 `'fit'`，`yDirection` 为 `'north'`，`preventEmptyDomain` 为 `null`，`scaleByDomain` 为 `false`，`clipPathExtend` 为 `2`，`margin` 和 `padding` 为 `{ top: 0, bottom: 0, left: 0, right: 0 }`。`ariaLabel` 写在 `container` 里。

## Slots

| 插槽      | 说明                                 |
| --------- | ------------------------------------ |
| `default` | 渲染在容器内，位于柱之后、坐标轴之前 |

## Accessibility

根节点是 Unovis `VisXYContainer` 的 `div`，带 `data-vis-xy-container` 和 `data-slot="bar-chart"`。设置 `container.ariaLabel` 后，渲染时写到该节点的 `aria-label`。
