<template>
  <div class="flex flex-col gap-2">
    <div v-for="comp in waveformStore.components" :key="comp.key" class="bg-gray-900 rounded-xl p-3">
      <h3 class="text-xs text-gray-400 mb-1">{{ comp.label }}</h3>
      <v-chart :option="getChartOption(comp)" class="h-40" autoresize />
    </div>
  </div>
</template>

<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, MarkLineComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { useWaveformStore, usePicksStore } from '../store'
import type { EChartsOption } from 'echarts'
import type { ComponentConfig } from '../types'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, MarkLineComponent])

const waveformStore = useWaveformStore()
const picksStore = usePicksStore()

function getChartOption(comp: ComponentConfig): EChartsOption {
  const { time, data } = waveformStore.downsampleData(comp.key, 5)

  return {
    tooltip: { trigger: 'axis', formatter: (params: any) => `t=${params[0].value[0].toFixed(2)}s\namp=${params[0].value[1].toFixed(4)}` },
    grid: { left: 50, right: 20, top: 10, bottom: 25 },
    xAxis: { type: 'value', min: 0, max: time[time.length - 1], axisLabel: { color: '#666', formatter: '{value}s' } },
    yAxis: { type: 'value', axisLabel: { color: '#666' }, splitLine: { lineStyle: { color: '#1f2937' } } },
    series: [{
      type: 'line',
      showSymbol: false,
      lineStyle: { color: comp.color, width: 1 },
      areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: comp.color + '33' }, { offset: 1, color: 'transparent' }] } },
      data: time.map((t, i) => [t, data[i]]),
      markLine: { symbol: 'none', data: picksStore.markLines }
    }]
  }
}
</script>
