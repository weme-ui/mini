---
dependencies:
  - 'vue-router'
---

# Link

链接。内部走 Vue Router 的 `RouterLink`。`to` 以 `http` 或 `://` 开头时，当成外链，不走路由。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/link
```

## Usage

## Props

| 属性               | 说明                                                                                         | 类型                                                                                              | 默认值      |
| ------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------- |
| `to`               | 目标路由或地址。必填                                                                         | `RouteLocationRaw`                                                                                | —           |
| `replace`          | 为真时用 `router.replace`，不往历史里推一条                                                  | `boolean`                                                                                         | —           |
| `linkClass`        | Vue Router 用来算链接 class。当前没有传给 `RouterLink`                                       | `LinkClass`                                                                                       | —           |
| `ariaCurrentValue` | 精确激活时 `aria-current` 的值。传给 `RouterLink`；当前 `custom` 渲染的 `<a>` 没有写这个属性 | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'`                         | `'page'`    |
| `viewTransition`   | 支持时把导航 Promise 交给 `document.startViewTransition()`                                   | `boolean`                                                                                         | —           |
| `variant`          | 外观变体                                                                                     | `'default' \| 'underline'`                                                                        | `'default'` |
| `color`            | 语义色                                                                                       | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error' \| 'inverted'` | `'default'` |
| `label`            | 链接文案。没有默认插槽时显示                                                                 | `string`                                                                                          | —           |
| `unstyled`         | 为真时不加语义色样式                                                                         | `boolean`                                                                                         | `false`     |
| `class`            | 根节点额外 class                                                                             | `any`                                                                                             | —           |
| `ui`               | 覆盖 slots 样式。当前模板没有用到                                                            | `Partial<LinkStyleSlots>`                                                                         | —           |

## Slots

| 插槽      | 说明                           |
| --------- | ------------------------------ |
| `default` | 链接内容。未提供时显示 `label` |

## Accessibility

根节点是原生 `a`。内部用 Vue Router 的 `RouterLink`（`custom`）。

### Keyboard Interactions

| Key     | Description |
| ------- | ----------- |
| `Enter` | 激活链接    |
