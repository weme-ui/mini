---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Line Chart

折线图。按数据画出一条线。默认横轴用数据下标，纵轴读 `value`。X 轴刻度有 `label` 时显示 `label`。颜色、字体和轴的样式由外面的 `ChartConfigProvider` 写到 `html` 上。折线自己的光标和虚线也会登记进去，写到 `html`。实例上的 `theme` 写在根节点上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/line-chart
```

## Usage

## Props

| 属性              | 说明                                                                                                                             | 类型                                                       | 默认值    |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- |
| `data`            | 图表数据。每项至少有 `value`。`value` 是数字时画一条线，是数字数组时画多条线。有 `label` 时 X 轴刻度显示 `label`。其余字段可自定 | `D[]`                                                      | —         |
| `axis`            | 是否画轴。`true` 画两轴，`'x'` / `'y'` 只画对应轴                                                                                | `boolean \| 'x' \| 'y'`                                    | `false`   |
| `grid`            | 是否画网格。`true` 两轴都画，`'x'` / `'y'` 只给对应轴加网格                                                                      | `boolean \| 'x' \| 'y'`                                    | `true`    |
| `xKey`            | 横轴字段                                                                                                                         | `keyof D`                                                  | `'x'`     |
| `yKey`            | 纵轴字段                                                                                                                         | `keyof D`                                                  | `'value'` |
| `scatter`         | 是否画散点。`true` 用默认配置，对象则传给 `VisScatter`                                                                           | `boolean \| ScatterConfigInterface<D>`                     | —         |
| `tooltipTemplate` | 十字准星提示内容。有值才渲染 `VisTooltip` 和 `VisCrosshair`                                                                      | `(d: D) => string`                                         | —         |
| `width`           | 图表宽度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                                                                     | `number \| string`                                         | —         |
| `height`          | 图表高度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style`                                                                     | `number \| string`                                         | —         |
| `container`       | 传给 `VisXYContainer` 的配置                                                                                                     | `Omit<XYContainerConfigInterface<D>, 'width' \| 'height'>` | —         |
| `theme`           | 覆盖这一份折线图的主题。键会写成根节点上的 `--vis-{key}`                                                                         | `LineChartTheme`                                           | —         |

未传 `theme` 时用默认值：`line-cursor` 为 `default`，`line-stroke-dasharray` 为 `none`。这些默认值登记后由 `ChartConfigProvider` 写到 `html`。散点默认值由 `ChartConfigProvider` 提供。`ChartConfigProvider` 的 `theme` 可以盖住同名键。这里的 `theme` 写在根节点上，优先于 `html`。

其余字段透传 Unovis `VisLine`。`x`、`y` 始终由 `xKey`、`yKey` 生成。未写的字段用 Unovis 默认：`curveType` 为 `'monotoneX'`，`lineWidth` 为 `2`。`scatter` 有值时，未写的字段用 Unovis 默认：`size` 为 `10`，`shape` 为 `'circle'`。`container` 未写的字段用 Unovis 默认：`autoMargin` 为 `true`，`sizing` 为 `'fit'`，`yDirection` 为 `'north'`，`preventEmptyDomain` 为 `null`，`scaleByDomain` 为 `false`，`clipPathExtend` 为 `2`，`margin` 和 `padding` 为 `{ top: 0, bottom: 0, left: 0, right: 0 }`。`ariaLabel` 写在 `container` 里。

## Slots

| 插槽      | 说明                                         |
| --------- | -------------------------------------------- |
| `default` | 渲染在容器内，位于折线和散点之后、坐标轴之前 |

## Accessibility

根节点是 Unovis `VisXYContainer` 的 `div`，带 `data-vis-xy-container` 和 `data-slot="line-chart"`。设置 `container.ariaLabel` 后，渲染时写到该节点的 `aria-label`。
