# usePortal

算出 Teleport 要送到哪里。传入目标优先；没传就用 Config Provider 的 `teleportTo`；再没有就落到 `body`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-portal
```

## Usage

```ts
import { ref } from 'vue'
import { usePortal } from '~/composables/use-portal'

const portal = ref<string | HTMLElement>()
const target = usePortal(portal)
```

## Parameters

| 参数     | 说明                                             | 类型                                      | 默认值 |
| -------- | ------------------------------------------------ | ----------------------------------------- | ------ |
| `portal` | 目标。值为空时回退到 Config Provider 或 `'body'` | `Ref<string \| HTMLElement \| undefined>` | —      |

## Returns

返回 `ComputedRef<{ to: string | HTMLElement }>`。

| 字段 | 类型                    | 说明                                                                |
| ---- | ----------------------- | ------------------------------------------------------------------- |
| `to` | `string \| HTMLElement` | 实际传送目标。`portal` 有值用它，否则 `teleportTo`，再否则 `'body'` |

## Types

### `UsePortalOptions`

| 字段         | 类型                    | 说明             |
| ------------ | ----------------------- | ---------------- |
| `to`         | `string \| HTMLElement` | 传送目标         |
| `disabled`   | `boolean`               | 是否禁用传送     |
| `defer`      | `boolean`               | 是否推迟传送     |
| `forceMount` | `boolean`               | 是否强制挂载内容 |
