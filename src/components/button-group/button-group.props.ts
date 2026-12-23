import type { RovingFocusGroupEmits, RovingFocusGroupProps } from 'reka-ui'
import type { ButtonStyleProps } from '../button/button.style'
import type { ButtonGroupStyleProps, ButtonGroupStyleSlots } from './button-group.style'

export interface ButtonGroupProps extends RovingFocusGroupProps {
  variant?: ButtonStyleProps['variant']
  color?: ButtonStyleProps['color']
  size?: ButtonStyleProps['size']
  orientation?: ButtonGroupStyleProps['orientation']
  gap?: ButtonGroupStyleProps['gap']
  separator?: boolean
  disabled?: boolean
  class?: any
  ui?: Partial<ButtonGroupStyleSlots>
}

export interface ButtonGroupEmits extends RovingFocusGroupEmits {}
