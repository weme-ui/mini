import { createVariants } from '~/utils/styles'

export const useLinkOverlayStyle = createVariants({
  base: 'static before:(absolute block content-empty inset-0 cursor-inherit)',
})
