---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Donut Chart

环形图。按数据画出一圈分段。默认读 `value`。中间可以写 `centralLabel` 和 `centralSubLabel`。颜色、字体由外面的 `ChartConfigProvider` 写到 `html` 上。环形图自己的背景和中心文字颜色也会登记进去，写到 `html`。实例上的 `theme` 写在根节点上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/donut-chart
```

## Usage

## Props

| 属性              | 说明                                                         | 类型                                                             | 默认值    |
| ----------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- | --------- |
| `data`            | 图表数据。每项至少有 `value`。其余字段可自定                 | `D[]`                                                            | —         |
| `valueKey`        | 取值字段                                                     | `keyof D`                                                        | `'value'` |
| `gradient`        | 分段填充渐变。`true` 用默认渐变                              | `boolean \| Gradient`                                            | `true`    |
| `tooltipTemplate` | 分段提示内容。有值才渲染 `VisTooltip`                        | `(d: D) => string`                                               | —         |
| `width`           | 图表宽度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style` | `number \| string`                                               | —         |
| `height`          | 图表高度，单位 px 或 CSS 单位。百分比请用 `class` 或 `style` | `number \| string`                                               | —         |
| `container`       | 传给 `VisSingleContainer` 的配置                             | `Omit<SingleContainerConfigInterface<D[]>, 'width' \| 'height'>` | —         |
| `theme`           | 覆盖这一份环形图的主题。键会写成根节点上的 `--vis-{key}`     | `DonutChartTheme`                                                | —         |

未传 `theme` 时用默认值：`donut-background-color` 为 `var(--bg-muted)`，`donut-central-label-text-color` 为 `var(--text-highlighted)`，`donut-central-sub-label-text-color` 为 `var(--text-subtle)`。这些默认值登记后由 `ChartConfigProvider` 写到 `html`。`ChartConfigProvider` 的 `theme` 可以盖住同名键。这里的 `theme` 写在根节点上，优先于 `html`。

其余字段透传 Unovis `VisDonut`。`value` 始终由 `valueKey` 生成。未写的字段用 Unovis 默认：`arcWidth` 为 `20`，`cornerRadius` 为 `0`，`padAngle` 为 `0`，`showBackground` 为 `true`，`showEmptySegments` 为 `false`，`centralSubLabelWrap` 为 `true`，`angleRange` 为 `[0, 2 * Math.PI]`。`arcWidth` 为 `0` 时画成饼图。`container` 未写的字段用 Unovis 默认：`sizing` 为 `'fit'`，`margin` 和 `padding` 为 `{ top: 0, bottom: 0, left: 0, right: 0 }`。`ariaLabel` 写在 `container` 里。

## Slots

| 插槽      | 说明                         |
| --------- | ---------------------------- |
| `default` | 渲染在容器内，位于环形图之后 |

## Accessibility

根节点是 Unovis `VisSingleContainer` 的 `div`，带 `data-vis-single-container` 和 `data-slot="donut-chart"`。设置 `container.ariaLabel` 后，渲染时写到该节点的 `aria-label`。
