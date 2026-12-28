---
dependencies:
  - 'motion-v'
---

# Popover

浮层。默认点一下打开，也可以改成悬停。内容走 Portal。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/popover
```

## Usage

## Props

| 属性            | 说明                                                                                                                               | 类型                                                                                                             | 默认值     |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------- |
| `defaultOpen`   | 传给 Root 的非受控初始打开状态                                                                                                     | `boolean`                                                                                                        | `false`    |
| `open`          | 受控打开状态。可 `v-model:open`                                                                                                    | `boolean`                                                                                                        | —          |
| `modal`         | 为真时锁住外部交互，读屏也只看到浮层。类型来自 Reka UI Popover。当前实现只在 `mode` 为 `'hover'` 时转发                            | `boolean`                                                                                                        | `false`    |
| `unmountOnHide` | 为假时关闭后不卸载内容，改用 CSS 隐藏。类型来自 Reka UI Popover。当前实现没有转发                                                  | `boolean`                                                                                                        | `true`     |
| `openDelay`     | 打开前等待的毫秒数。`'click'` 和 `'hover'` 都会转发给 Root。`'hover'` 时由 Reka UI Hover Card 使用                                 | `number`                                                                                                         | `0`        |
| `closeDelay`    | 关闭前等待的毫秒数。`'click'` 和 `'hover'` 都会转发给 Root。`'hover'` 时由 Reka UI Hover Card 使用                                 | `number`                                                                                                         | `0`        |
| `mode`          | `'click'` 用 Reka UI Popover，`'hover'` 用 Hover Card                                                                              | `'click' \| 'hover'`                                                                                             | `'click'`  |
| `side`          | 相对触发器的首选边。会写进 Content                                                                                                 | `'top' \| 'right' \| 'bottom' \| 'left'`                                                                         | `'bottom'` |
| `align`         | 相对触发器的对齐。会写进 Content                                                                                                   | `'start' \| 'center' \| 'end'`                                                                                   | `'center'` |
| `portal`        | 传给 Portal 的 props，例如 `to`、`disabled`                                                                                        | `Partial<PopoverPortalProps>`                                                                                    | —          |
| `content`       | 传给 Content 的 props 和事件。不含 `side` / `align`。未写时 `sideOffset`、`collisionPadding` 为 `6`。其余定位字段跟 Reka UI Popper | `Omit<PopoverContentProps, 'as' \| 'asChild' \| 'side' \| 'align'> & Partial<EmitsToProps<PopoverContentEmits>>` | —          |
| `arrow`         | 为真时画箭头。传入对象时当作箭头 props（`width` / `height` 默认 `10` / `5`）                                                       | `boolean \| Omit<PopoverArrowProps, 'as' \| 'asChild'>`                                                          | `true`     |
| `reference`     | 定位用的参考元素。未传时用触发器或锚点自己                                                                                         | `ReferenceElement`                                                                                               | —          |
| `dismissible`   | 为假时，点外面、交互到外面或按 `Escape` 会 `preventDefault`，并发出 `close:prevent`                                                | `boolean`                                                                                                        | `true`     |
| `asChild`       | 合并到触发器或锚点的子元素上渲染（Reka UI composition）                                                                            | `boolean`                                                                                                        | `false`    |
| `class`         | 触发器和锚点的额外 class                                                                                                           | `any`                                                                                                            | —          |
| `ui`            | 覆盖 slots 样式（`content` / `arrow`）                                                                                             | `Partial<PopoverStyleSlots>`                                                                                     | —          |

## Events

| 事件            | 说明                                                       | 参数               |
| --------------- | ---------------------------------------------------------- | ------------------ |
| `update:open`   | 打开状态变化时                                             | `[value: boolean]` |
| `close:prevent` | `dismissible` 为假，且点外面、交互到外面或按下 `Escape` 时 | `[void]`           |

## Slots

| 插槽      | 说明                                                                                   |
| --------- | -------------------------------------------------------------------------------------- |
| `default` | 触发器。有该插槽才渲染 Trigger。作用域参数：`open`                                     |
| `anchor`  | 自定义锚点。仅 `'click'` 模式且提供该插槽时渲染。作用域参数：有 `close` 时带上 `close` |
| `content` | 浮层内容。作用域参数：`'click'` 模式带 `close`；`'hover'` 模式没有 `close`             |

## Accessibility

`'click'` 时内部是 Reka UI Popover。触发器默认是 `button`，带 `aria-haspopup="dialog"`、`aria-expanded`，打开时 `aria-controls` 指向内容。内容是 `role="dialog"`，`aria-labelledby` 指向触发器。触发器 `data-slot` 默认是 `popover-trigger`，并带 `data-mode`。锚点 `data-slot` 默认是 `popover-anchor`。内容 `data-slot` 是 `popover`。

`'hover'` 时内部是 Reka UI Hover Card。触发器默认是 `a`，没有 `aria-haspopup`。内容没有 `role="dialog"`。指针移入或聚焦会打开，离开或失焦会关闭。

### Keyboard Interactions

| Key               | Description                                        |
| ----------------- | -------------------------------------------------- |
| `Enter` / `Space` | `'click'` 且触发器是原生 `button` 时切换开关       |
| `Escape`          | 关闭浮层。`dismissible` 为假时发出 `close:prevent` |
