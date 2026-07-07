<template>
  <article class="metric-card" :class="`metric-card--${metric.status}`">
    <div class="metric-card__bg"></div>
    <span class="metric-card__seal"></span>
    <div class="metric-card__label">{{ metric.label }}</div>
    <div class="metric-card__value">
      <span class="metric-card__num">{{ displayValue }}</span>
      <small class="metric-card__unit">{{ metric.unit }}</small>
    </div>
    <div class="metric-card__trend">
      <span class="metric-card__arrow" :class="metric.trend >= 0 ? 'up' : 'down'"></span>
      {{ formatTrend(metric.trend) }}
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import type { SummaryMetric } from '../types/dashboard'
import { formatNumber, formatTrend } from '../utils/format'

const props = defineProps<{
  metric: SummaryMetric
}>()

const displayValue = computed(() =>
  props.metric.id === 'health'
    ? props.metric.value.toFixed(1)
    : formatNumber(props.metric.value),
)
</script>

<style scoped>
.metric-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 16px 20px;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgb(69 217 255 / 8%), transparent 45%),
    linear-gradient(225deg, rgb(244 201 107 / 3%), transparent 40%),
    rgb(6 25 48 / 85%);
  border: 1px solid rgb(102 217 255 / 22%);
  border-radius: 8px;
  box-shadow:
    inset 0 0 30px rgb(47 117 255 / 8%),
    0 0 20px rgb(69 217 255 / 4%);
  transition: border-color 0.3s, box-shadow 0.3s;
}

.metric-card:hover {
  border-color: rgb(69 217 255 / 45%);
  box-shadow:
    inset 0 0 40px rgb(47 117 255 / 14%),
    0 0 30px rgb(69 217 255 / 10%);
}

/* 背光装饰 */
.metric-card__bg {
  position: absolute;
  top: -30%;
  right: -20%;
  width: 120px;
  height: 120px;
  pointer-events: none;
  border-radius: 50%;
  opacity: 0.08;
  background: radial-gradient(circle, var(--cyan), transparent 70%);
}

/* 右上角菱形标记 */
.metric-card__seal {
  position: absolute;
  top: 14px;
  right: 16px;
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--gold);
  box-shadow: 0 0 14px rgb(244 201 107 / 55%);
  transform: rotate(45deg);
}

.metric-card__label {
  position: relative;
  z-index: 1;
  overflow: hidden;
  font-size: 14px;
  letter-spacing: 0.5px;
  color: var(--muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.metric-card__value {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 8px;
  align-items: baseline;
  margin-top: 10px;
}

.metric-card__num {
  overflow: hidden;
  font-size: clamp(28px, 2.6vw, 48px);
  font-weight: 800;
  font-family: Inter, 'DIN', 'Arial', sans-serif;
  line-height: 1;
  color: #f2fbff;
  text-overflow: ellipsis;
  text-shadow: 0 0 20px rgb(69 217 255 / 32%);
  white-space: nowrap;
}

.metric-card__unit {
  font-size: 14px;
  color: var(--muted);
}

.metric-card__trend {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 4px;
  align-items: center;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
}

.metric-card__arrow {
  display: inline-block;
  width: 0;
  height: 0;
  border-right: 5px solid transparent;
  border-left: 5px solid transparent;
}

.metric-card__arrow.up {
  border-bottom: 6px solid currentColor;
}

.metric-card__arrow.down {
  border-top: 6px solid currentColor;
}

/* ----- 状态着色 ----- */
.metric-card--good { border-color: rgb(86 240 192 / 25%); }
.metric-card--good .metric-card__trend { color: var(--green); }
.metric-card--good .metric-card__bg { background: radial-gradient(circle, var(--green), transparent 70%); }

.metric-card--warning { border-color: rgb(244 201 107 / 30%); }
.metric-card--warning .metric-card__trend { color: var(--yellow); }
.metric-card--warning .metric-card__bg { background: radial-gradient(circle, var(--yellow), transparent 70%); }

.metric-card--danger { border-color: rgb(255 107 122 / 30%); }
.metric-card--danger .metric-card__trend { color: var(--red); }
.metric-card--danger .metric-card__bg { background: radial-gradient(circle, var(--red), transparent 70%); }
</style>
