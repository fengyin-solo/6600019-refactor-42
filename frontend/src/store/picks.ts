import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { PhasePick, PickMarkLine, FormattedPick } from '../types'

export const usePicksStore = defineStore('picks', () => {
  const picks = ref<PhasePick[]>([])

  const pickColors: Record<'P' | 'S', string> = {
    P: '#ef4444',
    S: '#3b82f6'
  }

  const markLines = computed<PickMarkLine[]>(() => {
    return picks.value.map(p => ({
      xAxis: p.time,
      label: {
        formatter: p.type,
        color: pickColors[p.type],
        fontSize: 14,
        fontWeight: 'bold' as const
      },
      lineStyle: {
        color: pickColors[p.type],
        width: 2,
        type: 'dashed' as const
      }
    }))
  })

  const formattedPicks = computed<FormattedPick[]>(() => {
    return picks.value.map(p => ({
      id: p.id,
      type: p.type,
      timeDisplay: `${p.time.toFixed(2)}s`,
      confidenceDisplay: `${(p.confidence * 100).toFixed(0)}%`,
      typeColor: pickColors[p.type]
    }))
  })

  const hasPicks = computed(() => picks.value.length > 0)

  const pWavePick = computed(() => picks.value.find(p => p.type === 'P'))
  const sWavePick = computed(() => picks.value.find(p => p.type === 'S'))

  function setPicks(newPicks: PhasePick[]) {
    picks.value = newPicks
  }

  function addPick(pick: PhasePick) {
    picks.value.push(pick)
  }

  function removePick(pickId: string) {
    const index = picks.value.findIndex(p => p.id === pickId)
    if (index > -1) {
      picks.value.splice(index, 1)
    }
  }

  function updatePick(pickId: string, updates: Partial<PhasePick>) {
    const pick = picks.value.find(p => p.id === pickId)
    if (pick) {
      Object.assign(pick, updates)
    }
  }

  function clearPicks() {
    picks.value = []
  }

  function loadMockPicks() {
    picks.value = [
      { id: 'p1', type: 'P', time: 10.2, confidence: 0.92, method: 'STA/LTA' },
      { id: 'p2', type: 'S', time: 22.5, confidence: 0.88, method: 'STA/LTA' },
    ]
  }

  return {
    picks,
    pickColors,
    markLines,
    formattedPicks,
    hasPicks,
    pWavePick,
    sWavePick,
    setPicks,
    addPick,
    removePick,
    updatePick,
    clearPicks,
    loadMockPicks
  }
})
