# Button

按钮。点一下做一件事。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/button
```

## Usage

## Props

| 属性           | 说明                                       | 类型                                                                                | 默认值             |
| -------------- | ------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------ |
| `as`           | 渲染为的元素或组件（Reka UI `Primitive`）  | `AsTag \| Component`                                                                | `'button'`         |
| `asChild`      | 合并到子元素上渲染（Reka UI composition）  | `boolean`                                                                           | `false`            |
| `variant`      | 外观变体                                   | `'solid' \| 'soft' \| 'outline' \| 'ghost' \| 'plain' \| 'inverse'`                 | `'solid'`          |
| `color`        | 语义色                                     | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'`        |
| `size`         | 尺寸                                       | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                      | `'md'`             |
| `type`         | 原生 button 类型                           | `'button' \| 'submit' \| 'reset'`                                                   | `'button'`         |
| `icon`         | 前置图标（Iconify）                        | `IconName`                                                                          | —                  |
| `label`        | 按钮文案；同时写到 `aria-label`            | `string`                                                                            | —                  |
| `loadingIcon`  | 加载中图标（Iconify）                      | `IconName`                                                                          | `'ri:loader-line'` |
| `loadingLabel` | 加载中文案；未传时回退到 `label`           | `string`                                                                            | —                  |
| `tabIndex`     | 焦点顺序                                   | `number`                                                                            | `0`                |
| `scalable`     | 按下时是否启用缩放动效                     | `boolean`                                                                           | `true`             |
| `loading`      | 是否加载中                                 | `boolean`                                                                           | —                  |
| `disabled`     | 是否禁用                                   | `boolean`                                                                           | —                  |
| `square`       | 是否做成正方形；宽度跟当前 `size` 的高度走 | `boolean`                                                                           | `false`            |
| `class`        | 根节点额外 class                           | `any`                                                                               | —                  |
| `ui`           | 覆盖 slots 样式（`root` / `icon`）         | `Partial<ButtonStyleSlots>`                                                         | —                  |

## Slots

| 插槽            | 说明                                                                                                |
| --------------- | --------------------------------------------------------------------------------------------------- |
| `icon`          | 前置图标。有 `icon` 或提供该插槽时渲染。未提供时用 `icon` 画 `Icon`。loading 时不渲染               |
| `label`         | 文案。未提供插槽且有 `label` 时显示 `label`。loading 时不渲染。当前实现里，提供该插槽后这块不会渲染 |
| `loading-icon`  | 加载图标。仅 loading 时渲染；未提供插槽时用 `loadingIcon`                                           |
| `loading-label` | 加载文案。仅 loading 且有 `loadingLabel` 或 `label` 时渲染；未提供插槽时优先显示 `loadingLabel`     |
| `default`       | 跟在图标和文案后面，loading 时也渲染                                                                |

## Accessibility

默认是原生 `button`（Reka UI `Primitive`）。`label` 会写到 `aria-label`。加载中 `aria-busy="true"`。按下时 `aria-pressed="true"`。`tabindex` 默认 `0`。只有图标、没有可见文案时，自己补 `aria-label`。

### Keyboard Interactions

| Key     | Description                         |
| ------- | ----------------------------------- |
| `Enter` | 激活按钮（`as` 为原生 `button` 时） |
| `Space` | 激活按钮（`as` 为原生 `button` 时） |
