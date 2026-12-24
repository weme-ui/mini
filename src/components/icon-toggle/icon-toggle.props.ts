import type { IconName } from '../icon/icon.props'
import type { IconToggleMotion } from './icon-toggle.style'

export interface IconToggleProps {
  motion?: IconToggleMotion
  defaultIcon: IconName
  activeIcon?: IconName
  active?: boolean
  class?: any
}
