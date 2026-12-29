# Item Card Group

条目卡片组。把多条 Item Card 收成一块。可以带标题和说明。默认竖排，也可以改成两列。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/item-card-group
```

## Usage

## Props

| 属性          | 说明                                                                                                      | 类型                               | 默认值   |
| ------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------- | -------- |
| `as`          | 渲染为的元素或组件（Reka UI `Primitive`）                                                                 | `AsTag \| Component`               | `'div'`  |
| `asChild`     | 合并到子元素上渲染（Reka UI composition）                                                                 | `boolean`                          | `false`  |
| `variant`     | 排列方式。`list` 竖排，`grid` 两列                                                                        | `'list' \| 'grid'`                 | `'list'` |
| `title`       | 标题。提供 `title` 插槽时，插槽优先                                                                       | `string`                           | —        |
| `description` | 说明。提供 `description` 插槽时，插槽优先                                                                 | `string`                           | —        |
| `class`       | 根节点额外 class                                                                                          | `any`                              | —        |
| `ui`          | 覆盖 slots 样式（`root` / `header` / `title` / `description` / `action` / `list` / `item` / `itemMedia`） | `Partial<ItemCardGroupStyleSlots>` | —        |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Slots

| 插槽          | 说明                                                                                                                                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `header`      | 整块页头。有 `title` / `description` 或对应插槽时才渲染。未提供插槽时用 `title` / `description`                                                                                                       |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                                                                                                                                             |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`                                                                                                                                 |
| `default`     | 子节点。通常放 `ItemCard`。`Fragment` 会展开。组会把每个子节点的 `as` 设为 `li`，`variant` 设为 `ghost`，写入 `item` 样式，并把 `itemMedia` 传到子节点的 `ui.media`。子节点有 `to` 时按可点击样式处理 |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`data-slot` 默认是 `item-card-group`。标题是 `h2`，说明是 `p`。子节点放在 `ul` 里，每个子节点渲染为 `li`。
