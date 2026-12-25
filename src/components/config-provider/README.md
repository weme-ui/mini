# Config Provider

全局配置。包在外面，里面的组件会用这份方向、语言、传送目标和 Tooltip 默认值。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/config-provider
```

## Usage

## Props

| 属性           | 说明                                                                    | 类型                            | 默认值   |
| -------------- | ----------------------------------------------------------------------- | ------------------------------- | -------- |
| `dir`          | 阅读方向，会传给里面的 Reka UI 原语                                     | `'ltr' \| 'rtl'`                | `'ltr'`  |
| `locale`       | 语言，会传给里面的 Reka UI 原语                                         | `string`                        | `'en'`   |
| `scrollBody`   | 锁滚动时，怎样补上滚动条占掉的宽度                                      | `boolean \| ScrollBodyOption`   | `true`   |
| `nonce`        | 全局 `nonce`                                                            | `string`                        | —        |
| `teleportTo`   | 传送类组件的默认目标                                                    | `string \| HTMLElement`         | `'body'` |
| `useId`        | 生成 id 的函数。未传时用 Vue `useId`                                    | `() => string`                  | —        |
| `translations` | 原语自己给辅助技术的文案。当前实现没有把它传给 Reka UI `ConfigProvider` | `Partial<Translations>`         | —        |
| `tooltip`      | 传给 Reka UI `TooltipProvider` 的配置                                   | `Partial<TooltipProviderProps>` | —        |

`dir`、`locale`、`scrollBody`、`nonce`、`teleportTo`、`useId`、`translations` 来自 Reka UI `ConfigProvider`。`dir`、`locale` 未在本组件设默认值时，跟上游 `ConfigProvider` 的运行时默认值。`scrollBody`、`teleportTo`、`useId` 以本组件 `withDefaults` 为准。

`tooltip` 可写 `delayDuration`、`skipDelayDuration`、`disableHoverableContent`、`disableClosingTrigger`、`disabled`、`ignoreNonKeyboardFocus`、`content`。未传时，跟上游 `TooltipProvider` 的运行时默认值：`delayDuration` 为 `700`，`skipDelayDuration` 为 `300`。

## Slots

| 插槽      | 说明                 |
| --------- | -------------------- |
| `default` | 被这份配置包住的内容 |
