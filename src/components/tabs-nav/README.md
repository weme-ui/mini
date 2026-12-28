---
dependencies:
  - 'vue-router'
---

# TabsNav

导航标签。外观跟 Tabs 一样，每一项是 Link，没有内容面板。默认插槽里放 `TabsNavItem`，从它读 `to`、`label`、`icon`、`disabled`、`active`。当前项由 `active` 决定。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/tabs-nav
```

## Usage

## Props

| 属性          | 说明                                                                                 | 类型                                               | 默认值         |
| ------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------- | -------------- |
| `variant`     | 外观变体                                                                             | `'line' \| 'pill' \| 'capsule'`                    | `'capsule'`    |
| `orientation` | 排列方向                                                                             | `'horizontal' \| 'vertical'`                       | `'horizontal'` |
| `radius`      | 圆角                                                                                 | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'md'`         |
| `size`        | 尺寸                                                                                 | `'sm' \| 'md' \| 'lg'`                             | `'md'`         |
| `class`       | 根节点额外 class                                                                     | `any`                                              | —              |
| `ui`          | 覆盖 slots 样式（`root` / `wrapper` / `list` / `trigger` / `indicator` / `actions`） | `Partial<TabsNavStyleSlots>`                       | —              |

`TabsNavItem` 必填 `to`。`label` 画在链接上；有 `icon` 时在文案前画 `Icon`。`disabled` 时不跳转。`active` 为真时该项为当前页。`class` 加在链接上。

## Slots

| 插槽          | 说明                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------- |
| `default`     | 各个 `TabsNavItem`。每个子节点的 `to`、`label`、`icon`、`disabled`、`active` 用来生成对应链接 |
| `trigger-end` | 链接末尾。作用域参数是该子节点的 props                                                        |
| `actions`     | 列表旁边。有该插槽才渲染                                                                      |

## Accessibility

根节点是 `nav`，`data-slot` 默认是 `tabs-nav`。每一项是 Link，根节点是原生 `a`。当前项带 `aria-current="page"` 和 `data-active`。禁用项带 `aria-disabled="true"` 和 `tabindex="-1"`。

### Keyboard Interactions

| Key     | Description                                          |
| ------- | ---------------------------------------------------- |
| `Tab`   | 在链接之间移动焦点。禁用项 `tabindex="-1"`，会被跳过 |
| `Enter` | 激活当前链接并跳到对应路由                           |
