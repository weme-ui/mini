import type { PrimitiveProps } from 'reka-ui'
import type { RouteLocationRaw } from 'vue-router'
import type { IconName } from '../icon/icon.props'
import type { LinkProps } from '../link/link.props'
import type { BreadcrumbStyleSlots } from './breadcrumb.style'

export interface BreadcrumbItem {
  label: string
  icon?: IconName
  to?: RouteLocationRaw
}

export interface BreadcrumbProps extends PrimitiveProps {
  items: BreadcrumbItem[]
  linkProps?: Omit<LinkProps, 'label' | 'to'>
  separator?: string
  separatorIcon?: IconName
  class?: any
  ui?: Partial<BreadcrumbStyleSlots>
}
