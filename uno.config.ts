import type { Theme } from '@weme-ui/unocss-preset'
import { presetWemeUI } from '@weme-ui/unocss-preset'
import { defineConfig } from 'unocss'

export default defineConfig<Theme>({
  safelist: [
    'rounded-sm',
    'rounded-md',
    'rounded-lg',
    'rounded-xl',
    'rounded-2xl',
    'rounded-3xl',
    'bg-accent-9',
    'bg-accent-10',
    'bg-accent-11',
    'bg-info-9',
    'bg-success-9',
    'bg-warning-9',
    'bg-error-9',
  ],
  presets: [
    presetWemeUI({
      cssVars: {
        'action-bar': {
          bg: 'neutral.2',
          offset: '1.5rem',
          border: 'neutral.4',
        },
        'alert-dialog': {
          bg: 'neutral.3',
          content: 'neutral.2',
          opacity: '40%',
          border: 'neutral.5',
        },
        card: {
          bg: 'neutral.2',
        },
        drawer: {
          bg: 'neutral.2',
          content: 'neutral.1',
          border: 'neutral.4',
        },
        'item-card': {
          bg: 'neutral.1',
          soft: 'neutral.2',
          opacity: '40%',
        },
        'item-card-group': {
          bg: 'neutral.2',
          opacity: '40%',
          border: 'neutral.4',
          'hover-color': 'neutral.4',
        },
        metrics: {
          bg: 'neutral.1',
          opacity: '40%',
        },
        modal: {
          bg: 'neutral.3',
          content: 'neutral.2',
          opacity: '40%',
          border: 'neutral.5',
        },
        overlay: {
          bg: 'neutral.6',
        },
        popover: {
          bg: 'neutral.2',
        },
        scrollbar: {
          size: '6px',
          color: 'neutral.3',
          'thumb-color': 'neutral.8',
          'thumb-hover-color': 'neutral.9',
        },
        surface: {
          bg: 'neutral.2',
          'soft-bg': 'color-mix(in oklab, var(--surface-bg) 60%, transparent)',
          opacity: '100%',
        },
        tooltip: {
          bg: 'neutral.5',
          color: 'neutral.12',
        },
      },
    }),
  ],

  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|vine.ts|style.[jt]s|mdx?|astro|elm|php|phtml|marko|html)($|\?)/,
      ],
    },
  },
})
