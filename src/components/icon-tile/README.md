# Icon Tile

方块里放图标。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/icon-tile
```

## Usage

## Props

| 属性      | 说明                                          | 类型                                                                                | 默认值      |
| --------- | --------------------------------------------- | ----------------------------------------------------------------------------------- | ----------- |
| `as`      | 渲染为的元素或组件（Reka UI `Primitive`）     | `AsTag \| Component`                                                                | `'span'`    |
| `asChild` | 合并到子元素上渲染（Reka UI composition）     | `boolean`                                                                           | `false`     |
| `variant` | 外观变体                                      | `'solid' \| 'soft' \| 'outline' \| 'frame' \| 'inverted'`                           | `'solid'`   |
| `color`   | 语义色                                        | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` |
| `size`    | 尺寸                                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                              | `'md'`      |
| `icon`    | 方块里的图标（Iconify）。提供默认插槽时不渲染 | `IconName`                                                                          | —           |
| `class`   | 根节点额外 class                              | `any`                                                                               | —           |
| `ui`      | 覆盖 slots 样式（`root` / `icon`）            | `Partial<IconTileStyleSlots>`                                                       | —           |

## Slots

| 插槽      | 说明                                          |
| --------- | --------------------------------------------- |
| `default` | 方块里的内容。未提供时，有 `icon` 才画 `Icon` |

## Accessibility

根节点是 Reka UI `Primitive`，默认 `span`，`data-slot="icon-tile"`，`aria-hidden="true"`。装饰用的可以保持这样。图标自己有含义时，把名称写在旁边的文字上。
