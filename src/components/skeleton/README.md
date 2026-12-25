# Skeleton

骨架屏。内容还没出来时，先用一块会闪的占位。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/skeleton
```

## Usage

## Props

| 属性      | 说明                                      | 类型                           | 默认值   |
| --------- | ----------------------------------------- | ------------------------------ | -------- |
| `as`      | 渲染为的元素或组件（Reka UI `Primitive`） | `AsTag \| Component`           | `'div'`  |
| `variant` | 外形                                      | `'text' \| 'rect' \| 'circle'` | `'rect'` |
| `class`   | 根节点额外 class。宽高用它来定            | `any`                          | —        |

`as` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。本组件不透传 `asChild`。

## Accessibility

默认是 `div`（Reka UI `Primitive`）。用来占位，没有自己的 `role` 或 `aria-*`。
