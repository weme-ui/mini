# Avatar

头像。用一张图表示一个人。图还没出来，或加载失败时，显示缩写或图标。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/avatar
```

## Usage

## Props

| 属性             | 说明                                                                            | 类型                                                                                              | 默认值           |
| ---------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------- |
| `as`             | 渲染为的元素或组件（Reka UI `AvatarRoot`）                                      | `AsTag \| Component`                                                                              | `'span'`         |
| `asChild`        | 合并到子元素上渲染（Reka UI composition）                                       | `boolean`                                                                                         | `false`          |
| `color`          | fallback 的语义色                                                               | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error' \| 'inverted'` | `'default'`      |
| `size`           | 尺寸                                                                            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl' \| '4xl'`                                 | `'md'`           |
| `src`            | 图片地址。有值时才渲染 `AvatarImage`                                            | `string`                                                                                          | —                |
| `alt`            | fallback 文案，同时写到图片的 `alt`。有值或提供 `fallback` 插槽时，不走默认图标 | `string`                                                                                          | —                |
| `icon`           | 没有 `alt`、也没有 `fallback` 插槽时显示的图标（Iconify）                       | `IconName`                                                                                        | `'ri:user-line'` |
| `crossOrigin`    | 传给图片加载的 `crossOrigin`                                                    | `AvatarImageProps['crossOrigin']`                                                                 | —                |
| `referrerPolicy` | 传给图片加载的 `referrerPolicy`                                                 | `AvatarImageProps['referrerPolicy']`                                                              | —                |
| `delayMs`        | fallback 延迟出现的毫秒数。未设时立刻显示                                       | `number`                                                                                          | —                |
| `class`          | 根节点额外 class                                                                | `any`                                                                                             | —                |
| `ui`             | 覆盖 slots 样式（`root` / `image` / `fallback` / `icon`）                       | `Partial<AvatarStyleSlots>`                                                                       | —                |

`as`、`asChild` 来自 Reka UI `AvatarRoot`。未在本组件设默认值时，跟上游 `AvatarRoot` 的运行时默认值。

## Events

| 事件                  | 说明                   | 类型                                                  |
| --------------------- | ---------------------- | ----------------------------------------------------- |
| `loadingStatusChange` | 图片加载状态变化时触发 | `[value: 'idle' \| 'loading' \| 'loaded' \| 'error']` |

## Slots

| 插槽       | 说明                                                                      |
| ---------- | ------------------------------------------------------------------------- |
| `fallback` | 图片未显示时的内容。有 `alt` 或提供该插槽时渲染。未提供插槽时显示 `alt`   |
| `icon`     | 没有 `alt`、也没有 `fallback` 插槽时渲染。未提供插槽时用 `icon` 画 `Icon` |
| `default`  | 跟在图片和 fallback 后面                                                  |

## Accessibility

默认是 `span`（Reka UI `AvatarRoot`），`data-slot="avatar"`。图片由 Reka UI `AvatarImage` 渲染，带 `role="img"`，只在加载成功后显示。`alt` 会写到图片的 `alt` 上，同时也用作 fallback 文案。
