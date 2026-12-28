import type { PrimitiveProps } from 'reka-ui'
import type { ChipStyleProps, ChipStyleSlots } from './chip.style'

export interface ChipProps extends PrimitiveProps {
  color?: ChipStyleProps['color']
  size?: ChipStyleProps['size']
  label?: string
  animate?: boolean
  class?: any
  ui?: Partial<ChipStyleSlots>
}
