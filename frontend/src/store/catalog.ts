import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Station, SeismicEvent } from '../types'

export const useCatalogStore = defineStore('catalog', () => {
  const events = ref<SeismicEvent[]>([
    { id: '1', magnitude: 4.2, depth: 12.5, originTime: '2025-01-15T08:23:41Z', location: '四川雅安' },
    { id: '2', magnitude: 3.8, depth: 8.3, originTime: '2025-01-14T14:12:05Z', location: '云南大理' },
    { id: '3', magnitude: 5.1, depth: 25.0, originTime: '2025-01-13T02:45:33Z', location: '台湾花莲' },
  ])

  const stations = ref<Station[]>([
    { id: 'STA01', name: 'BJI', latitude: 39.9, longitude: 116.4, elevation: 45 },
    { id: 'STA02', name: 'SSE', latitude: 31.2, longitude: 121.5, elevation: 10 },
    { id: 'STA03', name: 'KMI', latitude: 25.0, longitude: 102.7, elevation: 1890 },
    { id: 'STA04', name: 'HIA', latitude: 49.3, longitude: 119.7, elevation: 610 },
  ])

  const selectedStation = ref<Station | null>(null)

  const hasStations = computed(() => stations.value.length > 0)
  const hasEvents = computed(() => events.value.length > 0)

  function selectStation(station: Station | null) {
    selectedStation.value = station
  }

  function addStation(station: Station) {
    stations.value.push(station)
  }

  function removeStation(stationId: string) {
    const index = stations.value.findIndex(s => s.id === stationId)
    if (index > -1) {
      stations.value.splice(index, 1)
      if (selectedStation.value?.id === stationId) {
        selectedStation.value = null
      }
    }
  }

  function addEvent(event: SeismicEvent) {
    events.value.push(event)
  }

  function removeEvent(eventId: string) {
    const index = events.value.findIndex(e => e.id === eventId)
    if (index > -1) {
      events.value.splice(index, 1)
    }
  }

  function setStations(newStations: Station[]) {
    stations.value = newStations
  }

  function setEvents(newEvents: SeismicEvent[]) {
    events.value = newEvents
  }

  return {
    events,
    stations,
    selectedStation,
    hasStations,
    hasEvents,
    selectStation,
    addStation,
    removeStation,
    addEvent,
    removeEvent,
    setStations,
    setEvents
  }
})
