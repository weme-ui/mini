import type { TabsContentProps as TabsContentPrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'

export interface TabsContentProps extends TabsContentPrimitiveProps {
  icon?: IconName
  label?: string
  active?: boolean
  disabled?: boolean
  class?: any
}
