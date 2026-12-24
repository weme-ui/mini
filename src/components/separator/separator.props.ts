import type { SeparatorProps as SeparatorPrimitiveProps } from 'reka-ui'
import type { SeparatorStyleProps, SeparatorStyleSlots } from './separator.style'

export interface SeparatorProps extends Omit<SeparatorPrimitiveProps, 'asChild'> {
  variant?: SeparatorStyleProps['variant']
  color?: SeparatorStyleProps['color']
  orientation?: SeparatorStyleProps['orientation']
  labelPosition?: SeparatorStyleProps['labelPosition']
  label?: string
  class?: any
  ui?: Partial<SeparatorStyleSlots>
}
