import { createVariants } from '~/utils/styles'

export const useOverlayStyle = createVariants({
  base: 'fixed inset-0 z-overlay bg-overlay/80 backdrop-blur-sm',
})
