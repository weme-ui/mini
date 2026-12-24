# Scroll Area

滚动区域。内容超出时用自定义滚动条。根节点要有高度或宽度，否则看不出滚动。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/scroll-area
```

## Usage

## Props

| 属性              | 说明                                                                                                            | 类型                                                     | 默认值    |
| ----------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------- |
| `as`              | 渲染为的元素或组件（Reka UI `Primitive`）                                                                       | `AsTag \| Component`                                     | `'div'`   |
| `dir`             | 阅读方向。未设时跟 `ConfigProvider`，再没有就按 `ltr`                                                           | `'ltr' \| 'rtl'`                                         | —         |
| `type`            | 滚动条何时出现                                                                                                  | `'scroll' \| 'auto' \| 'always' \| 'hover' \| 'glimpse'` | `'hover'` |
| `scrollHideDelay` | 停止交互后多久隐藏滚动条，单位毫秒。未传时，`type` 不是 `'scroll'` 会写成 `0`；`'scroll'` 时用 Reka UI 的 `600` | `number`                                                 | —         |
| `orientation`     | 显示哪条滚动条。未设时横竖都渲染                                                                                | `'horizontal' \| 'vertical'`                             | —         |
| `class`           | 根节点额外 class                                                                                                | `any`                                                    | —         |
| `ui`              | 覆盖 slots 样式（`root` / `viewport` / `scrollbar` / `thumb`）                                                  | `Partial<ScrollAreaStyleSlots>`                          | —         |

## Slots

| 插槽      | 说明         |
| --------- | ------------ |
| `default` | 可滚动的内容 |

## Accessibility

根节点是 Reka UI `ScrollAreaRoot`，默认 `div`，`data-slot="scroll-area"`。视口默认 `tabindex="0"`。滚动走浏览器原生行为，键盘也能滚。具体按键因平台而异。
