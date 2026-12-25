# Card

卡片。一块内容。可以带标题、说明、图标，下面放正文和页脚。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/card
```

## Usage

## Props

| 属性          | 说明                                                                                                                                     | 类型                         | 默认值       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------ |
| `as`          | 渲染为的元素或组件（Reka UI `Primitive`）                                                                                                | `AsTag \| Component`         | `'div'`      |
| `asChild`     | 合并到子元素上渲染（Reka UI composition）                                                                                                | `boolean`                    | `false`      |
| `orientation` | 排列方向。`vertical` 根节点纵向，`horizontal` 横向                                                                                       | `'horizontal' \| 'vertical'` | `'vertical'` |
| `size`        | 尺寸                                                                                                                                     | `'sm' \| 'md' \| 'lg'`       | `'md'`       |
| `icon`        | 页头图标（Iconify）。提供 `icon` 插槽时，插槽优先                                                                                        | `IconName`                   | —            |
| `title`       | 标题。同时写到 `aria-label`。提供 `title` 插槽时，插槽优先                                                                               | `string`                     | —            |
| `description` | 说明。同时写到 `aria-description`。提供 `description` 插槽时，插槽优先                                                                   | `string`                     | —            |
| `class`       | 根节点额外 class                                                                                                                         | `any`                        | —            |
| `ui`          | 覆盖 slots 样式（`root` / `wrapper` / `header` / `icon` / `headerContent` / `title` / `description` / `actions` / `content` / `footer`） | `Partial<CardStyleSlots>`    | —            |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Slots

| 插槽          | 说明                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| `start`       | 根节点开头，内容区前面                                                                                 |
| `default`     | 替换页头、正文、页脚整块。未提供时按下面几块渲染。这块在 `wrapper` 里                                  |
| `header`      | 整块页头。有该插槽，或有标题 / 说明时渲染。未提供插槽时用 `icon` / `title` / `description` / `actions` |
| `icon`        | 页头图标。页头渲染，且有该插槽或 `icon` 时出现。未提供插槽时用 `icon` 画 `Icon`                        |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                                              |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`                                  |
| `actions`     | 页头右侧操作。有该插槽时才渲染                                                                         |
| `content`     | 正文                                                                                                   |
| `footer`      | 页脚。有该插槽时才渲染                                                                                 |
| `end`         | 根节点末尾                                                                                             |

只有图标、没有标题和说明、也没有 `header` 插槽时，页头不会渲染，图标也不会出现。

## Accessibility

默认是 `div`（Reka UI `Primitive`），`data-slot="card"`。`title` 会写到 `aria-label`，`description` 会写到 `aria-description`。标题是 `h3`，说明是 `p`。字符串 `icon` 走 `Icon`，默认 `aria-hidden="true"`。
