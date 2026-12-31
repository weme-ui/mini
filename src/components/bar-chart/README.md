---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Bar Chart

柱状图。按数据画出一组柱。默认横轴用数据下标，纵轴读 `value`。X 轴刻度有 `label` 时显示 `label`。颜色、字体和轴的样式由外面的 `ChartConfigProvider` 写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/bar-chart
```

## Usage

## Props

| 属性                | 说明                                                                                                                                 | 类型                                    | 默认值                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------ |
| `data`              | 图表数据。每项至少有 `value`。`value` 是数字时画一根柱，是数字数组时按组画多根柱。有 `label` 时 X 轴刻度显示 `label`。其余字段可自定 | `D[]`                                   | —                                                            |
| `axis`              | 是否画轴。`true` 画两轴，`'x'` / `'y'` 只画对应轴                                                                                    | `boolean \| 'x' \| 'y'`                 | `false`                                                      |
| `grid`              | 是否画网格。`true` 两轴都画，`'x'` / `'y'` 只给对应轴加网格                                                                          | `boolean \| 'x' \| 'y'`                 | `false`                                                      |
| `xKey`              | 横轴字段                                                                                                                             | `keyof D`                               | `'x'`                                                        |
| `yKey`              | 纵轴字段                                                                                                                             | `keyof D`                               | `'value'`                                                    |
| `config`            | 传给 Unovis `VisGroupedBar` 的配置。会和默认值合并，只写要改的字段即可                                                               | `Partial<GroupedBarConfigInterface<D>>` | `{ barPadding: 0.25, gradient: true, roundedCorners: true }` |
| `crosshairTemplate` | 十字准星提示内容。有值才渲染 `VisTooltip` 和 `VisCrosshair`                                                                          | `(d: D) => string`                      | —                                                            |
| `duration`          | 容器内组件的动画时长                                                                                                                 | `number`                                | —                                                            |
| `margin`            | 外边距                                                                                                                               | `Spacing`                               | `{ top: 0, right: 16, bottom: 32, left: 32 }`                |
| `padding`           | 内边距                                                                                                                               | `Spacing`                               | `{ top: 0, bottom: 0, left: 0, right: 0 }`                   |
| `sizing`            | 组件适应容器，或容器跟着组件尺寸扩展                                                                                                 | `Sizing \| string`                      | `'fit'`                                                      |
| `width`             | 宽度。像素或 CSS 单位。百分比请写在 `style` 或 `class` 上                                                                            | `number \| string`                      | —                                                            |
| `height`            | 高度。像素或 CSS 单位。百分比请写在 `style` 或 `class` 上                                                                            | `number \| string`                      | —                                                            |
| `svgDefs`           | 容器内组件共用的 SVG defs                                                                                                            | `string`                                | —                                                            |
| `ariaLabel`         | 无障碍说明。渲染后写到容器的 `aria-label`                                                                                            | `string \| null`                        | —                                                            |
| `colorFunction`     | 容器内组件共用的颜色函数                                                                                                             | `ColorFunction`                         | —                                                            |

其余字段透传 Unovis `XYContainerConfigInterface`。`autoMargin` 默认 `true`，`yDirection` 默认 `'north'`，`preventEmptyDomain` 默认 `null`，`scaleByDomain` 默认 `false`，`clipPathExtend` 默认 `2`。`onRenderComplete` 是回调 prop。`config` 未写的字段用 Unovis 默认：`groupPadding` 为 `0.05`，`barPadding` 为 `0`，`roundedCorners` 为 `2`，`barMinHeight` 为 `2`，`orientation` 为 `'vertical'`。

## Slots

| 插槽      | 说明                                 |
| --------- | ------------------------------------ |
| `default` | 渲染在容器内，位于柱之后、坐标轴之前 |

## Accessibility

根节点是 Unovis `VisXYContainer` 的 `div`，带 `data-vis-xy-container` 和 `data-slot="bar-chart"`。设置 `ariaLabel` 后，渲染时写到该节点的 `aria-label`。
