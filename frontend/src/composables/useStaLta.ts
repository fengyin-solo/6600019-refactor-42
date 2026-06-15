import type { WaveformData, PhasePick, StaLtaParams } from '../types'

export function useStaLta() {
  function staLtaPicking(
    waveform: WaveformData,
    params: StaLtaParams
  ): PhasePick[] {
    const { staWindow, ltaWindow, threshold } = params
    const data = waveform.bhz
    const sr = waveform.samplingRate
    const staLen = Math.floor(staWindow * sr)
    const ltaLen = Math.floor(ltaWindow * sr)
    const newPicks: PhasePick[] = []

    let lta = 0
    for (let i = ltaLen; i < data.length - staLen; i++) {
      let sta = 0
      for (let j = 0; j < staLen; j++) sta += data[i + j] * data[i + j]
      sta /= staLen

      lta = 0
      for (let j = 0; j < ltaLen; j++) lta += data[i - j] * data[i - j]
      lta /= ltaLen

      const ratio = lta > 0 ? sta / lta : 0
      if (ratio > threshold) {
        const t = waveform.time[i]
        const existsNear = newPicks.some(p => Math.abs(p.time - t) < 2)
        if (!existsNear) {
          newPicks.push({
            id: `pick_${Date.now()}_${i}`,
            type: newPicks.length === 0 ? 'P' : 'S',
            time: t,
            confidence: Math.min(1, ratio / 10),
            method: 'STA/LTA'
          })
        }
      }
    }
    return newPicks
  }

  return {
    staLtaPicking
  }
}
