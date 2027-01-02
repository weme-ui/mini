# Alert

提示。一块状态说明。可以带标题、描述、图标，也可以做成整块可点。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/alert
```

## Usage

## Props

| 属性           | 说明                                                                                                                                  | 类型                                                                                | 默认值                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------- |
| `as`           | 渲染为的元素或组件（Reka UI `Primitive`）                                                                                             | `AsTag \| Component`                                                                | `'div'`                   |
| `asChild`      | 合并到子元素上渲染（Reka UI composition）                                                                                             | `boolean`                                                                           | `false`                   |
| `variant`      | 外观变体                                                                                                                              | `'soft' \| 'outline' \| 'inverted'`                                                 | `'soft'`                  |
| `color`        | 语义色                                                                                                                                | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'`               |
| `status`       | 状态。有值时用对应默认图标，并把 `color` 设成同名语义色。有 `status` 时不用 `icon` 和 `color`                                         | `'info' \| 'success' \| 'warning' \| 'error'`                                       | —                         |
| `icon`         | 图标（Iconify）。有 `status` 时不用这个值。提供 `icon` 插槽时，插槽优先                                                               | `IconName`                                                                          | —                         |
| `title`        | 标题。提供 `title` 插槽时，插槽优先                                                                                                   | `string`                                                                            | —                         |
| `description`  | 说明。提供 `description` 插槽时，插槽优先                                                                                             | `string`                                                                            | —                         |
| `to`           | 有值时在内部渲染 `LinkOverlay`，并把 `to` 传过去                                                                                      | `LinkProps['to']`                                                                   | —                         |
| `target`       | 有 `to` 时传给 `LinkOverlay`                                                                                                          | `'_blank' \| '_self' \| '_parent' \| '_top'`                                        | —                         |
| `rel`          | 有 `to` 时传给 `LinkOverlay`                                                                                                          | `string`                                                                            | —                         |
| `dismissible`  | 为真时渲染关闭区域。点关闭会收起提示并触发 `close`                                                                                    | `boolean`                                                                           | —                         |
| `closeIcon`    | 关闭图标（Iconify）。提供 `close` 插槽时，插槽优先                                                                                    | `IconName`                                                                          | `'ri:close-line'`         |
| `externalIcon` | 外链图标（Iconify）。`to` 以 `http` 或 `//` 开头，且没有 `actions` 插槽时显示                                                         | `IconName`                                                                          | `'ri:external-link-line'` |
| `class`        | 根节点额外 class                                                                                                                      | `any`                                                                               | —                         |
| `ui`           | 覆盖 slots 样式（`root` / `wrapper` / `icon` / `content` / `title` / `description` / `actions` / `external` / `close` / `closeIcon`） | `Partial<AlertStyleSlots>`                                                          | —                         |

`as`、`asChild` 来自 Reka UI `Primitive`。未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Events

| 事件    | 说明                         | 类型     |
| ------- | ---------------------------- | -------- |
| `close` | 点关闭时触发，同时把提示收起 | `[void]` |

## Slots

| 插槽          | 说明                                                                           |
| ------------- | ------------------------------------------------------------------------------ |
| `start`       | 根节点开头，内容区前面                                                         |
| `default`     | 替换图标、正文、操作、关闭整块。未提供时按下面几块渲染。这块在 `wrapper` 里    |
| `icon`        | 图标。有该插槽、`status` 或 `icon` 时渲染。未提供插槽时用解析后的图标画 `Icon` |
| `content`     | 正文。有该插槽，或有标题 / 说明时渲染。未提供插槽时用 `title` / `description`  |
| `title`       | 标题。有该插槽或 `title` 时渲染。未提供插槽时显示 `title`                      |
| `description` | 说明。有该插槽或 `description` 时渲染。未提供插槽时显示 `description`          |
| `actions`     | 操作。有该插槽，或 `to` 为外链时渲染。未提供插槽且为外链时画 `externalIcon`    |
| `close`       | 关闭。`dismissible` 为真时渲染。未提供插槽时画 `closeIcon`                     |
| `end`         | 根节点末尾                                                                     |
| `overlay`     | 有 `to` 时传给 `LinkOverlay`。有该插槽时 `LinkOverlay` 走 `asChild`            |

## Accessibility

默认是 `div`（Reka UI `Primitive`），`role="alert"`，`data-slot="alert"`。有标题时根节点 `aria-labelledby` 指向标题，有说明时 `aria-describedby` 指向说明。标题是 `h3`，说明是 `p`。字符串图标走 `Icon`，默认 `aria-hidden="true"`。有 `to` 时内部是 `LinkOverlay`，默认渲染 `Link`。根节点带 `relative`。`dismissible` 时关闭节点带 `aria-label="Close"`。没有 `close` 插槽时关闭节点是 `div`；有 `close` 插槽时是 `button`。

### Keyboard Interactions

| Key               | Description                                                         |
| ----------------- | ------------------------------------------------------------------- |
| `Enter`           | 激活链接（有 `to`、内部是链接时）                                   |
| `Enter` / `Space` | 激活关闭（`dismissible` 且提供了 `close` 插槽、节点是 `button` 时） |
