import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { ButtonStyleProps, ButtonStyleSlots } from './button.style'

export interface ButtonProps extends PrimitiveProps {
  variant?: ButtonStyleProps['variant']
  color?: ButtonStyleProps['color']
  size?: ButtonStyleProps['size']
  type?: 'button' | 'submit' | 'reset'
  icon?: IconName
  label?: string
  loadingIcon?: IconName
  loadingLabel?: string
  tabIndex?: number
  scalable?: boolean
  loading?: boolean
  disabled?: boolean
  square?: boolean
  class?: any
  ui?: Partial<ButtonStyleSlots>
}
