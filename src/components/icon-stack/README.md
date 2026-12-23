# Icon Stack

叠起来的图标底座。上面可以放一个图标。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/icon-stack
```

## Usage

## Props

| 属性       | 说明                                                                 | 类型                                                                                | 默认值      |
| ---------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------- |
| `as`       | 渲染为的元素或组件（Reka UI `Primitive`）                            | `AsTag \| Component`                                                                | `'div'`     |
| `asChild`  | 合并到子元素上渲染（Reka UI composition）                            | `boolean`                                                                           | `false`     |
| `icon`     | 底座上的图标（Iconify）。提供默认插槽时不渲染                        | `IconName`                                                                          | —           |
| `color`    | 语义色                                                               | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` |
| `size`     | 尺寸                                                                 | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                      | `'md'`      |
| `contentX` | 内容水平位置，写到 CSS 变量 `--content-x`                            | `string`                                                                            | `'71%'`     |
| `contentY` | 内容垂直位置，写到 CSS 变量 `--content-y`                            | `string`                                                                            | `'58%'`     |
| `class`    | 根节点额外 class                                                     | `any`                                                                               | —           |
| `ui`       | 覆盖 slots 样式（`root` / `layer` / `ellipse` / `wrapper` / `icon`） | `Partial<IconStackStyleSlots>`                                                      | —           |

## Slots

| 插槽      | 说明                                          |
| --------- | --------------------------------------------- |
| `default` | 底座上的内容。未提供时，有 `icon` 才画 `Icon` |

## Accessibility

根节点是 Reka UI `Primitive`，默认 `div`，带 `role="img"`，`data-slot="icon-stack"`。底座 `svg` 带 `aria-hidden="true"`。`role="img"` 需要可访问名称，给根节点写 `aria-label`。
