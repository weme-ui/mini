import type { Theme } from '@weme-ui/unocss-preset'
import type { UserExtendUnoConfig } from '@weme-ui/utilities'

export default <UserExtendUnoConfig<Theme>>{
  animations: {
    keyframes: {
      'progress-bar':
        '{0%,100%{width:50%}0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}',
    },

    durations: {
      'progress-bar': '2s',
    },

    timingFns: {
      'progress-bar': 'linear',
    },

    counts: {
      'progress-bar': 'infinite',
    },
  },
}
