# Progress Bar

进度条。一条横条表示完成了多少。可以带标题、数值和说明。`modelValue` 为 `null` 时表示还不知道进度。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/progress-bar
```

## Usage

## Props

| 属性            | 说明                                                                                                                            | 类型                                                                                | 默认值                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------- |
| `as`            | 渲染为的元素或组件（Reka UI `Primitive`）                                                                                       | `AsTag \| Component`                                                                | `'div'`                |
| `asChild`       | 合并到子元素上渲染（Reka UI composition）                                                                                       | `boolean`                                                                           | `false`                |
| `modelValue`    | 当前进度。可 `v-model`。`null` 时本组件按不确定进度处理：有标题时不显示数值                                                     | `number \| null`                                                                    | —                      |
| `max`           | 进度上限。默认按百分比格式化时，用 `(modelValue ?? 0) / max` 算出显示值                                                         | `number`                                                                            | `100`                  |
| `getValueLabel` | 无障碍名称。未传时，Reka UI 按当前值相对 `max` 的百分比生成                                                                     | `(value: number \| null \| undefined, max: number) => string \| undefined`          | —                      |
| `getValueText`  | 无障碍数值文案。未传时不写 `aria-valuetext`                                                                                     | `(value: number \| null \| undefined, max: number) => string \| undefined`          | —                      |
| `color`         | 指示条颜色                                                                                                                      | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'`            |
| `size`          | 尺寸                                                                                                                            | `'sm' \| 'md' \| 'lg'`                                                              | `'md'`                 |
| `label`         | 标题。有 `label` 插槽或 `label` 时渲染页头。提供 `label` 插槽时，插槽优先                                                       | `string`                                                                            | —                      |
| `help`          | 说明。有 `help` 插槽或 `help` 时渲染。提供 `help` 插槽时，插槽优先                                                              | `string`                                                                            | —                      |
| `hideValue`     | 为真时，有标题也不显示数值                                                                                                      | `boolean`                                                                           | —                      |
| `format`        | 数值格式（`Intl.NumberFormatOptions`）。`style` 为 `'percent'` 时格式化 `(modelValue ?? 0) / max`，否则格式化 `modelValue ?? 0` | `Intl.NumberFormatOptions`                                                          | `{ style: 'percent' }` |
| `class`         | 额外 class。会同时加到根节点和轨道上                                                                                            | `any`                                                                               | —                      |
| `ui`            | 覆盖 slots 样式（`root` / `header` / `label` / `value` / `track` / `indicator` / `help`）                                       | `Partial<ProgressBarStyleSlots>`                                                    | —                      |

`as`、`asChild`、`modelValue`、`max`、`getValueLabel`、`getValueText` 来自 Reka UI Progress Root。未在本组件设默认值时，跟上游运行时默认值。`max` 在上游是 `100`。`as`、`asChild` 跟 Reka UI `Primitive`：`'div'`、`false`。

数值只在有标题、没有 `hideValue`、且不是不确定进度时显示。没有标题时，即使有数值也不画页头。

## Events

| 事件                | 说明                                                   | 类型                                   |
| ------------------- | ------------------------------------------------------ | -------------------------------------- |
| `update:modelValue` | 进度变化时触发。不确定进度时值为 `null` 或 `undefined` | `[value: number \| null \| undefined]` |
| `update:max`        | `max` 被校正时触发                                     | `[value: number]`                      |

## Slots

| 插槽    | 说明                                                                   |
| ------- | ---------------------------------------------------------------------- |
| `label` | 标题。有该插槽或 `label` 时渲染。未提供插槽时显示 `label`              |
| `value` | 数值。有标题、未隐藏数值、且进度确定时渲染。未提供插槽时显示格式化结果 |
| `help`  | 说明。有该插槽或 `help` 时渲染。未提供插槽时显示 `help`                |

## Accessibility

根节点是 Reka UI `ProgressRoot`，默认 `div`，`role="progressbar"`，`data-slot` 默认是 `progress-bar`。带 `aria-valuemin="0"`、`aria-valuemax`（`max`）。进度确定时写 `aria-valuenow`。有 `getValueText` 时写 `aria-valuetext`。`aria-label` 来自 `getValueLabel`；未传时，上游按当前值相对 `max` 的百分比生成。根节点 `data-state` 为 `indeterminate`、`loading` 或 `complete`。标题是 `h4`，说明是 `p`。
