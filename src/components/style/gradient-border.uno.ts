import type { Theme } from '@weme-ui/unocss-preset'
import type { UserExtendUnoConfig } from '@weme-ui/utilities'

const gradientContentFill =
  'color-mix(in oklab, var(--gradient-content) var(--gradient-content-opacity, 85%), transparent)'

const gradientContentLayer = `linear-gradient(${gradientContentFill}, ${gradientContentFill}) padding-box`

export default <UserExtendUnoConfig<Theme>>{
  shortcuts: [
    [
      'gradient-border-diagonal',
      [
        {
          border: '1px solid transparent',
          background: `${gradientContentLayer}, linear-gradient(135deg, var(--border-elevated) 0%, var(--border) 45%, var(--border-elevated) 100%) border-box`,
        },
      ],
    ],
    [
      'gradient-border-vertical',
      [
        {
          border: '1px solid transparent',
          background: `${gradientContentLayer}, linear-gradient(180deg, var(--border-elevated) 0%, var(--border) 100%) border-box`,
        },
      ],
    ],
    [
      /^gradient-content-(.+)$/,
      ([, variant]) => {
        const isOpacity = !isNaN(Number(variant)) && !isNaN(parseFloat(variant))
        if (isOpacity) {
          return `[--gradient-content-opacity:${variant}%]`
        }

        if (!/^[\w-]+$/.test(variant)) {
          return
        }

        return `[--gradient-content:var(--${variant})]`
      },
      { autocomplete: `gradient-content-(default|elevated|muted|inverted|none)` },
    ],
  ],
}
