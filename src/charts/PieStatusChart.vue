<template>
  <div ref="chartRef" class="echarts" data-testid="pie-status-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { CategoryItem } from '../types/dashboard'
import { observeResize } from '../utils/resize'

const props = defineProps<{
  data: CategoryItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const pieColors = ['#45d9ff', '#56f0c0', '#f4c96b', '#ff8e72', '#8a7dff']

function renderChart() {
  if (!chart) return

  chart.setOption({
    color: pieColors,
    tooltip: {
      trigger: 'item',
      borderColor: 'rgba(69, 217, 255, 0.4)',
      backgroundColor: 'rgba(4, 17, 32, 0.94)',
      textStyle: { color: '#eaf9ff', fontSize: 13 },
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 0,
      top: 'middle',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 14,
      textStyle: { color: '#89a7bf', fontSize: 12 },
    },
    series: [
      {
        name: '分类占比',
        type: 'pie',
        radius: ['45%', '72%'],
        center: ['36%', '50%'],
        avoidLabelOverlap: true,
        emphasis: {
          scaleSize: 10,
          label: { fontSize: 16, fontWeight: 'bold' },
        },
        itemStyle: {
          borderColor: 'rgba(3, 11, 24, 0.8)',
          borderWidth: 3,
          shadowBlur: 16,
          shadowColor: 'rgba(69, 217, 255, 0.3)',
        },
        label: {
          color: '#cfe9f7',
          fontSize: 11,
          formatter: '{b}\n{d}%',
        },
        labelLine: {
          lineStyle: { color: '#5e7f99' },
        },
        data: props.data,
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
