# Kbd

显示按键。`value` 可以是键名，也可以是组合键。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/kbd
```

## Usage

## Props

| 属性      | 说明                                                                          | 类型                                       | 默认值   |
| --------- | ----------------------------------------------------------------------------- | ------------------------------------------ | -------- |
| `as`      | 渲染为的元素或组件（Reka UI `Primitive`）                                     | `AsTag \| Component`                       | `'kbd'`  |
| `asChild` | 合并到子元素上渲染（Reka UI composition）                                     | `boolean`                                  | `false`  |
| `variant` | 外观变体                                                                      | `'soft' \| 'plain'`                        | `'soft'` |
| `size`    | 尺寸                                                                          | `'sm' \| 'md' \| 'lg'`                     | `'md'`   |
| `value`   | 要显示的键。字符串或数组。含 `_` 会拆开。`meta` / `alt` / `ctrl` 按系统换符号 | `KbdKey \| KbdKey[] \| string \| string[]` | —        |
| `class`   | 根节点额外 class                                                              | `any`                                      | —        |

## Accessibility

默认是原生 `kbd`（Reka UI `Primitive`）。
