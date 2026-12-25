# Empty

空状态。没有内容时，用标题和说明告诉用户现在是空的。可以加图标，也可以在下面放操作。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/empty
```

## Usage

## Props

| 属性          | 说明                                                                                 | 类型                        | 默认值  |
| ------------- | ------------------------------------------------------------------------------------ | --------------------------- | ------- |
| `as`          | 渲染为的元素或组件（Reka UI `Primitive`）                                            | `AsTag \| Component`        | `'div'` |
| `asChild`     | 合并到子元素上渲染（Reka UI composition）                                            | `boolean`                   | `false` |
| `icon`        | 图标。字符串时画 Icon Tile；也可以直接传 `IconTileProps`                             | `IconName \| IconTileProps` | —       |
| `title`       | 标题。提供 `title` 插槽时，插槽优先                                                  | `string`                    | —       |
| `description` | 说明。提供 `description` 插槽时，插槽优先                                            | `string`                    | —       |
| `size`        | 尺寸。字符串 `icon` 时，Icon Tile 的尺寸跟着走：`sm`→`md`，`md`→`lg`，`lg`→`xl`      | `'sm' \| 'md' \| 'lg'`      | `'md'`  |
| `class`       | 根节点额外 class                                                                     | `any`                       | —       |
| `ui`          | 覆盖 slots 样式（`root` / `header` / `media` / `title` / `description` / `content`） | `Partial<EmptyStyleSlots>`  | —       |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

字符串 `icon` 会画成 Icon Tile：`variant` 为 `'frame'`，并加上 `rounded-full`。

## Slots

| 插槽          | 说明                                                                             |
| ------------- | -------------------------------------------------------------------------------- |
| `media`       | 标题上方的内容。有该插槽或 `icon` 时渲染。未提供插槽时，有 `icon` 才画 Icon Tile |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                        |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`            |
| `default`     | 标题和说明下面的内容。有该插槽时才渲染这块                                       |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`data-slot="empty"`。标题是 `h3`，说明是 `p`。字符串 `icon` 走 Icon Tile，根节点 `aria-hidden="true"`。
