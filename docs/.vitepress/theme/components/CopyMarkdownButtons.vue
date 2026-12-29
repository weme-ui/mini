<template>
  <div class="markdown-copy-buttons">
    <div class="markdown-copy-buttons-inner">
      <div class="dropdown-container" ref="dropdownContainer">
        <div class="dropdown-trigger">
          <button class="copy-page" type="button" @click="handleCopyAsMarkdown">
            <span v-html="copied ? iconCheck : iconCopy" class="icon"></span>
            <span class="label">
              {{
                copied ? theme.llms?.copiedText || 'Copied' : theme.llms?.copyText || 'Copy page'
              }}
            </span>
          </button>

          <span class="divider"></span>

          <button class="chevron-wrapper" type="button" @click.stop="toggleDropdown">
            <span v-html="iconChevron" class="icon chevron" :class="{ open: isOpen }"></span>
          </button>
        </div>

        <div v-if="isRendered" ref="dropdownMenu" class="dropdown-menu" :class="{ open: isOpen }">
          <button class="dropdown-item" type="button" @click="handleViewAsMarkdown">
            <span v-html="iconMarkdown" class="icon"></span>
            <span class="item-label">{{ theme.llms?.viewMarkdownText || 'View as Markdown' }}</span>
            <span v-html="iconExternal" class="icon external"></span>
          </button>

          <button
            v-for="provider in aiProviders"
            :key="provider.name"
            class="dropdown-item"
            type="button"
            @click="handleOpenInAI(provider)"
          >
            <span v-html="resolveProviderIcon(provider)" class="icon"></span>
            <span class="item-label">
              {{
                (theme.llms?.openInAIText || 'Open in {provider}').replace(
                  '{provider}',
                  provider.name,
                )
              }}
            </span>
            <span v-html="iconExternal" class="icon external"></span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useData } from 'vitepress'
import {
  defaultAiProviders,
  type MarkdownAiProvider,
  useCopyOrDownloadAsMarkdownButtons,
} from 'vitepress-plugin-llms/vitepress-components'
import { onMounted, onUnmounted, ref } from 'vue'

