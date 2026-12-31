import type { VNode } from 'vue'
import { Comment, Fragment, isVNode } from 'vue'

export type EmitsToProps<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]: T[K] extends [...args: infer Args]
    ? (...args: Args) => void
    : never
}

/**
 * 转换为布尔值
 *
 * @category Utils
 *
 * @param value - 值
 * @returns 布尔值
 */
export function toBoolValue(value: any) {
  return value === '' || value === true
}

/**
 * 转换为布尔数据属性值
 *
 * @category Utils
 *
 * @param value - 值
 * @returns 布尔数据属性值
 */
export function toBoolDataAttrValue(value: any) {
  return toBoolValue(value) ? '' : undefined
}

/**
 * 是否为布尔数据属性值
 *
 * @category Utils
 *
 * @param value - 值
 * @returns 是否为布尔数据属性值
 */
export function isBoolDataAttrValue(value: unknown) {
  return value !== undefined && value !== false && value !== 'false'
}

/**
 * 转换为布尔 aria 值
 *
 * @category Utils
 *
 * @param value - 值
 * @returns 布尔 aria 值
 */
export function toBoolAriaValue(value: any) {
  return toBoolValue(value) ? true : undefined
}

/**
 * 获取子节点插槽
 *
 * @category Utils
 *
 * @param children - 子节点
 * @returns 子节点插槽
 */
export function getChildrenSlots(children?: VNode[]) {
  if (children?.length) {
    children = children
      .flatMap((child: any) => {
        if (isVNode(child) && child.type === Comment) {
          // eslint-disable-next-line array-callback-return
          return
        }
        if (isVNode(child) && child.type === Fragment) {
          return child.children
        }
        if (isVNode(child) && child.type === 'template') {
          return child.children
        }
        return child
      })
      .filter(Boolean)
  }

  return children || []
}
