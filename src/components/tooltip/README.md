# Tooltip

短提示。指针停上去，或焦点落到触发器上时出现。内容走 Portal。外面要有 Reka UI `TooltipProvider`。`ConfigProvider` 已经包了一层。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/tooltip
```

## Usage

## Props

| 属性                      | 说明                                                                                                   | 类型                                                                                                     | 默认值             |
| ------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------ |
| `defaultOpen`             | 传给 Root 的非受控初始打开状态                                                                         | `boolean`                                                                                                | `false`            |
| `open`                    | 受控打开状态。可 `v-model:open`                                                                        | `boolean`                                                                                                | —                  |
| `delayDuration`           | 打开前等待的毫秒数。会覆盖 Provider 上的值                                                             | `number`                                                                                                 | `20`               |
| `disableHoverableContent` | 为真时，指针离开触发器就关，不能停在内容上。未传时跟 Provider                                          | `boolean`                                                                                                | —                  |
| `disableClosingTrigger`   | 为真时，点触发器不会关掉提示。未传时跟 Provider                                                        | `boolean`                                                                                                | —                  |
| `disabled`                | 为真时不打开。未传时跟 Provider                                                                        | `boolean`                                                                                                | —                  |
| `ignoreNonKeyboardFocus`  | 为真时，只有 `:focus-visible` 的焦点才会打开。未传时跟 Provider                                        | `boolean`                                                                                                | —                  |
| `side`                    | 相对触发器的首选边。`top-left` 这类会拆成边和对齐：`left` 为 `start`，`right` 为 `end`。会写进 Content | `'top' \| 'right' \| 'bottom' \| 'left' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top'`            |
| `icon`                    | 内容前的图标（Iconify）。`loading` 时不画                                                              | `IconName`                                                                                               | —                  |
| `content`                 | 提示文案。没有 `content` 插槽时显示这段字                                                              | `string`                                                                                                 | —                  |
| `contentProps`            | 类型里声明了 Content 的 props 和事件。当前实现没有读取这个字段                                         | `Omit<TooltipContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<TooltipContentEmits>>`              | —                  |
| `portal`                  | 传给 Portal 的 props，例如 `to`、`disabled`                                                            | `Partial<TooltipPortalProps>`                                                                            | —                  |
| `arrow`                   | 为真时画箭头。传入对象时当作箭头 props（`width` / `height` 默认 `10` / `5`）                           | `boolean \| Omit<TooltipArrowProps, 'as' \| 'asChild'>`                                                  | `true`             |
| `loading`                 | 为真时画旋转的 `loadingIcon`，不画 `icon`                                                              | `boolean`                                                                                                | —                  |
| `loadingIcon`             | 加载中图标（Iconify）                                                                                  | `IconName`                                                                                               | `'ri:loader-line'` |
| `reference`               | 定位用的参考元素。未传时用触发器自己                                                                   | `ReferenceElement`                                                                                       | —                  |
| `asChild`                 | 合并到触发器的子元素上渲染（Reka UI composition）                                                      | `boolean`                                                                                                | `false`            |
| `class`                   | 触发器的额外 class                                                                                     | `any`                                                                                                    | —                  |
| `ui`                      | 覆盖 slots 样式（`base` / `icon` / `content` / `arrow`）                                               | `Partial<TooltipStyleSlots>`                                                                             | —                  |

`defaultOpen`、`open`、`delayDuration`、`disableHoverableContent`、`disableClosingTrigger`、`disabled`、`ignoreNonKeyboardFocus` 来自 Reka UI Tooltip Root。未写时 `sideOffset`、`collisionPadding` 为 `6`。其余定位字段跟 Reka UI Popper。当前实现把 `content` 交给 Content 的 `defu`；`content` 是字符串时，这份合并不会带上额外 props。

## Events

| 事件          | 说明           | 参数               |
| ------------- | -------------- | ------------------ |
| `update:open` | 打开状态变化时 | `[value: boolean]` |

## Slots

| 插槽      | 说明                                 |
| --------- | ------------------------------------ |
| `default` | 触发器。作用域参数：`open`           |
| `content` | 提示内容。没有该插槽时显示 `content` |

## Accessibility

内部是 Reka UI Tooltip。触发器默认是 `button`。打开时 `aria-describedby` 指向内容。内容里有一段 visually hidden 的 `role="tooltip"`，文字来自内容或 `ariaLabel`。指针移入会按 `delayDuration` 打开，离开或失焦会关闭。需要外层 `TooltipProvider`。

### Keyboard Interactions

| Key      | Description                                                                |
| -------- | -------------------------------------------------------------------------- |
| `Tab`    | 焦点落到触发器时打开。`ignoreNonKeyboardFocus` 为真时只认 `:focus-visible` |
| `Escape` | 关闭提示                                                                   |