const iconChatGPT =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><path fill="currentColor" d="M101.228 164.247q-7.425 0-14.108-2.821a38.3 38.3 0 0 1-11.88-7.871q-5.643 1.93-11.731 1.931-9.95 0-18.414-4.901T31.433 137.22q-5.05-8.464-5.05-18.859 0-4.307 1.189-9.356-5.94-5.494-9.207-12.622-3.267-7.276-3.267-15.147 0-8.019 3.415-15.444t9.504-12.771q6.237-5.495 14.405-7.574 1.634-8.465 6.83-15.147 5.348-6.83 13.07-10.692t16.483-3.86q7.425 0 14.108 2.82a38.3 38.3 0 0 1 11.88 7.871q5.643-1.93 11.731-1.93 9.95 0 18.414 4.9t13.514 13.365q5.197 8.465 5.197 18.86 0 4.306-1.188 9.355 5.94 5.495 9.207 12.771a35.6 35.6 0 0 1 3.267 14.999q0 8.019-3.415 15.444t-9.653 12.919q-6.088 5.346-14.256 7.425-1.633 8.465-6.979 15.147-5.198 6.831-12.92 10.692t-16.483 3.861m-36.68-18.562q7.425 0 12.92-3.119l27.918-16.038q1.485-1.04 1.485-2.821v-12.771l-35.937 20.641q-3.267 1.93-6.534 0l-28.067-16.186q0 .445-.148 1.039v1.782q0 7.574 3.564 13.959 3.712 6.237 10.246 9.801 6.534 3.713 14.553 3.713m1.485-24.206q.891.446 1.634.446t1.485-.446l11.137-6.385-35.788-20.79q-3.267-1.93-3.267-5.792V56.288q-7.425 3.267-11.88 10.098-4.455 6.683-4.455 14.85 0 7.276 3.712 13.959t9.653 10.098zm35.195 32.967q7.87 0 14.256-3.564t10.098-9.801 3.712-13.959V95.046q0-1.782-1.485-2.673l-11.286-6.534v41.432q0 3.86-3.267 5.791L85.19 149.249q7.276 5.197 16.038 5.197m5.643-54.351V79.899L90.09 70.395 73.161 79.9v20.196L90.09 109.6zM63.509 52.724q0-3.861 3.267-5.792l28.066-16.186q-7.276-5.198-16.038-5.198-7.87 0-14.256 3.564-6.385 3.564-10.098 9.801-3.564 6.237-3.564 13.96V84.8q0 1.782 1.485 2.821l11.138 6.534zm75.438 70.983q7.425-3.267 11.731-10.098 4.455-6.831 4.455-14.85 0-7.276-3.712-13.96-3.713-6.681-9.653-10.097l-27.769-16.038q-.891-.594-1.634-.446-.743 0-1.485.446L99.743 64.9l35.937 20.938q1.633.891 2.376 2.376.891 1.337.891 3.267zm-29.849-75.438q3.267-2.079 6.534 0l28.215 16.483V62.08q0-7.128-3.564-13.513-3.415-6.534-9.949-10.395-6.386-3.861-14.85-3.861-7.425 0-12.92 3.118L74.646 53.466q-1.485 1.04-1.485 2.822v12.77z"/></svg>'
const iconCheck =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'
const iconChevron =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
const iconClaude =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" overflow="visible" viewBox="0 0 100 101"><path fill="currentColor" d="m96.138 40.515 3.5 2v1.5l-1 3.5-42.5 10-3.996-9.93zm0 0"/><path fill="currentColor" d="m80.626 11.495 4.894 1.027 1.299 1.6 1.239 3.837-.514 2.447-28.521 39-9.5-9.5 26.3-34.514zm0 0"/><path fill="currentColor" d="m56.537 5.537 3-2 2.5 1 2.5 3.5-6.849 41.162-4.65-3.162-2-5.5 3.5-31zm0 0"/><path fill="currentColor" d="m25.058 6.102 3.082-3.937 2.01-.46 3.99.584 1.968 1.54 14.345 31.804 5.19 15.11-6.071 3.376-23.139-41.987zm0 0"/><path fill="currentColor" d="m10.766 27.61-1-4.003 3-3.5 3.5.5h1l21 15.5 6.5 5 9 7-5 8.5-4.5-3.5-3-3-29-20.5zm0 0"/><path fill="currentColor" d="m4.856 53-2.263-2.5v-2.224l2.263-.776 25.5 1.5 25 2-.812 4.978L6.856 53.5zm0 0"/><path fill="currentColor" d="M19.428 78.51h-5l-1.988-2.29v-2.737l8.488-6 34.508-21.966 3.492 5.966zm0 0"/><path fill="currentColor" d="m28.59 92.082-2 .5-3-1.5.5-2.5 29.5-39 4 5.5-22 29zm0 0"/><path fill="currentColor" d="m53.09 96.91-1.5 2-3 1-2.5-2-1.5-3 7.5-40.5 4.5.5zm0 0"/><path fill="currentColor" d="M77.985 86.16v4l-.5 1.5-2 1-3.5-.466-24.033-35.77 9.533-7.264 8 14.5.75 5.25zm0 0"/><path fill="currentColor" d="m89.132 80.508.5 2.5-1.5 2-1.5-.5-8.5-6-13-11.5-10-7 3-9.5 5 3 3 5.5zm0 0"/><path fill="currentColor" d="m82.5 55.5 12.5 1 3 2 2 3v2.159L94.5 66l-28-7-11.5-.5L58 48l8 6zm0 0"/></svg>'
const iconCopy =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'
const iconDeepSeek =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 0 1-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 0 0-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 0 1-.465.137 9.597 9.597 0 0 0-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 0 0 1.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 0 1 1.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 0 1 .415-.287.302.302 0 0 1 .2.288.306.306 0 0 1-.31.307.303.303 0 0 1-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 0 1-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 0 1 .016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 0 1-.254-.078.253.253 0 0 1-.114-.358c.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"/></svg>'
const iconExternal =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M7 7h10v10M7 17 17 7"/></svg>'
const iconMarkdown =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M0 8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4zm4-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm1.684 2.051A1 1 0 0 1 6.8 8.4L9 11.333 11.2 8.4A1 1 0 0 1 13 9v6a1 1 0 1 1-2 0v-3l-1.2 1.6a1 1 0 0 1-1.6 0L7 12v3a1 1 0 1 1-2 0V9a1 1 0 0 1 .684-.949M18 9a1 1 0 1 0-2 0v3.586l-.293-.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l2-2a1 1 0 0 0-1.414-1.414l-.293.293z" clip-rule="evenodd"/></svg>'

