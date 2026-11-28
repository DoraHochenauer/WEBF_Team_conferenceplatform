<script setup lang="ts">
import type { Session } from '../../types/Conference'
import SessionCard from './SessionCard.vue'

defineProps<{
  sessions: Session[]
  // Tag auf jeder Karte anzeigen (wenn die Liste nicht nach Tag gruppiert ist)
  showDay?: boolean
}>()

function onKeydown(event: KeyboardEvent): void {
  if (!(event.currentTarget instanceof HTMLElement)) return

  const links = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-session-link]')]
  const index = links.findIndex((link) => link === document.activeElement)
  if (index === -1) return

  let target: HTMLElement | undefined
  if (event.key === 'ArrowRight') target = links[index + 1]
  else if (event.key === 'ArrowLeft') target = links[index - 1]
  else if (event.key === 'ArrowDown') target = findInNextRow(links, index, 'down')
  else if (event.key === 'ArrowUp') target = findInNextRow(links, index, 'up')
  else return

  event.preventDefault()
  target?.focus()
}

function position(link: HTMLElement): DOMRect {
  return (link.closest('article') ?? link).getBoundingClientRect()
}

function findInNextRow(
  links: HTMLElement[],
  index: number,
  direction: 'down' | 'up'
): HTMLElement | undefined {
  const current = links[index]
  if (!current) return undefined
  const { top, left } = position(current)

  const candidates = links.filter((link) =>
    direction === 'down' ? position(link).top > top : position(link).top < top
  )
  if (candidates.length === 0) return undefined

  const tops = candidates.map((link) => position(link).top)
  const rowTop = direction === 'down' ? Math.min(...tops) : Math.max(...tops)
  const row = candidates.filter((link) => position(link).top === rowTop)

  return row.reduce((best, link) =>
    Math.abs(position(link).left - left) < Math.abs(position(best).left - left) ? link : best
  )
}
</script>

<template>
  <div v-if="sessions.length > 0" class="grid" @keydown="onKeydown">
    <SessionCard
      v-for="session in sessions"
      :key="session.id"
      :session="session"
      :show-day="showDay"
    />
  </div>
  <p v-else class="empty">
    <slot name="empty">Keine Sessions gefunden.</slot>
  </p>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-medium);
  margin-top: var(--space-medium);
}

.empty {
  margin-top: var(--space-medium);
  color: var(--color-text-muted);
}
</style>
