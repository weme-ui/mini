# Image

图片。显示一张图。加载失败时可以换成另一张。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/image
```

## Usage

## Props

| 属性              | 说明                                      | 类型                                                  | 默认值      |
| ----------------- | ----------------------------------------- | ----------------------------------------------------- | ----------- |
| `as`              | 渲染为的元素或组件（Reka UI `Primitive`） | `AsTag \| Component`                                  | `'img'`     |
| `asChild`         | 合并到子元素上渲染（Reka UI composition） | `boolean`                                             | `false`     |
| `fit`             | 图片如何填进盒子，对应 CSS `object-fit`   | `'none' \| 'contain' \| 'cover' \| 'fill' \| 'scale'` | `'contain'` |
| `src`             | 图片地址                                  | `string`                                              | —           |
| `width`           | 宽度                                      | `string \| number`                                    | —           |
| `height`          | 高度                                      | `string \| number`                                    | —           |
| `fallbackSrc`     | 主图还没成功时用的备用地址                | `string`                                              | —           |
| `fallbackDelayMs` | 开始显示备用图前等待的毫秒数              | `number`                                              | `10`        |
| `alt`             | 替代文本。当前实现没有把它写到渲染节点上  | `string`                                              | —           |
| `loading`         | 原生 `loading`                            | `ImgHTMLAttributes['loading']`                        | `'lazy'`    |
| `referrerPolicy`  | 传给图片的 `referrerPolicy`               | `ImgHTMLAttributes['referrerpolicy']`                 | —           |
| `crossOrigin`     | 传给内部加载用的 `Image` 的 `crossOrigin` | `ImgHTMLAttributes['crossorigin']`                    | —           |
| `class`           | 根节点额外 class                          | `any`                                                 | —           |

`as`、`asChild` 来自 Reka UI `Primitive`。`as` 在本组件默认 `'img'`。`asChild` 未在本组件设默认值时，跟上游 `Primitive` 的运行时默认值。

## Events

| 事件                  | 说明                   | 类型                                                  |
| --------------------- | ---------------------- | ----------------------------------------------------- |
| `loadingStatusChange` | 图片加载状态变化时触发 | `[value: 'idle' \| 'loading' \| 'error' \| 'loaded']` |

## Slots

| 插槽      | 说明                                       |
| --------- | ------------------------------------------ |
| `default` | 根节点里的内容。`as` 为 `img` 时通常用不到 |

## Accessibility

默认是 `img`（Reka UI `Primitive`）。`alt` 目前不会写到图片上。需要可访问名称时，自己加 `aria-label`。
