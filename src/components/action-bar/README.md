---
dependencies:
  - 'motion-v'
---

# Action Bar

操作条。选中一批内容后，给出批量操作。内容走 Portal。关掉时会收起。`safeArea` 为真时，会按底部安全区定位。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/action-bar
```

## Usage

## Props

| 属性            | 说明                                                                                       | 类型                           | 默认值            |
| --------------- | ------------------------------------------------------------------------------------------ | ------------------------------ | ----------------- |
| `as`            | 渲染为的元素或组件（Reka UI `Primitive`）                                                  | `AsTag \| Component`           | `'div'`           |
| `asChild`       | 合并到子元素上渲染（Reka UI composition）                                                  | `boolean`                      | `false`           |
| `open`          | 是否打开。可 `v-model:open`                                                                | `boolean`                      | `false`           |
| `safeArea`      | 为真时，根节点 `bottom` 用 `safe-area-inset-bottom` 加上 `--action-bar-offset`             | `boolean`                      | `false`           |
| `closeOnEscape` | 为真时按 `Escape` 关闭                                                                     | `boolean`                      | `true`            |
| `portal`        | Teleport 目标。未传时用 Config Provider 的 `teleportTo`，再没有则 `'body'`                 | `string \| HTMLElement`        | —                 |
| `disabled`      | 为真时不渲染操作条，Teleport 也停在原地                                                    | `boolean`                      | —                 |
| `defer`         | 传给 Teleport 的 `defer`                                                                   | `boolean`                      | —                 |
| `forceMount`    | 为真时挂载前也渲染。未传时要等客户端挂载后才出现                                           | `boolean`                      | —                 |
| `closeIcon`     | 关闭图标（Iconify）。提供 `close` 插槽时，插槽优先                                         | `IconName`                     | `'ri:close-line'` |
| `class`         | 根节点额外 class                                                                           | `any`                          | —                 |
| `ui`            | 覆盖 slots 样式（`root` / `viewport` / `selection` / `actions` / `cleanup` / `separator`） | `Partial<ActionBarStyleSlots>` | —                 |

`as`、`asChild` 来自 Reka UI `Primitive`，默认 `'div'`、`false`。`open` 未传时按 `false`。根节点是 `fixed`，水平居中，默认 `bottom` 为 `--action-bar-offset`。打开时从下往上进入，关闭时向下离开。进出场动画走 Motion。

## Events

| 事件          | 说明                                         | 类型              |
| ------------- | -------------------------------------------- | ----------------- |
| `update:open` | 打开状态变化时触发                           | `[open: boolean]` |
| `close`       | 点关闭按钮时触发。多选时通常绑在这里清空选择 | `[void]`          |

点关闭会把 `open` 设为 `false`，并发出 `close`。按 `Escape` 只会改 `open`，不发 `close`。

## Slots

| 插槽        | 说明                                                         |
| ----------- | ------------------------------------------------------------ |
| `selection` | 选中说明，通常写已选条目数量。有该插槽时渲染，后面跟一条分隔 |
| `actions`   | 批量操作，例如编辑、删除。有该插槽时渲染，后面跟一条分隔     |
| `close`     | 关闭按钮内容。未提供时用 `closeIcon` 画 `Icon`               |

关闭按钮始终渲染。

## Accessibility

根节点是 Reka UI `Primitive`，默认 `div`，`role="dialog"`，`tabindex="-1"`，`data-slot` 默认是 `action-bar`。打开时 `data-state` 为 `open`，离场过程中为 `closed`。关闭按钮是原生 `button`，`aria-label="Close"`。分隔线 `aria-hidden="true"`。

### Keyboard Interactions

| Key      | Description                      |
| -------- | -------------------------------- |
| `Escape` | `closeOnEscape` 为真时关闭操作条 |
