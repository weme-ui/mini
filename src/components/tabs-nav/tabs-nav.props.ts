import type { TabsNavStyleProps, TabsNavStyleSlots } from './tabs-nav.style'

export interface TabsNavProps {
  variant?: TabsNavStyleProps['variant']
  orientation?: 'horizontal' | 'vertical'
  radius?: TabsNavStyleProps['radius']
  size?: TabsNavStyleProps['size']
  class?: any
  ui?: Partial<TabsNavStyleSlots>
}
