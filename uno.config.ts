import type { Theme } from '@weme-ui/unocss-preset'
import { presetWemeUI } from '@weme-ui/unocss-preset'
import { defineConfig } from 'unocss'

export default defineConfig<Theme>({
  safelist: ['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl'],
  presets: [
    presetWemeUI({
      cssVars: {
        'action-bar': {
          bg: 'neutral.3',
          offset: '1.5rem',
          border: 'neutral.5',
        },
        'alert-dialog': {
          bg: 'neutral.3',
          content: 'neutral.2',
          opacity: '40%',
          border: 'neutral.5',
        },
        card: {
          bg: 'neutral.3',
        },
        drawer: {
          bg: 'neutral.3',
          content: 'neutral.2',
          border: 'neutral.5',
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
          'elevated-bg': 'neutral.4',
          'muted-bg': 'neutral.6',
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
