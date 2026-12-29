# Surface

表面。给一块内容铺底色。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/surface
```

## Usage

## Props

| 属性      | 说明                                                                                                                                              | 类型                                                         | 默认值      |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------- |
| `as`      | 渲染为的元素或组件（Reka UI `Primitive`）                                                                                                         | `AsTag \| Component`                                         | `'div'`     |
| `asChild` | 合并到子元素上渲染（Reka UI composition）                                                                                                         | `boolean`                                                    | `false`     |
| `variant` | 底色。`default` 用 `bg-surface`，`elevated` 用 `bg-surface-elevated`，`muted` 用 `bg-surface-muted`，`inverted` 用 `bg-inverted`，`none` 不铺底色 | `'default' \| 'elevated' \| 'muted' \| 'inverted' \| 'none'` | `'default'` |
| `class`   | 根节点额外 class                                                                                                                                  | `any`                                                        | —           |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

`variant` 对应：`default` 用 `bg-surface`，`elevated` 用 `bg-surface-elevated`，`muted` 用 `bg-surface-muted`，`inverted` 用 `bg-inverted`，`none` 不铺底色。

## Slots

| 插槽      | 说明     |
| --------- | -------- |
| `default` | 表面内容 |
