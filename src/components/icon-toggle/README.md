---
dependencies:
  - 'motion-v'
---

# Icon Toggle

按 `active` 换图标。切换时有动效，默认 `scale`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/icon-toggle
```

## Usage

## Props

| 属性          | 说明                                   | 类型                                 | 默认值    |
| ------------- | -------------------------------------- | ------------------------------------ | --------- |
| `motion`      | 切换动效                               | `'scale' \| 'backward' \| 'forward'` | `'scale'` |
| `defaultIcon` | 未激活时的图标（Iconify）；必填        | `IconName`                           | —         |
| `activeIcon`  | 激活时的图标。未传时仍用 `defaultIcon` | `IconName`                           | —         |
| `active`      | 是否激活。为真时根节点带 `data-active` | `boolean`                            | —         |
| `class`       | 根节点额外 class                       | `any`                                | —         |

## Accessibility

根节点是 `Icon`（`@iconify/vue`），`role="img"`，默认 `aria-hidden="true"`，`data-slot="icon-toggle"`。`active` 为真时根节点带 `data-active`。
