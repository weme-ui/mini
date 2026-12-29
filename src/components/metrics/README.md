# Metrics

指标。一块数字。可以带标题、说明、图标，旁边再放涨跌和走势。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/metrics
```

## Usage

## Props

| 属性          | 说明                                                                                                                            | 类型                         | 默认值                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ---------------------- |
| `as`          | 渲染为的元素或组件（Reka UI `Primitive`）                                                                                       | `AsTag \| Component`         | `'div'`                |
| `asChild`     | 合并到子元素上渲染（Reka UI composition）                                                                                       | `boolean`                    | `false`                |
| `orientation` | 排列方向。`horizontal` 时内容区两端对齐；`vertical` 时内容区改成纵向拉伸，涨跌区加上内边距                                      | `'horizontal' \| 'vertical'` | `'horizontal'`         |
| `icon`        | 页头图标（Iconify）。提供 `icon` 插槽时，插槽优先                                                                               | `IconName`                   | —                      |
| `title`       | 标题。提供 `title` 插槽时，插槽优先                                                                                             | `string`                     | —                      |
| `description` | 说明。提供 `description` 插槽时，插槽优先                                                                                       | `string`                     | —                      |
| `value`       | 指标数值。会按 `format` 格式化后显示。提供 `value` 插槽时，插槽优先                                                             | `number \| string`           | —                      |
| `format`      | `Intl.NumberFormat` 选项。交给 `useNumberFormatter`                                                                             | `Intl.NumberFormatOptions`   | `{ style: 'decimal' }` |
| `class`       | 根节点额外 class                                                                                                                | `any`                        | —                      |
| `ui`          | 覆盖 slots 样式（`root` / `header` / `icon` / `overview` / `title` / `description` / `content` / `value` / `trend` / `footer`） | `Partial<MetricsStyleSlots>` | —                      |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Slots

| 插槽          | 说明                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| `icon`        | 页头图标。有该插槽或 `icon` 时渲染。未提供插槽时用 `icon` 画 `Icon`                                    |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                                              |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`                                  |
| `action`      | 页头右侧操作。有该插槽时才渲染                                                                         |
| `value`       | 指标数值。有该插槽或 `value` 时渲染。作用域参数 `value` 是格式化后的字符串。未提供插槽时显示格式化结果 |
| `trend`       | 涨跌。有该插槽时才渲染                                                                                 |
| `footer`      | 页脚。有该插槽时才渲染                                                                                 |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`data-slot` 默认是 `metrics`。有标题时根节点 `aria-labelledby` 指向标题，有说明时 `aria-describedby` 指向说明。标题是 `h2`，说明是 `p`。字符串 `icon` 走 `Icon`，默认 `aria-hidden="true"`。
