---
dependencies:
  - 'motion-v'
---

# Overlay

遮罩。铺满视口，挡住后面的内容。打开时淡入。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/overlay
```

## Usage

## Props

| 属性    | 说明             | 类型  | 默认值 |
| ------- | ---------------- | ----- | ------ |
| `class` | 根节点额外 class | `any` | —      |

根节点是 Motion。默认 `fixed inset-0`，背景是 `bg-overlay/80`，并带 `backdrop-blur-sm`。

## Slots

| 插槽      | 说明     |
| --------- | -------- |
| `default` | 遮罩内容 |
