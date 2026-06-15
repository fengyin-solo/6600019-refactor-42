import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { StaLtaParams, PhasePick } from '../types'
import { useStaLta } from '../composables/useStaLta'
import { useWaveformStore } from './waveform'
import { usePicksStore } from './picks'

export const useAnalysisStore = defineStore('analysis', () => {
  const { staLtaPicking } = useStaLta()
  const waveformStore = useWaveformStore()
  const picksStore = usePicksStore()

  const staWindow = ref(1.0)
  const ltaWindow = ref(10.0)
  const threshold = ref(3.5)

  const params = computed<StaLtaParams>(() => ({
    staWindow: staWindow.value,
    ltaWindow: ltaWindow.value,
    threshold: threshold.value
  }))

  function setParams(newParams: Partial<StaLtaParams>) {
    if (newParams.staWindow !== undefined) staWindow.value = newParams.staWindow
    if (newParams.ltaWindow !== undefined) ltaWindow.value = newParams.ltaWindow
    if (newParams.threshold !== undefined) threshold.value = newParams.threshold
  }

  function resetParams() {
    staWindow.value = 1.0
    ltaWindow.value = 10.0
    threshold.value = 3.5
  }

  function runStaLtaPicking(): PhasePick[] {
    if (!waveformStore.waveform) return []
    const picks = staLtaPicking(waveformStore.waveform, params.value)
    picksStore.setPicks(picks)
    return picks
  }

  function loadMockData() {
    waveformStore.loadMockData()
    picksStore.loadMockPicks()
  }

  async function uploadAndAnalyze(file: File) {
    const result = await waveformStore.uploadAndAnalyze(file)
    if (result?.picks) {
      picksStore.setPicks(result.picks)
    } else if (!result) {
      picksStore.loadMockPicks()
    }
  }

  return {
    staWindow,
    ltaWindow,
    threshold,
    params,
    setParams,
    resetParams,
    runStaLtaPicking,
    loadMockData,
    uploadAndAnalyze
  }
})
