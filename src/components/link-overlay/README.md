# Link Overlay

覆盖层链接。默认渲染 `Link`。用 `before` 铺满最近的带 `relative` 的父级，整块都能点。`to` 等未声明属性会落到 `Link` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/link-overlay
```

## Usage

## Props

| 属性      | 说明                                      | 类型                 | 默认值  |
| --------- | ----------------------------------------- | -------------------- | ------- |
| `as`      | 渲染为的元素或组件（Reka UI `Primitive`） | `AsTag \| Component` | `Link`  |
| `asChild` | 合并到子元素上渲染（Reka UI composition） | `boolean`            | `false` |
| `class`   | 根节点额外 class                          | `any`                | —       |

`as`、`asChild` 来自 Reka UI `Primitive`。`as` 在本组件默认 `Link`。`asChild` 未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Slots

| 插槽      | 说明     |
| --------- | -------- |
| `default` | 链接内容 |

## Accessibility

默认是 `Link`（Reka UI `Primitive`），根节点是原生 `a`，`data-slot="link-overlay"`。根节点是 `static`，`before` 绝对定位铺满父级。父级需要 `relative`。模板会给根节点加上 `unstyled`。

### Keyboard Interactions

| Key     | Description                                    |
| ------- | ---------------------------------------------- |
| `Enter` | 激活链接（默认 `Link`，或 `as` 为原生 `a` 时） |
