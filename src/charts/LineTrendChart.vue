<template>
  <div ref="chartRef" class="echarts" data-testid="line-trend-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { TrendPoint } from '../types/dashboard'
import { observeResize } from '../utils/resize'

const props = defineProps<{
  data: TrendPoint[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

function renderChart() {
  if (!chart) return

  chart.setOption({
    color: ['#45d9ff', '#56f0c0'],
    tooltip: {
      trigger: 'axis',
      borderColor: 'rgba(69, 217, 255, 0.4)',
      backgroundColor: 'rgba(4, 17, 32, 0.94)',
      textStyle: { color: '#eaf9ff', fontSize: 13 },
      axisPointer: {
        type: 'cross',
        lineStyle: { color: 'rgba(69, 217, 255, 0.3)', type: 'dashed' },
      },
    },
    legend: {
      top: 0,
      right: 0,
      textStyle: { color: '#89a7bf', fontSize: 12 },
      itemWidth: 12,
      itemHeight: 8,
    },
    grid: { top: 40, right: 20, bottom: 20, left: 48 },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.data.map((item) => item.time),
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
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: false,
        lineStyle: {
          width: 2.5,
          shadowBlur: 12,
          shadowColor: 'rgba(69, 217, 255, 0.5)',
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(69, 217, 255, 0.28)' },
            { offset: 1, color: 'rgba(69, 217, 255, 0.02)' },
          ]),
        },
        data: props.data.map((item) => item.visits),
      },
      {
        name: '订单数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: false,
        lineStyle: {
          width: 2.5,
          shadowBlur: 12,
          shadowColor: 'rgba(86, 240, 192, 0.5)',
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(86, 240, 192, 0.22)' },
            { offset: 1, color: 'rgba(86, 240, 192, 0.02)' },
          ]),
        },
        data: props.data.map((item) => item.orders),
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
