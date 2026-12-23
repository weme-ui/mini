import { defineTheme } from '@weme-ui/utilities'

export default defineTheme({
  name: 'mini',
  radius: 'sm',
  aliases: {
    accent: 'puerto',
  },
  tokens: {
    border: {
      base: 'neutral.3',
      elevated: 'neutral.4',
      inverted: 'neutral.10',
    },
  },
})
