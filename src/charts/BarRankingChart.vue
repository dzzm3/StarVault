<template>
  <div ref="chartRef" class="echarts" data-testid="bar-ranking-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { RankingItem } from '../types/dashboard'
import { observeResize } from '../utils/resize'

const props = defineProps<{
  data: RankingItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

/* 多段渐变色 */
const barColors = [
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#56f0c0' },
    { offset: 1, color: '#2f75ff' },
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#45d9ff' },
    { offset: 1, color: '#1a5cc8' },
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#78ead6' },
    { offset: 1, color: '#2058c0' },
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#45d9ff' },
    { offset: 1, color: '#2d5bcf' },
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#56f0c0' },
    { offset: 1, color: '#2f75ff' },
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#78ead6' },
    { offset: 1, color: '#1a5cc8' },
  ]),
]

function renderChart() {
  if (!chart) return

  chart.setOption({
    tooltip: {
      trigger: 'axis',
      borderColor: 'rgba(69, 217, 255, 0.4)',
      backgroundColor: 'rgba(4, 17, 32, 0.94)',
      textStyle: { color: '#eaf9ff', fontSize: 13 },
      axisPointer: {
        type: 'shadow',
        shadowStyle: { color: 'rgba(69, 217, 255, 0.06)' },
      },
    },
    grid: { top: 10, right: 24, bottom: 20, left: 50 },
    xAxis: {
      type: 'category',
      data: props.data.map((item) => item.city),
      axisLine: { lineStyle: { color: '#31506a' } },
      axisTick: { show: false },
      axisLabel: { color: '#89a7bf', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(137, 167, 191, 0.12)', type: 'dashed' } },
      axisLabel: { color: '#89a7bf', fontSize: 11 },
    },
    series: [
      {
        name: '访问量',
        type: 'bar',
        barWidth: 20,
        emphasis: {
          itemStyle: {
            shadowBlur: 16,
            shadowColor: 'rgba(69, 217, 255, 0.5)',
          },
        },
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: (params: { dataIndex: number }) =>
            barColors[params.dataIndex % barColors.length],
        },
        data: props.data.map((item) => item.value),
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
