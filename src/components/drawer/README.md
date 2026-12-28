---
dependencies:
  - 'motion-v'
---

# Drawer

抽屉。贴在屏幕一边，用来看或改一块内容。内容走 Portal，默认带遮罩。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/drawer
```

## Usage

## Props

| 属性            | 说明                                                                                                                                                         | 类型                                                                                      | 默认值             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------ |
| `defaultOpen`   | 传给 Root 的非受控初始打开状态                                                                                                                               | `boolean`                                                                                 | `false`            |
| `open`          | 受控打开状态。可 `v-model:open`                                                                                                                              | `boolean`                                                                                 | —                  |
| `modal`         | 为真时锁住外部交互。传给 Reka UI Dialog Root                                                                                                                 | `boolean`                                                                                 | `true`             |
| `unmountOnHide` | 为假时关闭后不卸载内容，改用 CSS 隐藏                                                                                                                        | `boolean`                                                                                 | `true`             |
| `side`          | 从哪一边滑出                                                                                                                                                 | `'top' \| 'right' \| 'bottom' \| 'left'`                                                  | `'right'`          |
| `icon`          | 标题旁的图标（Iconify）。有 `icon` 插槽时不画。`loading` 为真时改画 `loadingIcon`                                                                            | `IconName`                                                                                | —                  |
| `title`         | 标题。有 `title` 插槽或 `title` 时显示 Title。都没有时仍渲染 Title，并用 VisuallyHidden 挂上 id                                                              | `string`                                                                                  | —                  |
| `description`   | 描述。有 `description` 插槽或 `description` 时显示 Description。都没有时仍渲染 Description，并用 VisuallyHidden 挂上 id                                      | `string`                                                                                  | —                  |
| `width`         | 左右方向的最小宽度，单位 px。写到 `--drawer-width`                                                                                                           | `number`                                                                                  | `400`              |
| `height`        | 上下方向的最小高度，单位 px。写到 `--drawer-height`                                                                                                          | `number`                                                                                  | `300`              |
| `portal`        | 传给 Portal 的 props，例如 `to`、`disabled`                                                                                                                  | `Partial<DialogPortalProps>`                                                              | —                  |
| `overlay`       | 为真时画遮罩。传入对象时也会画遮罩，但对象不会传给 Overlay。为假时不渲染                                                                                     | `boolean \| Omit<DialogOverlayProps, 'as' \| 'asChild'>`                                  | `true`             |
| `content`       | 传给 Content 的 props 和事件                                                                                                                                 | `Omit<DialogContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<DialogContentEmits>>` | —                  |
| `dismissible`   | 为假时，点外面、交互到外面或按 `Escape` 会 `preventDefault`，并发出 `close:prevent`。为真时不再拦这些事件                                                    | `boolean`                                                                                 | `true`             |
| `loading`       | 为真时标题旁改画 `loadingIcon`，并加上旋转                                                                                                                   | `boolean`                                                                                 | —                  |
| `loadingIcon`   | 加载中图标（Iconify）                                                                                                                                        | `IconName`                                                                                | `'ri:loader-line'` |
| `closable`      | 为真时画关闭按钮                                                                                                                                             | `boolean`                                                                                 | —                  |
| `closeIcon`     | 关闭按钮里的图标（Iconify）。有 `close` 插槽时不画                                                                                                           | `IconName`                                                                                | `'ri:close-line'`  |
| `asChild`       | 合并到触发器的子元素上渲染（Reka UI composition）                                                                                                            | `boolean`                                                                                 | `false`            |
| `class`         | 触发器的额外 class                                                                                                                                           | `any`                                                                                     | —                  |
| `ui`            | 覆盖 slots 样式（`base` / `container` / `header` / `icon` / `wrapper` / `title` / `description` / `content` / `footer` / `close` / `closeIcon` / `overlay`） | `Partial<DrawerStyleSlots>`                                                               | —                  |

`defaultOpen`、`open`、`modal`、`unmountOnHide` 来自 Reka UI Dialog Root。`title`、`description` 仍可选，对应插槽可以代替文案。没有标题或描述时，组件仍挂上空的 Title / Description，并用 VisuallyHidden 藏起来，避免 Reka UI 报缺少节点。标题旁的图标只在有可见标题或描述时出现。`side` 为 `left` 或 `right` 时用 `width`，为 `top` 或 `bottom` 时用 `height`。底部按钮靠右。

## Events

| 事件            | 说明                                                       | 参数               |
| --------------- | ---------------------------------------------------------- | ------------------ |
| `update:open`   | 打开状态变化时                                             | `[value: boolean]` |
| `close:prevent` | `dismissible` 为假，且点外面、交互到外面或按下 `Escape` 时 | `[void]`           |

## Slots

| 插槽          | 说明                                                               |
| ------------- | ------------------------------------------------------------------ |
| `default`     | 触发器。作用域参数：`open`、`close`                                |
| `icon`        | 标题旁的图标。未提供时用 `icon` 或加载中的 `loadingIcon` 画 `Icon` |
| `title`       | 标题。未提供时显示 `title`                                         |
| `description` | 描述。未提供时显示 `description`                                   |
| `content`     | 正文                                                               |
| `footer`      | 底部。有该插槽才渲染                                               |
| `close`       | 关闭按钮内容。未提供时画 `closeIcon`                               |

## Accessibility

内部是 Reka UI Dialog，默认 modal。触发器默认是 `button`，带 `aria-haspopup="dialog"`、`aria-expanded`，打开时 `aria-controls` 指向内容。内容是 `role="dialog"`，`aria-labelledby` 指向标题，`aria-describedby` 指向描述。没有可见标题或描述时，对应节点仍在，只是被 VisuallyHidden 藏起来。`closable` 为真时，关闭按钮是 DialogClose。触发器 `data-slot` 默认是 `drawer-trigger`。内容 `data-slot` 是 `drawer`。

### Keyboard Interactions

| Key               | Description                                    |
| ----------------- | ---------------------------------------------- |
| `Enter` / `Space` | 触发器是原生 `button` 时打开                   |
| `Escape`          | 关闭。`dismissible` 为假时发出 `close:prevent` |
| `Tab`             | 焦点停在对话框里                               |
