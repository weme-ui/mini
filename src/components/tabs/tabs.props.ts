import type {
  TabsIndicatorProps,
  TabsListProps,
  TabsRootEmits,
  TabsRootProps,
  TabsTriggerProps,
} from 'reka-ui'
import type { TabsStyleProps, TabsStyleSlots } from './tabs.style'

export interface TabsProps extends TabsRootProps {
  variant?: TabsStyleProps['variant']
  side?: TabsStyleProps['side']
  radius?: TabsStyleProps['radius']
  size?: TabsStyleProps['size']
  list?: Omit<TabsListProps, 'asChild'>
  trigger?: Omit<TabsTriggerProps, 'asChild'>
  indicator?: Omit<TabsIndicatorProps, 'asChild'>
  animate?: boolean
  class?: any
  ui?: Partial<TabsStyleSlots>
}

export interface TabsEmits extends TabsRootEmits {}
