# useChartTheme

读取 `ChartConfigProvider` 提供的图表主题。公共默认值和各图表 `registerTheme` 登记的主题会合进 `themes`。`ChartConfigProvider` 再和全局 `theme` 合并，写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-chart-theme
```

## Usage

```ts
import { useChartTheme } from '~/composables/use-chart-theme'

const { themes, registerTheme } = useChartTheme()
registerTheme({ 'donut-background-color': 'var(--bg-muted)' })
```

## Returns

| 字段            | 类型                          | 说明                               |
| --------------- | ----------------------------- | ---------------------------------- |
| `themes`        | `ComputedRef<ChartTheme>`     | 公共默认值加上当前已登记的图表主题 |
| `registerTheme` | `(theme: ChartTheme) => void` | 登记图表主题。同名键值已存在时跳过 |

## provideChartTheme

`() => { themes: ComputedRef<ChartTheme>, registerTheme: (theme: ChartTheme) => void }`

创建一份图表主题上下文并 `provide` 给子孙。`ChartConfigProvider` 会调用它。
