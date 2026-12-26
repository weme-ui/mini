---
dependencies:
  - 'motion-v'
---

# usePopover

算出浮层打开、关闭时的 Motion 动画。Popover 用它做高度、透明度和位移。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-popover
```

## Usage

```ts
import { ref } from 'vue'
import { usePopover } from '~/composables/use-popover'

const open = ref(true)

const morph = usePopover({
  open,
  height: 'auto',
  side: 'bottom',
  offset: 6,
})
```

## Parameters

| 参数      | 说明                 | 类型                | 默认值 |
| --------- | -------------------- | ------------------- | ------ |
| `options` | 动画参数。整项可省略 | `UsePopoverOptions` | `{}`   |

`options` 字段：

| 字段     | 说明                                                 | 类型                                            | 默认值     |
| -------- | ---------------------------------------------------- | ----------------------------------------------- | ---------- |
| `open`   | 打开状态。传入 `Ref<boolean>`                        | `Ref<boolean>`                                  | —          |
| `height` | 打开时的高度。`'auto'` 或数字。未传或为 `0` 时按 `0` | `MaybeRefOrGetter<number \| 'auto'>`            | —          |
| `side`   | 浮层在哪一边。左右边走横向位移，上下边走纵向位移     | `MaybeRefOrGetter<PopoverContentProps['side']>` | `'bottom'` |
| `offset` | 位移距离，单位像素。未传或为 `0` 时按 `6`            | `MaybeRefOrGetter<number>`                      | `6`        |

## Returns

返回 `ComputedRef<Options>`（motion-v）。当前实现会写入这些字段：

| 字段         | 类型                    | 说明                                                                                                              |
| ------------ | ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `initial`    | `Options['initial']`    | 进入前：`height: 0`、`opacity: 0`。左右边时 `y` 为 `-offset`，否则 `0`                                            |
| `animate`    | `Options['animate']`    | `height` 用传入高度，未传为 `0`。`opacity` 和 `y` 跟 `open`。下边 `y` 为 `offset`，上边为 `-offset`，左右边为 `0` |
| `transition` | `Options['transition']` | `spring`，`duration: 0.5`，`bounce: 0.2`                                                                          |

## Types

### `UsePopoverOptions`

| 字段     | 类型                                            | 说明         |
| -------- | ----------------------------------------------- | ------------ |
| `open`   | `Ref<boolean>`                                  | 打开状态     |
| `height` | `MaybeRefOrGetter<number \| 'auto'>`            | 打开时的高度 |
| `side`   | `MaybeRefOrGetter<PopoverContentProps['side']>` | 浮层所在边   |
| `offset` | `MaybeRefOrGetter<number>`                      | 位移距离     |
