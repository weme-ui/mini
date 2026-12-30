# useTheme

读写主题偏好。存在 `localStorage` 的 `weme-theme-preferences` 里。主题、明暗、圆角、缩放、强调色、中性色都从这里拿。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-theme
```

## Usage

```ts
import { useTheme } from '~/composables/use-theme'

const { theme, mode, setMode } = useTheme()
```

## Returns

| 字段            | 类型                                       | 说明                                                                      |
| --------------- | ------------------------------------------ | ------------------------------------------------------------------------- |
| `theme`         | `Readonly<ComputedRef<ThemeValue>>`        | 当前主题名。没有存过时是 `'default'`                                      |
| `mode`          | `Readonly<ComputedRef<ThemeModeValue>>`    | 当前明暗。没有存过时是 `'auto'`                                           |
| `radius`        | `Readonly<ComputedRef<ThemeRadiusValue>>`  | 当前圆角。没有存过时是 `'md'`                                             |
| `scaling`       | `Readonly<ComputedRef<ThemeScalingValue>>` | 当前缩放。没有存过时是 `'100%'`                                           |
| `accent`        | `Readonly<ComputedRef<ThemeAccentValue>>`  | 当前强调色。没有存过时是 `'puerto'`                                       |
| `neutral`       | `Readonly<ComputedRef<ThemeNeutralValue>>` | 当前中性色。没有存过时是 `'iron'`                                         |
| `setTheme`      | `(value: ThemeValue) => void`              | 写入主题名。和当前值相同则不动                                            |
| `setMode`       | `(value: ThemeModeValue) => void`          | 写入明暗。和当前值相同则不动                                              |
| `setRadius`     | `(value: ThemeRadiusValue) => void`        | 写入圆角。和当前值相同则不动                                              |
| `setScaling`    | `(value: ThemeScalingValue) => void`       | 写入缩放。和当前值相同则不动                                              |
| `setAccent`     | `(value: ThemeAccentValue) => void`        | 写入强调色。和当前值相同则不动                                            |
| `setNeutral`    | `(value: ThemeNeutralValue) => void`       | 写入中性色。和当前值相同则不动                                            |
| `getThemeColor` | `(color: string) => string \| undefined`   | `'default'` 返回 `undefined`。原始色原样返回。其余返回 `var(--{color}-9)` |

## Types

### `ThemeValue`

`'default' | string`

### `ThemeModeValue`

`'auto' | 'light' | 'dark'`

### `ThemeRadiusValue`

`'default' | ThemeRadius`

### `ThemeScalingValue`

`'default' | ThemeScaling`

### `ThemeAccentValue`

`'default' | (string & {})`

### `ThemeNeutralValue`

`'default' | (string & {})`

### `ThemeContext`

| 字段      | 类型                | 说明   |
| --------- | ------------------- | ------ |
| `theme`   | `ThemeValue`        | 主题名 |
| `mode`    | `ThemeModeValue`    | 明暗   |
| `radius`  | `ThemeRadiusValue`  | 圆角   |
| `scaling` | `ThemeScalingValue` | 缩放   |
| `accent`  | `ThemeAccentValue`  | 强调色 |
| `neutral` | `ThemeNeutralValue` | 中性色 |
