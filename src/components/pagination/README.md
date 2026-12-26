---
dependencies:
  - 'vue-router'
---

# Pagination

分页。按 `total` 和 `itemsPerPage` 算出页数，点页码或前后页切换。内部用 Reka UI 的 Pagination。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/pagination
```

## Usage

## Props

| 属性               | 说明                                                                                           | 类型                                 | 默认值                         |
| ------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------ |
| `as`               | 渲染为的元素或组件（Reka UI `Primitive`）                                                      | `AsTag \| Component`                 | `'nav'`                        |
| `asChild`          | 合并到子元素上渲染（Reka UI composition）                                                      | `boolean`                            | `false`                        |
| `page`             | 当前页。可 `v-model:page`                                                                      | `number`                             | —                              |
| `defaultPage`      | 非受控时的初始页                                                                               | `number`                             | `1`                            |
| `total`            | 总条数                                                                                         | `number`                             | `0`                            |
| `itemsPerPage`     | 每页条数                                                                                       | `number`                             | `10`                           |
| `siblingCount`     | 当前页两侧显示的页码数                                                                         | `number`                             | `2`                            |
| `showEdges`        | 为真时始终显示首页、末页和省略号                                                               | `boolean`                            | `true`                         |
| `clampPage`        | 为真时把当前页限制在有效范围内。`total` 或 `itemsPerPage` 变小导致当前页越界时，会改到最后一页 | `boolean`                            | —                              |
| `disabled`         | 为真时不能切换页                                                                               | `boolean`                            | —                              |
| `variant`          | 外观变体                                                                                       | `'default' \| 'outline'`             | `'default'`                    |
| `size`             | 尺寸                                                                                           | `'sm' \| 'md' \| 'lg'`               | `'md'`                         |
| `placement`        | 对齐                                                                                           | `'start' \| 'center' \| 'end'`       | `'center'`                     |
| `firstPageIcon`    | 首页图标（Iconify）                                                                            | `IconName`                           | `'ri:arrow-left-double-line'`  |
| `firstPageText`    | 首页文案。同时作为首页按钮的 `aria-label`                                                      | `string`                             | —                              |
| `lastPageIcon`     | 末页图标（Iconify）                                                                            | `IconName`                           | `'ri:arrow-right-double-line'` |
| `lastPageText`     | 末页文案。同时作为末页按钮的 `aria-label`                                                      | `string`                             | —                              |
| `prevPageIcon`     | 上一页图标（Iconify）                                                                          | `IconName`                           | `'ri:arrow-left-s-line'`       |
| `prevPageText`     | 上一页文案。同时作为上一页按钮的 `aria-label`                                                  | `string`                             | —                              |
| `nextPageIcon`     | 下一页图标（Iconify）                                                                          | `IconName`                           | `'ri:arrow-right-s-line'`      |
| `nextPageText`     | 下一页文案。同时作为下一页按钮的 `aria-label`                                                  | `string`                             | —                              |
| `ellipsisIcon`     | 省略号图标（Iconify）                                                                          | `IconName`                           | `'ri:more-line'`               |
| `showTotal`        | 为真时显示总条数                                                                               | `boolean`                            | —                              |
| `totalText`        | 总条数文案。`{total}` 会换成总条数。未传时显示 `{total} items`                                 | `string`                             | —                              |
| `showMoreControls` | 为真时显示首页和末页按钮                                                                       | `boolean`                            | —                              |
| `simple`           | 为真时不画页码列表，改成 `当前页 / 总页数`                                                     | `boolean`                            | —                              |
| `navigation`       | 点击首页、上一页、页码、下一页、末页时调用，参数是目标页                                       | `(page: number) => RouteLocationRaw` | —                              |
| `class`            | 根节点额外 class                                                                               | `any`                                | —                              |
| `ui`               | 覆盖 slots 样式（`root` / `list` / `page` / `ellipsis` / `total` / `simple`）                  | `Partial<PaginationStyleSlots>`      | —                              |

## Events

| 事件          | 说明         | 参数              |
| ------------- | ------------ | ----------------- |
| `update:page` | 当前页变化时 | `[value: number]` |

## Slots

| 插槽       | 说明                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------- |
| `start`    | 根节点最前面的内容                                                                        |
| `total`    | 总条数。作用域参数：`total`。未提供时显示 `totalText`                                     |
| `first`    | 首页按钮内容。未提供时显示 `firstPageIcon` 和 `firstPageText`                             |
| `prev`     | 上一页按钮内容。未提供时显示 `prevPageIcon` 和 `prevPageText`                             |
| `page`     | 页码按钮内容。作用域参数：`item`、`index`、`page`、`pageCount`。未提供时显示 `item.value` |
| `ellipsis` | 省略号内容。未提供时显示 `ellipsisIcon`                                                   |
| `next`     | 下一页按钮内容。未提供时显示 `nextPageText` 和 `nextPageIcon`                             |
| `last`     | 末页按钮内容。未提供时显示 `lastPageText` 和 `lastPageIcon`                               |
| `end`      | 根节点最后面的内容                                                                        |

## Accessibility

根节点默认是 `nav`（Reka UI `PaginationRoot`），`data-slot="pagination"`。没有 `aria-label` 或 `aria-labelledby` 时，`aria-label` 为 `pagination`。页码、上一页、下一页是原生 `button`。页码按钮的 `aria-label` 是 `Page {n}`。当前页带 `aria-current="page"` 和 `data-selected="true"`。未传 `prevPageText` / `nextPageText` 时，上一页和下一页按钮当前没有 `aria-label`。首页、末页只在 `showMoreControls` 为真时渲染。省略号在没有可读文本时 `aria-hidden="true"`。

### Keyboard Interactions

| Key     | Description            |
| ------- | ---------------------- |
| `Enter` | 激活当前聚焦的分页按钮 |
| `Space` | 激活当前聚焦的分页按钮 |
