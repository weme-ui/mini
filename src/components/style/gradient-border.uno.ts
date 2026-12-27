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
        const opacity = typeof variant === 'number' ? variant : Number(variant)
        const isNumericOpacity =
          (typeof variant === 'number' || (typeof variant === 'string' && variant !== '')) &&
          Number.isFinite(opacity) &&
          opacity >= 0 &&
          opacity <= 100
        const isOpacityToken = typeof variant === 'string' && variant.endsWith('opacity')
        if (isNumericOpacity) {
          return `[--gradient-content-opacity:${opacity}%]`
        }
        if (isOpacityToken) {
          if (!/^[\w-]+$/.test(variant)) {
            return
          }
          return `[--gradient-content-opacity:var(--${variant})]`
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
