---
dependencies:
  - 'vue-router'
---

# Breadcrumb

面包屑。按 `items` 画出路径。有 `to` 的项走 Link，最后一项标成当前页。同名 `label` 只留先出现的那一项。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/breadcrumb
```

## Usage

## Props

| 属性            | 说明                                                               | 类型                               | 默认值  |
| --------------- | ------------------------------------------------------------------ | ---------------------------------- | ------- |
| `as`            | 渲染为的元素或组件（Reka UI `Primitive`）                          | `AsTag \| Component`               | `'div'` |
| `asChild`       | 合并到子元素上渲染（Reka UI composition）                          | `boolean`                          | `false` |
| `items`         | 面包屑项。每项有 `label`，可选 `icon`、`to`。按 `label` 去重       | `BreadcrumbItem[]`                 | —       |
| `linkProps`     | 传给带 `to` 的 Link。不含 `label` 和 `to`                          | `Omit<LinkProps, 'label' \| 'to'>` | —       |
| `separator`     | 分隔符文案。没有 `separatorIcon` 时显示                            | `string`                           | `'/'`   |
| `separatorIcon` | 分隔符图标（Iconify）。有则替换 `separator`                        | `IconName`                         | —       |
| `class`         | 根节点额外 class                                                   | `any`                              | —       |
| `ui`            | 覆盖 slots 样式（`root` / `list` / `item` / `icon` / `separator`） | `Partial<BreadcrumbStyleSlots>`    | —       |

## Slots

| 插槽        | 说明                                                                            |
| ----------- | ------------------------------------------------------------------------------- |
| `start`     | 列表前面的内容                                                                  |
| `default`   | 每一项的内容。作用域参数：`item`、`index`、`active`。未提供时显示图标和 `label` |
| `separator` | 项与项之间的分隔。未提供时用 `separatorIcon` 或 `separator`                     |
| `end`       | 列表后面的内容                                                                  |

## Accessibility

根节点默认是 `div`（Reka UI `Primitive`），`data-slot="breadcrumb"`。列表是 `ul` / `li`。最后一项带 `data-active`。有 `to` 的项渲染成 Link，根节点是原生 `a`，`data-slot="breadcrumb-item"`。没有 `to` 的项是 `span`。

### Keyboard Interactions

| Key     | Description                         |
| ------- | ----------------------------------- |
| `Enter` | 激活带 `to` 的项（该项渲染为 Link） |
