# Button Group

一组按钮。排成一行或一列。组里用方向键换焦点。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/button-group
```

## Usage

## Props

| 属性                        | 说明                                                      | 类型                                                                                | 默认值         |
| --------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------- |
| `as`                        | 渲染为的元素或组件（Reka UI `RovingFocusGroup`）          | `AsTag \| Component`                                                                | `'div'`        |
| `asChild`                   | 合并到子元素上渲染（Reka UI composition）                 | `boolean`                                                                           | `false`        |
| `currentTabStopId`          | 当前 tab stop，可 `v-model`                               | `string \| null`                                                                    | —              |
| `defaultCurrentTabStopId`   | 非受控的初始 tab stop                                     | `string`                                                                            | —              |
| `dir`                       | 方向键的阅读方向                                          | `'ltr' \| 'rtl'`                                                                    | `'ltr'`        |
| `loop`                      | 方向键走到尽头后是否绕回                                  | `boolean`                                                                           | `false`        |
| `orientation`               | 排列方向；同时决定方向键轴向                              | `'horizontal' \| 'vertical'`                                                        | `'horizontal'` |
| `preventScrollOnEntryFocus` | 进入组时是否阻止滚动到焦点项                              | `boolean`                                                                           | `false`        |
| `variant`                   | 传给子按钮的外观；子按钮自己写了 `variant` 时以子按钮为准 | `'solid' \| 'soft' \| 'outline' \| 'ghost' \| 'plain' \| 'inverted'`                | `'outline'`    |
| `color`                     | 传给子按钮的语义色；子按钮自己写了 `color` 时以子按钮为准 | `'default' \| 'accent' \| 'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'`    |
| `size`                      | 传给子按钮的尺寸；始终用组上的值                          | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                      | `'md'`         |
| `gap`                       | 子按钮间距；`'none'` 时贴在一起，并关掉按下缩放           | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg'`                                            | `'md'`         |
| `separator`                 | 是否在子按钮之间画分隔线                                  | `boolean`                                                                           | —              |
| `disabled`                  | 是否禁用整组；子按钮自己写了 `disabled` 时以子按钮为准    | `boolean`                                                                           | —              |
| `class`                     | 根节点额外 class                                          | `any`                                                                               | —              |
| `ui`                        | 覆盖 slots 样式（`root` / `button` / `separator`）        | `Partial<ButtonGroupStyleSlots>`                                                    | —              |

## Events

| 事件                      | 说明                                    | 类型                                   |
| ------------------------- | --------------------------------------- | -------------------------------------- |
| `entryFocus`              | 容器获得焦点时触发，可 `preventDefault` | `[event: Event]`                       |
| `update:currentTabStopId` | 当前 tab stop 变化                      | `[value: string \| null \| undefined]` |

## Slots

| 插槽      | 说明                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| `default` | 子节点。通常放 `Button`。`Fragment` 会展开。组会给每个子节点写 `size`、`variant`、`color`、`disabled`、`scalable` |

## Accessibility

根节点是 Reka UI `RovingFocusGroup`，`role="group"`，默认 `data-slot="button-group"`。`orientation` 写到 `aria-orientation`。整组禁用时 `aria-disabled="true"`。组内用方向键移动焦点；禁用的子按钮不进焦点顺序。

### Keyboard Interactions

| Key                        | Description                                          |
| -------------------------- | ---------------------------------------------------- |
| `ArrowLeft` / `ArrowRight` | 水平时移到上一项 / 下一项。`dir` 为 `rtl` 时左右对调 |
| `ArrowUp` / `ArrowDown`    | 垂直时移到上一项 / 下一项                            |
| `Home` / `PageUp`          | 移到第一项                                           |
| `End` / `PageDown`         | 移到最后一项                                         |
| `Tab`                      | 离开组                                               |
