# Separator

分隔内容。可以横着，也可以竖着。有 `label` 时，中间能写一段字。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/separator
```

## Usage

## Props

| 属性            | 说明                                                                                                      | 类型                                            | 默认值         |
| --------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | -------------- |
| `as`            | 渲染为的元素或组件（Reka UI `Primitive`）                                                                 | `AsTag \| Component`                            | `'div'`        |
| `decorative`    | 传给 Reka UI `Separator`。没有 `label` 时根节点仍是 `role="separator"`。有 `label` 时内侧分隔线始终是装饰 | `boolean`                                       | —              |
| `orientation`   | 方向                                                                                                      | `'horizontal' \| 'vertical'`                    | `'horizontal'` |
| `variant`       | 线条样式                                                                                                  | `'solid' \| 'dashed' \| 'dotted' \| 'gradient'` | `'solid'`      |
| `color`         | 线条颜色                                                                                                  | `'default' \| 'elevated' \| 'inverted'`         | `'default'`    |
| `label`         | 中间文案；同时写到外层 `aria-label`。有值才走带标签的结构                                                 | `string`                                        | —              |
| `labelPosition` | 标签位置。没有 `label` 时按 `'none'` 处理                                                                 | `'none' \| 'start' \| 'end' \| 'center'`        | `'center'`     |
| `class`         | 根节点额外 class                                                                                          | `any`                                           | —              |
| `ui`            | 覆盖 slots 样式（`root` / `label` / `line`）                                                              | `Partial<SeparatorStyleSlots>`                  | —              |

## Slots

| 插槽      | 说明                                                  |
| --------- | ----------------------------------------------------- |
| `default` | 标签内容。仅在有 `label` 时渲染；未提供时显示 `label` |

## Accessibility

没有 `label` 时，根节点是 Reka UI `Separator`，默认 `div`，`data-slot="separator"`。模板把 `role` 写成 `separator`。`decorative` 会传下去，但根节点的 `role` 仍是 `separator`。`orientation` 为 `vertical` 时写 `aria-orientation="vertical"`。

有 `label` 时，外层是 `div`，`role="separator"`，`aria-label` 用 `label`。内侧两条线都是装饰用的 `Separator`。
