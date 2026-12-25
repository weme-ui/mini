import type { PrimitiveProps } from 'reka-ui'
import type { SurfaceStyleProps } from './surface.style'

export interface SurfaceProps extends PrimitiveProps {
  variant?: SurfaceStyleProps['variant']
  class?: any
}
