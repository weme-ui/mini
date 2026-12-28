---
dependencies:
  - 'motion-v'
---

# Tabs

标签页。一次只看一块内容。默认插槽里放 `TabsContent`，触发器从它读 `value`、`label`、`icon`、`disabled`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/tabs
```

## Usage

## Props

| 属性             | 说明                                                                                                                | 类型                                               | 默认值         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------------- |
| `as`             | 渲染为的元素或组件。传给 Reka UI Tabs Root                                                                          | `AsTag \| Component`                               | `'div'`        |
| `asChild`        | 合并到子元素上渲染（Reka UI composition）                                                                           | `boolean`                                          | `false`        |
| `defaultValue`   | 非受控初始值。未传时，用第一个带 `active` 的子节点的 `value`                                                        | `string \| number`                                 | —              |
| `modelValue`     | 受控当前值。可 `v-model`                                                                                            | `string \| number`                                 | —              |
| `activationMode` | `automatic` 时焦点落到触发器就切换；`manual` 时要再按 `Enter` / `Space` 或点击                                      | `'automatic' \| 'manual'`                          | `'automatic'`  |
| `dir`            | 阅读方向。未传时跟 ConfigProvider，否则按 LTR                                                                       | `'ltr' \| 'rtl'`                                   | —              |
| `orientation`    | 传给 Tabs Root 前由 `side` 覆盖：`top` / `bottom` 为 `horizontal`，`left` / `right` 为 `vertical`                   | `'horizontal' \| 'vertical'`                       | `'horizontal'` |
| `unmountOnHide`  | 为假时隐藏的内容不卸载。`animate` 为真时只挂载当前内容，这项不影响未选中面板                                        | `boolean`                                          | `true`         |
| `variant`        | 外观变体                                                                                                            | `'line' \| 'pill' \| 'capsule'`                    | `'capsule'`    |
| `side`           | 触发器在哪一边                                                                                                      | `'top' \| 'bottom' \| 'left' \| 'right'`           | `'top'`        |
| `radius`         | 圆角                                                                                                                | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'md'`         |
| `size`           | 尺寸                                                                                                                | `'sm' \| 'md' \| 'lg'`                             | `'md'`         |
| `list`           | 传给 List 的 props，例如 `loop`                                                                                     | `Omit<TabsListProps, 'asChild'>`                   | —              |
| `trigger`        | 传给每个 Trigger 的 props                                                                                           | `Omit<TabsTriggerProps, 'asChild'>`                | —              |
| `indicator`      | 传给 Indicator 的 props                                                                                             | `Omit<TabsIndicatorProps, 'asChild'>`              | —              |
| `animate`        | 为真时切换内容带入场和离场动画，并给 indicator 加位移过渡。横向从左划入，纵向从上划入。为假时不播内容动画           | `boolean`                                          | `true`         |
| `class`          | 根节点额外 class                                                                                                    | `any`                                              | —              |
| `ui`             | 覆盖 slots 样式（`root` / `wrapper` / `list` / `trigger` / `icon` / `label` / `indicator` / `actions` / `content`） | `Partial<TabsStyleSlots>`                          | —              |

`as`、`asChild`、`defaultValue`、`modelValue`、`activationMode`、`dir`、`orientation`、`unmountOnHide` 来自 Reka UI Tabs Root。

`TabsContent` 必填 `value`。`label` 画在触发器上；有 `icon` 时在文案前画 `Icon`。`disabled` 禁用对应触发器。`active` 在未传 `defaultValue` 时用来选初始项。`as`、`asChild`、`forceMount` 传给 Reka UI Tabs Content。`forceMount` 为真时即使未选中也挂载内容。`animate` 为真时，当前内容会带 `forceMount` 挂上，方便离场动画跑完。

## Events

| 事件                | 说明         | 参数                          |
| ------------------- | ------------ | ----------------------------- |
| `update:modelValue` | 当前值变化时 | `[payload: string \| number]` |

## Slots

| 插槽          | 说明                                                                                               |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `default`     | 各个 `TabsContent`。每个子节点的 `value`、`label`、`icon`、`disabled`、`active` 用来生成对应触发器 |
| `trigger-end` | 触发器末尾。作用域参数是该子节点的 props                                                           |
| `actions`     | 列表旁边。有该插槽才渲染                                                                           |

## Accessibility

内部是 Reka UI Tabs。根节点默认是 `div`，`data-slot` 默认是 `tabs`。列表是 `role="tablist"`。触发器默认是 `button`，`role="tab"`，带 `aria-selected`，选中时 `aria-controls` 指向对应内容。内容是 `role="tabpanel"`。`animate` 为真时，页面上只有当前这块 `role="tabpanel"`。

### Keyboard Interactions

| Key                        | Description                                       |
| -------------------------- | ------------------------------------------------- |
| `ArrowLeft` / `ArrowRight` | 水平时在触发器之间移动。`dir` 为 `rtl` 时左右对调 |
| `ArrowUp` / `ArrowDown`    | 垂直时在触发器之间移动                            |
| `Home` / `PageUp`          | 移到第一个触发器                                  |
| `End` / `PageDown`         | 移到最后一个触发器                                |
| `Enter` / `Space`          | `activationMode` 为 `manual` 时激活当前触发器     |
