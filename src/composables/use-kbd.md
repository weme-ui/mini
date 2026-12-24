# useKbd

把按键名转成显示用的符号。`meta`、`alt`、`ctrl` 会按是不是 macOS 换。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/use-kbd
```

## Usage

```ts
import { useKbd } from '~/composables/use-kbd'

const { getKbdKey, macOS } = useKbd()
```

## Returns

| 字段        | 类型                                                   | 说明                                                       |
| ----------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| `macOS`     | `ComputedRef<RegExpMatchArray \| null \| '' \| false>` | 当前环境是不是 macOS。用 `userAgent` 是否匹配 `Macintosh;` |
| `getKbdKey` | `(value?: KbdKey \| string) => string[]`               | 把键名转成显示字符。空值返回 `[]`。含 `_` 会拆开再转       |

## kbdKeysMap

键名到显示符号的对照。`meta`、`ctrl`、`alt` 在这张表里是空字符串，实际显示走系统映射。

| 字段         | 说明     |
| ------------ | -------- |
| `meta`       | 空字符串 |
| `ctrl`       | 空字符串 |
| `alt`        | 空字符串 |
| `win`        | `⊞`      |
| `command`    | `⌘`      |
| `shift`      | `⇧`      |
| `control`    | `⌃`      |
| `option`     | `⌥`      |
| `enter`      | `↵`      |
| `delete`     | `⌦`      |
| `backspace`  | `⌫`      |
| `escape`     | `⎋`      |
| `tab`        | `⇥`      |
| `capsLock`   | `⇪`      |
| `arrowUp`    | `↑`      |
| `arrowRight` | `→`      |
| `arrowDown`  | `↓`      |
| `arrowLeft`  | `←`      |
| `pageup`     | `⇞`      |
| `pagedown`   | `⇟`      |
| `home`       | `↖`      |
| `end`        | `↘`      |

## Types

### `KbdKey`

`keyof typeof kbdKeysMap`

### `KbdKeySpecific`

`'meta' | 'alt' | 'ctrl'`
