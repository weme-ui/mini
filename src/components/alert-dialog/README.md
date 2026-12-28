---
dependencies:
  - 'motion-v'
---

# Alert Dialog

确认框。打断当前操作，要你选取消或继续。内容走 Portal，默认带遮罩。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/alert-dialog
```

## Usage

## Props

| 属性            | 说明                                                                                                                               | 类型                                                                                                | 默认值      |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------- |
| `defaultOpen`   | 传给 Root 的非受控初始打开状态                                                                                                     | `boolean`                                                                                           | `false`     |
| `open`          | 受控打开状态。可 `v-model:open`                                                                                                    | `boolean`                                                                                           | —           |
| `unmountOnHide` | 为假时关闭后不卸载内容，改用 CSS 隐藏                                                                                              | `boolean`                                                                                           | `true`      |
| `status`        | 状态。有值时覆盖图标和 `variant`：`info` / `success` / `warning` / `error` 分别用对应图标和同名 variant                            | `'info' \| 'success' \| 'warning' \| 'error'`                                                       | —           |
| `icon`          | 标题旁的图标（Iconify）。`status` 有值时用状态图标。有 `icon` 插槽时不画                                                           | `IconName`                                                                                          | —           |
| `title`         | 标题。有 `title` 插槽或 `title` 时显示 Title。都没有时仍渲染 Title，并用 VisuallyHidden 挂上 id                                    | `string`                                                                                            | —           |
| `description`   | 描述。有 `description` 插槽或 `description` 时显示 Description。都没有时仍渲染 Description，并用 VisuallyHidden 挂上 id            | `string`                                                                                            | —           |
| `actionIcon`    | 确认按钮里的图标。有 `action` 插槽时不画                                                                                           | `IconName`                                                                                          | —           |
| `actionText`    | 确认按钮文案。有 `action` 插槽时不显示                                                                                             | `string`                                                                                            | —           |
| `cancelIcon`    | 取消按钮里的图标。有 `cancel` 插槽时不画                                                                                           | `IconName`                                                                                          | —           |
| `cancelText`    | 取消按钮文案。有 `cancel` 插槽时不显示                                                                                             | `string`                                                                                            | —           |
| `variant`       | 图标颜色，也传给确认按钮的 `color`。`status` 有值时跟 `status`                                                                     | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'`                 | `'default'` |
| `portal`        | 传给 Portal 的 props，例如 `to`、`disabled`                                                                                        | `Partial<AlertDialogPortalProps>`                                                                   | —           |
| `overlay`       | 为真时画遮罩。传入对象时当作 Overlay props。为假时不渲染 Overlay                                                                   | `boolean \| Omit<AlertDialogOverlayProps, 'as' \| 'asChild'>`                                       | `true`      |
| `content`       | 传给 Content 的 props 和事件                                                                                                       | `Omit<AlertDialogContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<AlertDialogContentEmits>>` | —           |
| `dismissible`   | 为假或未传时，点外面、交互到外面或按 `Escape` 会 `preventDefault`，并发出 `close:prevent`。为真时不再拦这些事件                    | `boolean`                                                                                           | —           |
| `asChild`       | 合并到触发器的子元素上渲染（Reka UI composition）                                                                                  | `boolean`                                                                                           | `false`     |
| `class`         | 触发器的额外 class                                                                                                                 | `any`                                                                                               | —           |
| `ui`            | 覆盖 slots 样式（`base` / `overlay` / `content` / `icon` / `wrapper` / `title` / `description` / `actions` / `cancel` / `action`） | `Partial<AlertDialogStyleSlots>`                                                                    | —           |

`defaultOpen`、`open`、`unmountOnHide` 来自 Reka UI Alert Dialog Root。Root 固定 `modal` 为 `true`。Reka UI Alert Dialog Content 自己会拦住点外面和交互到外面，所以即使 `dismissible` 为真，点外面通常也不会关。未提供 `cancel` / `action` 插槽时，取消按钮是 `variant="ghost"`、`size="sm"` 的 Button，确认按钮是 `size="sm"` 的 Button，`color` 跟解析后的 `variant`。`title`、`description` 仍可选，对应插槽可以代替文案。没有标题或描述时，组件仍挂上空的 Title / Description，并用 VisuallyHidden 藏起来，避免 Reka UI 报缺少节点。

## Events

| 事件            | 说明                                                             | 参数               |
| --------------- | ---------------------------------------------------------------- | ------------------ |
| `update:open`   | 打开状态变化时                                                   | `[value: boolean]` |
| `confirm`       | 点确认按钮时                                                     | `[void]`           |
| `close:prevent` | `dismissible` 为假或未传，且点外面、交互到外面或按下 `Escape` 时 | `[void]`           |

## Slots

| 插槽          | 说明                                                          |
| ------------- | ------------------------------------------------------------- |
| `default`     | 触发器。作用域参数：`open`、`close`                           |
| `icon`        | 标题旁的图标。未提供时用解析后的图标画 `Icon`                 |
| `title`       | 标题。未提供时显示 `title`                                    |
| `description` | 描述。未提供时显示 `description`                              |
| `cancel`      | 取消按钮。未提供时画带 `cancelIcon` 和 `cancelText` 的 Button |
| `action`      | 确认按钮。未提供时画带 `actionIcon` 和 `actionText` 的 Button |

## Accessibility

内部是 Reka UI Alert Dialog，固定 modal。触发器默认是 `button`，带 `aria-haspopup="dialog"`、`aria-expanded`，打开时 `aria-controls` 指向内容。内容是 `role="alertdialog"`，`aria-labelledby` 指向标题，`aria-describedby` 指向描述。没有可见标题或描述时，对应节点仍在，只是被 VisuallyHidden 藏起来。打开后焦点落到取消按钮。触发器 `data-slot` 默认是 `alert-dialog-trigger`。内容 `data-slot` 是 `alert-dialog`。

### Keyboard Interactions

| Key               | Description                                          |
| ----------------- | ---------------------------------------------------- |
| `Enter` / `Space` | 触发器是原生 `button` 时打开                         |
| `Escape`          | 关闭。`dismissible` 为假或未传时发出 `close:prevent` |
| `Tab`             | 焦点停在对话框里                                     |
