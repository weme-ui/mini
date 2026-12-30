# Theme Provider

主题容器。包在外面。属性变了会写进主题。当前值会写到 `html` 上。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/theme-provider
```

## Usage

```vue
<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ThemeProvider from '../theme-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ThemeProvider>
      <Button label="保存发票" />
    </ThemeProvider>
  </div>
</template>
```

```vue
<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ThemeProvider from '../theme-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ThemeProvider mode="dark">
      <Button label="深色" />
    </ThemeProvider>
  </div>
</template>
```

```vue
<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ThemeProvider from '../theme-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ThemeProvider radius="lg">
      <Button label="圆角" />
    </ThemeProvider>
  </div>
</template>
```

## Props

| 属性      | 说明                                       | 类型                | 默认值 |
| --------- | ------------------------------------------ | ------------------- | ------ |
| `theme`   | 主题名。清掉时落到 `'default'`             | `ThemeValue`        | —      |
| `mode`    | 明暗。`'auto'` 跟系统。清掉时落到 `'auto'` | `ThemeModeValue`    | —      |
| `radius`  | 圆角。清掉时落到 `'default'`               | `ThemeRadiusValue`  | —      |
| `scaling` | 缩放。清掉时落到 `'default'`               | `ThemeScalingValue` | —      |
| `accent`  | 强调色。清掉时落到 `'default'`             | `ThemeAccentValue`  | —      |
| `neutral` | 中性色。清掉时落到 `'default'`             | `ThemeNeutralValue` | —      |

属性变化时，会调用 `useTheme` 的对应 setter。`mode` 被清掉时落到 `'auto'`，`theme`、`radius`、`scaling`、`accent`、`neutral` 被清掉时落到 `'default'`。当前主题写到 `html` 的 `data-theme`、`data-radius`、`data-scaling`。`mode` 为 `'dark'`，或 `'auto'` 且系统是深色时，给 `html` 加上 `dark`。`accent`、`neutral` 不是 `'default'` 时，写入 `--custom-accent-1` 到 `--custom-accent-12`、`--custom-neutral-1` 到 `--custom-neutral-12`。

## Slots

| 插槽      | 说明                 |
| --------- | -------------------- |
| `default` | 被这份主题包住的内容 |
