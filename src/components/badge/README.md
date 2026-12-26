# Badge

标签。一小块文字，用来标状态或分类。可以带图标。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/badge
```

## Usage

## Props

| 属性        | 说明                                                                 | 类型                                                                                | 默认值      |
| ----------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------- |
| `as`        | 渲染为的元素或组件（Reka UI `Primitive`）                            | `AsTag \| Component`                                                                | `'span'`    |
| `asChild`   | 合并到子元素上渲染（Reka UI composition）                            | `boolean`                                                                           | `false`     |
| `variant`   | 外观变体                                                             | `'solid' \| 'soft' \| 'outline' \| 'inverted'`                                      | `'solid'`   |
| `color`     | 语义色                                                               | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` |
| `size`      | 尺寸                                                                 | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                      | `'md'`      |
| `icon`      | 前置图标（Iconify）。有默认插槽时不渲染                              | `IconName`                                                                          | —           |
| `label`     | 文案；同时写到 `aria-label`                                          | `string`                                                                            | —           |
| `to`        | 有值时在内部渲染 `LinkOverlay`，并把 `to` 传过去。同时启用可点击样式 | `LinkProps['to']`                                                                   | —           |
| `target`    | 有 `to` 时传给 `LinkOverlay`                                         | `string`                                                                            | —           |
| `rel`       | 有 `to` 时传给 `LinkOverlay`                                         | `string`                                                                            | —           |
| `tabIndex`  | 焦点顺序                                                             | `number`                                                                            | `0`         |
| `clickable` | 为真时启用可点击样式。有 `to` 时也会启用                             | `boolean`                                                                           | —           |
| `class`     | 根节点额外 class                                                     | `any`                                                                               | —           |
| `ui`        | 覆盖 slots 样式（`root` / `icon`）                                   | `Partial<BadgeStyleSlots>`                                                          | —           |

## Slots

| 插槽      | 说明                                                                                        |
| --------- | ------------------------------------------------------------------------------------------- |
| `icon`    | 前置图标。有 `icon` 或提供该插槽时渲染。未提供时用 `icon` 画 `Icon`。有默认插槽时这块不渲染 |
| `default` | 替换图标和文案。未提供时显示图标和 `label`                                                  |

## Accessibility

默认是 `span`（Reka UI `Primitive`），`data-slot="badge"`。`label` 会写到 `aria-label`。只有图标、没有可见文案时，根节点 `aria-hidden="true"`。按下时 `aria-pressed="true"`。`tabindex` 默认 `0`。有 `to` 时内部是 `LinkOverlay`，默认渲染 `Link`。`LinkOverlay` 用 `before` 铺满父级；当前根节点样式没有 `relative`。

### Keyboard Interactions

| Key     | Description                       |
| ------- | --------------------------------- |
| `Enter` | 激活链接（有 `to`、内部是链接时） |
