import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { WaveformData, ComponentKey, ComponentConfig } from '../types'
import { useWaveformGenerator } from '../composables/useWaveformGenerator'

export const useWaveformStore = defineStore('waveform', () => {
  const { generateMockWaveform } = useWaveformGenerator()

  const waveform = ref<WaveformData | null>(null)
  const isLoading = ref(false)

  const components: ComponentConfig[] = [
    { key: 'bhz', label: 'BHZ (垂直分量)', color: '#22d3ee' },
    { key: 'bhn', label: 'BHN (南北分量)', color: '#a78bfa' },
    { key: 'bhe', label: 'BHE (东西分量)', color: '#34d399' },
  ]

  const hasData = computed(() => waveform.value !== null)

  function setWaveform(data: WaveformData) {
    waveform.value = data
  }

  function clearWaveform() {
    waveform.value = null
  }

  function loadMockData() {
    waveform.value = generateMockWaveform()
  }

  function downsampleData(key: ComponentKey, step: number = 5) {
    if (!waveform.value) return { time: [], data: [] }
    const wf = waveform.value
    const time = wf.time.filter((_, i) => i % step === 0)
    const data = wf[key].filter((_, i) => i % step === 0)
    return { time, data }
  }

  async function uploadAndAnalyze(file: File): Promise<{ waveform: WaveformData; picks: any[] } | null> {
    isLoading.value = true
    try {
      const formData = new FormData()
      formData.append('file', file)
      const resp = await fetch('/api/waveform/upload', { method: 'POST', body: formData })
      if (resp.ok) {
        const data = await resp.json()
        waveform.value = data.waveform
        return data
      }
      return null
    } catch {
      loadMockData()
      return null
    } finally {
      isLoading.value = false
    }
  }

  return {
    waveform,
    isLoading,
    components,
    hasData,
    setWaveform,
    clearWaveform,
    loadMockData,
    downsampleData,
    uploadAndAnalyze,
    generateMockWaveform
  }
})
