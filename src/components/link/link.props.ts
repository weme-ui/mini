import type { RouterLinkProps } from 'vue-router'
import type { LinkStyleProps, LinkStyleSlots } from './link.style'

export interface LinkProps extends Omit<RouterLinkProps, 'custom'> {
  variant?: LinkStyleProps['variant']
  color?: LinkStyleProps['color']
  label?: string
  unstyled?: boolean
  class?: any
  ui?: Partial<LinkStyleSlots>
}
