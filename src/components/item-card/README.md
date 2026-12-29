# Item Card

条目卡片。一条记录一块，左边可以放图标，中间是标题和说明，右边可以放操作。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/item-card
```

## Usage

## Props

| 属性          | 说明                                                                                 | 类型                                          | 默认值      |
| ------------- | ------------------------------------------------------------------------------------ | --------------------------------------------- | ----------- |
| `as`          | 渲染为的元素或组件（Reka UI `Primitive`）                                            | `AsTag \| Component`                          | `'div'`     |
| `asChild`     | 合并到子元素上渲染（Reka UI composition）                                            | `boolean`                                     | `false`     |
| `variant`     | 外观变体                                                                             | `'default' \| 'soft' \| 'outline' \| 'ghost'` | `'default'` |
| `icon`        | 图标。字符串时画 Icon Tile；也可以直接传 `IconTileProps`                             | `string \| IconTileProps`                     | —           |
| `title`       | 标题。提供 `title` 插槽时，插槽优先                                                  | `string`                                      | —           |
| `description` | 说明。提供 `description` 插槽时，插槽优先                                            | `string`                                      | —           |
| `to`          | 有值时在内部渲染 `LinkOverlay`，并把 `to` 传过去                                     | `LinkProps['to']`                             | —           |
| `target`      | 有 `to` 时传给 `LinkOverlay`                                                         | `'_blank' \| '_self' \| '_parent' \| '_top'`  | —           |
| `rel`         | 有 `to` 时传给 `LinkOverlay`                                                         | `string`                                      | —           |
| `clickable`   | 待补充                                                                               | `boolean`                                     | —           |
| `class`       | 根节点额外 class                                                                     | `any`                                         | —           |
| `ui`          | 覆盖 slots 样式（`root` / `media` / `content` / `title` / `description` / `action`） | `Partial<ItemCardStyleSlots>`                 | —           |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

字符串 `icon` 会画成 Icon Tile：`variant` 为 `'soft'`，`size` 为 `'md'`。`clickable` 已出现在 props 类型里，当前实现没有读取它。

## Slots

| 插槽          | 说明                                                                       |
| ------------- | -------------------------------------------------------------------------- |
| `media`       | 左侧内容。有该插槽或 `icon` 时渲染。未提供插槽时，有 `icon` 才画 Icon Tile |
| `default`     | 替换标题和说明。未提供时按 `title` / `description` 渲染                    |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                  |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`      |
| `action`      | 右侧操作。有该插槽时才渲染                                                 |
| `overlay`     | 有 `to` 时传给 `LinkOverlay`。有该插槽时 `LinkOverlay` 走 `asChild`        |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`data-slot` 默认是 `item-card`。有标题时根节点 `aria-labelledby` 指向标题，有说明时 `aria-describedby` 指向说明。标题是 `h3`，说明是 `p`。Icon Tile 根节点 `aria-hidden="true"`。有 `to` 时内部是 `LinkOverlay`，默认渲染 `Link`。根节点带 `relative`。

### Keyboard Interactions

| Key     | Description                       |
| ------- | --------------------------------- |
| `Enter` | 激活链接（有 `to`、内部是链接时） |
