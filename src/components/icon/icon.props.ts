import type { IconifyIconProps } from '@iconify/vue'

export type IconName = IconifyIconProps['icon']

export type IconProps = Omit<IconifyIconProps, 'icon'> & {
  name: IconName
  icon?: IconName
  class?: any
}
