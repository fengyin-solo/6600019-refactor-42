export interface WaveformData {
  time: number[]
  bhz: number[]
  bhn: number[]
  bhe: number[]
  samplingRate: number
}

export interface PhasePick {
  id: string
  type: 'P' | 'S'
  time: number
  confidence: number
  method: string
}

export interface Station {
  id: string
  name: string
  latitude: number
  longitude: number
  elevation: number
}

export interface SeismicEvent {
  id: string
  magnitude: number
  depth: number
  originTime: string
  location: string
}

export type ComponentKey = 'bhz' | 'bhn' | 'bhe'

export interface ComponentConfig {
  key: ComponentKey
  label: string
  color: string
}

export interface PickMarkLine {
  xAxis: number
  label: {
    formatter: string
    color: string
    fontSize: number
    fontWeight: 'bold' | 'normal'
  }
  lineStyle: {
    color: string
    width: number
    type: 'dashed' | 'solid'
  }
}

export interface FormattedPick {
  id: string
  type: 'P' | 'S'
  timeDisplay: string
  confidenceDisplay: string
  typeColor: string
}

export interface StaLtaParams {
  staWindow: number
  ltaWindow: number
  threshold: number
}
