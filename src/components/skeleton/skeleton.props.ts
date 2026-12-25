import type { PrimitiveProps } from 'reka-ui'
import type { SkeletonStyleProps } from './skeleton.style'

export interface SkeletonProps extends Omit<PrimitiveProps, 'asChild'> {
  variant?: SkeletonStyleProps['variant']
  class?: any
}
