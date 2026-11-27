import { computed, type ComputedRef, type Ref } from 'vue'
import type { Session } from '../types/Conference'
import { useLocalStorage } from './useLocalStorage'
import { useConferenceData } from './useConferenceData'

const savedIds = useLocalStorage<string[]>('myProgram', [])

export interface MyProgramApi {
  savedIds: Ref<string[]>
  savedSessions: ComputedRef<Session[]>
  add: (id: string) => void
  remove: (id: string) => void
  isSaved: (id: string) => boolean
}

export function useMyProgram(): MyProgramApi {
  const { getSession } = useConferenceData()

  function add(id: string): void {
    if (!savedIds.value.includes(id)) {
      savedIds.value = [...savedIds.value, id]
    }
  }

  function remove(id: string): void {
    savedIds.value = savedIds.value.filter((savedId) => savedId !== id)
  }

  function isSaved(id: string): boolean {
    return savedIds.value.includes(id)
  }


  const savedSessions = computed(() => {
    const result: Session[] = []
    for (const id of savedIds.value) {
      const session = getSession(id)
      if (session) {
        result.push(session)
      }
    }
    return result
  })

  return { savedIds, savedSessions, add, remove, isSaved }
}