const isOpen = ref(false)
const dropdownContainer = ref<HTMLElement>()
const isRendered = ref(false)
const dropdownMenu = ref<HTMLElement>()

const { theme } = useData()
const { aiProviders, copied, copyAsMarkdown, openInAI, viewAsMarkdown } =
  useCopyOrDownloadAsMarkdownButtons({
    aiProviders: [
      ...defaultAiProviders,
      { name: 'DeepSeek', url: 'https://chat.deepseek.com/?q=' },
    ],
  })

const aiProviderIcons: Record<string, string> = {
  ChatGPT: iconChatGPT,
  Claude: iconClaude,
  DeepSeek: iconDeepSeek,
}

function closeDropdown(): void {
  if (!isOpen.value) {
    isRendered.value = false
    return
  }

  isOpen.value = false

  const el = dropdownMenu.value
  if (!el) {
    isRendered.value = false
    return
  }

  const onEnd = (): void => {
    isRendered.value = false
    el.removeEventListener('transitionend', onEnd)
  }

  el.addEventListener('transitionend', onEnd)
}

function toggleDropdown(): void {
  if (isOpen.value) {
    closeDropdown()
  } else {
    isRendered.value = true
    requestAnimationFrame(() => {
      isOpen.value = true
    })
  }
}

function resolveProviderIcon(provider: MarkdownAiProvider): string {
  return aiProviderIcons[provider.name] ?? iconExternal
}

async function handleCopyAsMarkdown(): Promise<void> {
  await copyAsMarkdown()
  closeDropdown()
}

function handleViewAsMarkdown(): void {
  viewAsMarkdown()
  closeDropdown()
}

function handleOpenInAI(provider: MarkdownAiProvider): void {
  openInAI(provider)
  closeDropdown()
}

function handleClickOutside(event: MouseEvent): void {
  if (dropdownContainer.value && !dropdownContainer.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
.markdown-copy-buttons {
  display: flex;
  width: auto;
}

.markdown-copy-buttons-inner {
  position: relative;
  display: flex;
  margin: 0;
}

.dropdown-container {
  position: relative;
}

.dropdown-trigger {
  display: flex;
  align-items: stretch;
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-highlighted);
  font-size: 0.75rem;
  line-height: 1;
}

.copy-page {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.3125rem 0.625rem;
  border: none;
  background: transparent;
  color: inherit;
  white-space: nowrap;
  cursor: pointer;
}

.label {
  white-space: nowrap;
}

.divider {
  align-self: center;
  width: 1px;
  height: 0.875rem;
  background: var(--border);
  opacity: 0.6;
}

.chevron-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.4375rem;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.375rem);
  right: 0;
  left: auto;
  z-index: 100;
  min-width: 13.75rem;
  padding: 0.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  box-shadow: 0 8px 16px rgb(0 0 0 / 0.15);
  opacity: 0;
  transform: translateY(-6px) scale(0.96);
  pointer-events: none;
}

.dropdown-menu.open {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.dropdown-item {
  display: grid;
  grid-template-columns: 0.875rem minmax(0, 1fr) 0.875rem;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.5rem 0.625rem;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-highlighted);
  font-size: 0.8125rem;
  line-height: 1.25;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}

.item-label {
  min-width: 0;
}

.dropdown-item .icon.external {
  opacity: 0.6;
}

.icon {
  display: block;
  width: 0.875rem;
  height: 0.875rem;
}

.icon :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.chevron.open {
  transform: rotate(180deg);
}

.dropdown-item:hover {
  background: var(--bg-elevated);
}

.dropdown-item:hover .icon.external {
  opacity: 1;
}

.copy-page:hover,
.chevron-wrapper:hover {
  background: var(--bg-elevated);
}

@media (prefers-reduced-motion: no-preference) {
  .dropdown-menu {
    transition:
      opacity 0.18s cubic-bezier(0.4, 0, 0.2, 1),
      transform 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: top right;
  }

  .dropdown-trigger,
  .copy-page,
  .chevron-wrapper,
  .dropdown-item,
  .dropdown-item .icon.external {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .chevron {
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
}
</style>
