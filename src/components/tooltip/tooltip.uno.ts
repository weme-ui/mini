import type { Theme } from '@weme-ui/unocss-preset'
import type { UserExtendUnoConfig } from '@weme-ui/utilities'

export default <UserExtendUnoConfig<Theme>>{
  animations: {
    keyframes: {
      'pop-in': '{0%{transform:scale(0.95);opacity:0}100%{transform:scale(1);opacity:1}}',
      'pop-out': '{0%{transform:scale(1);opacity:1}100%{transform:scale(0.95);opacity:0}}',
    },

    durations: {
      'pop-in': '0.1s',
      'pop-out': '0.1s',
    },

    timingFns: {
      'pop-in': 'ease-out',
      'pop-out': 'ease-in',
    },
  },
}
