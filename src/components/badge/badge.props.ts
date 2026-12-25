import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { LinkProps } from '../link/link.props'
import type { BadgeStyleProps, BadgeStyleSlots } from './badge.style'

export interface BadgeProps extends PrimitiveProps {
  variant?: BadgeStyleProps['variant']
  color?: BadgeStyleProps['color']
  size?: BadgeStyleProps['size']
  icon?: IconName
  label?: string
  to?: LinkProps['to']
  target?: string
  rel?: string
  tabIndex?: number
  clickable?: boolean
  class?: any
  ui?: Partial<BadgeStyleSlots>
}
