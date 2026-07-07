<template>
  <div ref="chartRef" class="echarts" data-testid="radar-ability-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { RadarData } from '../types/dashboard'
import { observeResize } from '../utils/resize'

const props = defineProps<{
  data: RadarData
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

function renderChart() {
  if (!chart) return

  chart.setOption({
    color: ['#56f0c0'],
    tooltip: {
      borderColor: 'rgba(69, 217, 255, 0.4)',
      backgroundColor: 'rgba(4, 17, 32, 0.94)',
      textStyle: { color: '#eaf9ff', fontSize: 13 },
    },
    radar: {
      radius: '62%',
      center: ['50%', '54%'],
      indicator: props.data.indicators,
      axisName: { color: '#cfe9f7', fontSize: 13, borderRadius: 3, padding: [2, 4] },
      splitLine: {
        lineStyle: { color: 'rgba(137, 167, 191, 0.2)', width: 1 },
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(69, 217, 255, 0.04)', 'rgba(69, 217, 255, 0.02)'],
        },
      },
      axisLine: {
        lineStyle: { color: 'rgba(137, 167, 191, 0.22)', width: 1 },
      },
    },
    series: [
      {
        name: '星穹能力模型',
        type: 'radar',
        symbol: 'circle',
        symbolSize: 5,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
            { offset: 0, color: 'rgba(86, 240, 192, 0.4)' },
            { offset: 1, color: 'rgba(69, 217, 255, 0.15)' },
          ]),
        },
        lineStyle: {
          width: 2,
          color: '#56f0c0',
          shadowBlur: 8,
          shadowColor: 'rgba(86, 240, 192, 0.4)',
        },
        itemStyle: {
          color: '#56f0c0',
          shadowBlur: 6,
          shadowColor: 'rgba(86, 240, 192, 0.5)',
        },
        data: [{ value: props.data.values, name: '掌握度' }],
      },
    ],
  })
}

onMounted(() => {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  resizeObserver = observeResize(chartRef.value, () => chart?.resize())
  renderChart()
})

watch(() => props.data, renderChart, { deep: true })

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  chart?.dispose()
})
</script>
