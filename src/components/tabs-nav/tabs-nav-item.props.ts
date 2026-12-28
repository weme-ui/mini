import type { RouteLocationRaw } from 'vue-router'
import type { IconName } from '../icon/icon.props'

export interface TabsNavItemProps {
  to: RouteLocationRaw
  icon?: IconName
  label?: string
  active?: boolean
  disabled?: boolean
  class?: any
}
