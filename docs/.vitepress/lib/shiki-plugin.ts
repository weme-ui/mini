// oxlint-disable no-await-in-loop
import type { Plugin } from 'vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { highlightCode, renderHighlightedMarkdown } from './highlight-code.ts'
import {
  buildComponentPage,
  getDocItems,
  getRegistryItem,
  itemHighlightsSource,
  itemSourceFiles,
  sourceFileLang,
} from './registry.ts'

const VIRTUAL_ID = 'virtual:docs-highlighted'
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`
const ITEM_PREFIX = 'virtual:docs-item/'
const RESOLVED_ITEM_PREFIX = `\0${ITEM_PREFIX}`
const SHIKI_PREFIX = '\0shiki:'

export interface DocsHighlightedItem {
  installationHtml: string
  usageHtml: string
  sourceHtml: Record<string, string>
}

function readRepoFile(repoRoot: string, path?: string) {
  if (!path) return ''
  try {
    return readFileSync(resolve(repoRoot, path), 'utf8')
  } catch {
    return ''
  }
}

function parseIdQuery(id: string) {
  const queryIndex = id.indexOf('?')
  if (queryIndex === -1) return { filename: id, query: '' }
  return {
    filename: id.slice(0, queryIndex),
    query: id.slice(queryIndex + 1),
  }
}

async function buildItemHtml(
  repoRoot: string,
  name: string,
  watch: (file: string) => void,
): Promise<DocsHighlightedItem> {
  const item = getRegistryItem(name)
  if (!item) return { installationHtml: '', usageHtml: '', sourceHtml: {} }

  const docFile = item.files.find((file) => file.kind === 'doc')
  if (docFile?.path) watch(resolve(repoRoot, docFile.path))
  const page = buildComponentPage(item, readRepoFile(repoRoot, docFile?.path))
  const installationHtml = await renderHighlightedMarkdown(page.installationMarkdown)
  const usageHtml = page.usageMarkdown ? await renderHighlightedMarkdown(page.usageMarkdown) : ''
  const sourceHtml: Record<string, string> = {}
  if (itemHighlightsSource(item)) {
    for (const file of itemSourceFiles(item)) {
      const abs = resolve(repoRoot, file.path)
      watch(abs)
      sourceHtml[file.path] = await highlightCode(
        readRepoFile(repoRoot, file.path),
        sourceFileLang(file.path),
      )
    }
  }
  return { installationHtml, usageHtml, sourceHtml }
}

export function docsShikiPlugin(repoRoot: string): Plugin {
  return {
    name: 'docs-shiki',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID
      if (id.startsWith(ITEM_PREFIX)) return `\0${id}`
      if (id.startsWith('\0')) return

      const { filename, query } = parseIdQuery(id)
      if (!new URLSearchParams(query).has('shiki')) return

      const resolved = await this.resolve(filename, importer, { skipSelf: true })
      const file = (resolved?.id || filename).split('?')[0]
      return `${SHIKI_PREFIX}${file}?${query}`
    },
    async load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        this.addWatchFile(resolve(repoRoot, 'registry.json'))
        const loaders = getDocItems()
          .map(
            (item) =>
              `  ${JSON.stringify(item.name)}: () => import(${JSON.stringify(`${ITEM_PREFIX}${item.name}`)})`,
          )
          .join(',\n')
        return [
          `export const docsHighlightedLoaders = {\n${loaders}\n}`,
          'export async function loadDocsHighlighted(name) {',
          '  const loader = docsHighlightedLoaders[name]',
          '  return loader ? loader() : { installationHtml: "", usageHtml: "", sourceHtml: {} }',
          '}',
        ].join('\n')
      }

      if (id.startsWith(RESOLVED_ITEM_PREFIX)) {
        const name = id.slice(RESOLVED_ITEM_PREFIX.length)
        this.addWatchFile(resolve(repoRoot, 'registry.json'))
        const html = await buildItemHtml(repoRoot, name, (file) => this.addWatchFile(file))
        return [
          `export const installationHtml = ${JSON.stringify(html.installationHtml)}`,
          `export const usageHtml = ${JSON.stringify(html.usageHtml)}`,
          `export const sourceHtml = ${JSON.stringify(html.sourceHtml)}`,
        ].join('\n')
      }

      if (!id.startsWith(SHIKI_PREFIX)) return

      const original = id.slice(SHIKI_PREFIX.length)
      const { filename, query } = parseIdQuery(original)
      const lang = new URLSearchParams(query).get('lang')
      const code = readFileSync(filename, 'utf8')
      this.addWatchFile(filename)
      const html = await highlightCode(code, lang)
      return `export default ${JSON.stringify(html)}\n`
    },
  }
}
