# Avatar Group

头像组。几个头像叠在一起。超出 `max` 时，多出来的收成 `+N`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/avatar-group
```

## Usage

## Props

| 属性             | 说明                                                                | 类型                                                                                              | 默认值  |
| ---------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `as`             | 渲染为的元素或组件（Reka UI `Primitive`）                           | `AsTag \| Component`                                                                              | `'div'` |
| `asChild`        | 合并到子元素上渲染（Reka UI composition）                           | `boolean`                                                                                         | `false` |
| `color`          | 传给子头像和溢出计数的语义色；子头像自己写了 `color` 时以子头像为准 | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error' \| 'inverted'` | —       |
| `size`           | 传给子头像和溢出计数的尺寸；子头像自己写了 `size` 时以子头像为准    | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl' \| '4xl'`                                 | `'md'`  |
| `icon`           | 传给子头像的图标；子头像自己写了 `icon` 时以子头像为准              | `IconName`                                                                                        | —       |
| `crossOrigin`    | 传给子头像和溢出计数的 `crossOrigin`                                | `AvatarProps['crossOrigin']`                                                                      | —       |
| `referrerPolicy` | 传给子头像和溢出计数的 `referrerPolicy`                             | `AvatarProps['referrerPolicy']`                                                                   | —       |
| `delayMs`        | 传给子头像和溢出计数的 fallback 延迟                                | `number`                                                                                          | —       |
| `max`            | 最多显示几个子头像。超出时多一个 `+N`                               | `number`                                                                                          | —       |
| `class`          | 根节点额外 class                                                    | `any`                                                                                             | —       |
| `ui`             | 覆盖 slots 样式（`root` / `avatar`）                                | `Partial<AvatarGroupStyleSlots>`                                                                  | —       |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Slots

| 插槽      | 说明                                                                                          |
| --------- | --------------------------------------------------------------------------------------------- |
| `default` | 子节点。通常放 `Avatar`。`Fragment` 会展开。组会给每个子节点写 `color`、`size`、`icon` 等属性 |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`role="group"`，`data-slot="avatar-group"`。溢出时多出来的计数是一个 `Avatar`，fallback 文案是 `+N`。
