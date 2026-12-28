import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'
import { useTabsStyle } from '../tabs/tabs.style'

export const useTabsNavStyle = createVariants({
  extend: useTabsStyle,
})

export type TabsNavStyleSlots = (typeof useTabsNavStyle)['slots']
export type TabsNavStyleProps = VariantProps<typeof useTabsNavStyle>
