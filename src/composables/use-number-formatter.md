---
dependencies:
  - '@internationalized/number'
---

# useNumberFormatter

按当前 locale 生成 `NumberFormatter`。locale 或格式选项变了，会重新建一个。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-number-formatter
```

## Usage

```ts
import { useNumberFormatter } from '~/composables/use-number-formatter'

const formatter = useNumberFormatter({ style: 'percent' })
```

## Parameters

| 参数      | 说明                                                            | 类型                  | 默认值 |
| --------- | --------------------------------------------------------------- | --------------------- | ------ |
| `options` | 格式选项。传给 `@internationalized/number` 的 `NumberFormatter` | `NumberFormatOptions` | —      |

## Returns

返回 `ComputedRefWithControl<NumberFormatter>`。locale 来自 Reka UI `useLocale`。`options` 用 `toRef` 包一层，和 locale 一起作为 `computedWithControl` 的依赖。
