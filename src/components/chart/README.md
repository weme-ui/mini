---
dependencies:
  - '@unovis/ts'
  - '@unovis/vue'
---

# Chart

图表容器。把数据和 Unovis 的图形组件放在一起。默认是 XY 容器，也可以改成 single。颜色、字体和轴的样式由外面的 `ChartConfigProvider` 写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/chart
```

## Usage

## Props

| 属性            | 说明                                                                        | 类型               | 默认值                                     |
| --------------- | --------------------------------------------------------------------------- | ------------------ | ------------------------------------------ |
| `type`          | 容器类型。`xy` 用 Unovis `VisXYContainer`，`single` 用 `VisSingleContainer` | `'xy' \| 'single'` | `'xy'`                                     |
| `data`          | 图表数据                                                                    | `D[]`              | —                                          |
| `duration`      | 容器内组件的动画时长                                                        | `number`           | —                                          |
| `margin`        | 外边距                                                                      | `Spacing`          | `{ top: 0, bottom: 0, left: 0, right: 0 }` |
| `padding`       | 内边距                                                                      | `Spacing`          | `{ top: 0, bottom: 0, left: 0, right: 0 }` |
| `sizing`        | 组件适应容器，或容器跟着组件尺寸扩展                                        | `Sizing \| string` | `'fit'`                                    |
| `width`         | 宽度。像素或 CSS 单位。百分比请写在 `style` 或 `class` 上                   | `number \| string` | —                                          |
| `height`        | 高度。像素或 CSS 单位。百分比请写在 `style` 或 `class` 上                   | `number \| string` | —                                          |
| `svgDefs`       | 容器内组件共用的 SVG defs                                                   | `string`           | —                                          |
| `ariaLabel`     | 无障碍说明。渲染后写到容器的 `aria-label`                                   | `string \| null`   | —                                          |
| `colorFunction` | 容器内组件共用的颜色函数                                                    | `ColorFunction`    | —                                          |
| `class`         | 根节点额外 class                                                            | `any`              | —                                          |

其余字段按 `type` 透传 Unovis 容器配置：`xy` 是 `XYContainerConfigInterface`，`single` 是 `SingleContainerConfigInterface`。`xy` 时 `autoMargin` 默认 `true`，`yDirection` 默认 `'north'`，`preventEmptyDomain` 默认 `null`，`scaleByDomain` 默认 `false`，`clipPathExtend` 默认 `2`。`onRenderComplete` 是回调 prop。

## Slots

| 插槽      | 说明                                          |
| --------- | --------------------------------------------- |
| `default` | 放 Unovis 图形组件，例如 `VisLine`、轴、Donut |

## Accessibility

根节点是 Unovis 容器的 `div`。`xy` 时带 `data-vis-xy-container`，`single` 时带 `data-vis-single-container`。设置 `ariaLabel` 后，渲染时写到该节点的 `aria-label`。
