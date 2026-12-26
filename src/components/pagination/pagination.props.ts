import type { PaginationRootEmits, PaginationRootProps } from 'reka-ui'
import type { RouteLocationRaw } from 'vue-router'
import type { IconName } from '../icon/icon.props'
import type { PaginationStyleProps, PaginationStyleSlots } from './pagination.style'

export interface PaginationProps extends Omit<PaginationRootProps, 'itemsPerPage'> {
  variant?: PaginationStyleProps['variant']
  size?: PaginationStyleProps['size']
  placement?: PaginationStyleProps['placement']
  itemsPerPage?: number
  firstPageIcon?: IconName
  firstPageText?: string
  lastPageIcon?: IconName
  lastPageText?: string
  prevPageIcon?: IconName
  prevPageText?: string
  nextPageIcon?: IconName
  nextPageText?: string
  ellipsisIcon?: IconName
  showTotal?: boolean
  totalText?: string
  showMoreControls?: boolean
  simple?: boolean
  class?: any
  ui?: Partial<PaginationStyleSlots>
  navigation?: (page: number) => RouteLocationRaw
}

export interface PaginationEmits extends PaginationRootEmits {}
