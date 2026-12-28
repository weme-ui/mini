/// <reference types="vitepress/client" />

declare module 'uno.css'

declare module 'virtual:docs-highlighted' {
  export function loadDocsHighlighted(name: string): Promise<{
    installationHtml: string
    usageHtml: string
    sourceHtml: Record<string, string>
  }>
}

declare module '*?shiki&lang=vue' {
  const html: string
  export default html
}

declare module '*.md?raw' {
  const content: string
  export default content
}

declare module '*.vue?raw' {
  const content: string
  export default content
}

declare module '*.svg?raw' {
  const content: string
  export default content
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<object, object, any>
  export default component
}
