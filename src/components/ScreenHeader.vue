<template>
  <header class="screen-header">
    <div class="screen-header__side">
      <span class="screen-header__status"></span>
      <span>教学型开源项目</span>
    </div>
    <div class="screen-header__center">
      <h1>星穹视界 · StarVault</h1>
      <p>Vue 3 + Vite + TypeScript + ECharts 数据可视化大屏实战</p>
    </div>
    <time class="screen-header__time">{{ currentTime }}</time>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

import { formatClock } from '../utils/format'

const currentTime = ref(formatClock(new Date()))
const timer = window.setInterval(() => {
  currentTime.value = formatClock(new Date())
}, 1000)

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<style scoped>
.screen-header {
  position: relative;
  display: grid;
  grid-template-columns: 220px 1fr 200px;
  align-items: center;
  height: 82px;
  padding: 0 32px;
  background:
    linear-gradient(90deg, transparent 0%, rgb(69 217 255 / 8%) 50%, transparent 100%),
    linear-gradient(180deg, rgb(13 55 91 / 80%) 0%, rgb(5 22 44 / 40%) 100%);
  border-bottom: 1px solid rgb(69 217 255 / 25%);
  box-shadow: 0 4px 30px rgb(47 117 255 / 15%);
}

/* 顶部光条 */
.screen-header::before,
.screen-header::after {
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  content: '';
  pointer-events: none;
  background: linear-gradient(90deg, transparent, rgb(69 217 255 / 50%), transparent);
}

.screen-header::before { left: 32px; }
.screen-header::after { right: 32px; }

.screen-header__center {
  text-align: center;
}

.screen-header h1 {
  margin: 0;
  font-size: clamp(32px, 3.2vw, 56px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 2px;
  color: #ffffff;
  text-shadow:
    0 0 20px rgb(69 217 255 / 45%),
    0 0 40px rgb(47 117 255 / 30%),
    0 0 80px rgb(69 217 255 / 15%);
  background: linear-gradient(180deg, #ffffff 30%, #a8e6ff 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.screen-header p {
  margin: 8px 0 0;
  font-size: 15px;
  letter-spacing: 1px;
  color: var(--muted);
}

.screen-header__side {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font-size: 15px;
  color: var(--muted);
}

.screen-header__status {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green), 0 0 20px var(--green);
  animation: pulse-glow 2s ease-in-out infinite;
}

.screen-header__time {
  justify-self: end;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--gold);
  white-space: nowrap;
  text-shadow: 0 0 10px rgb(244 201 107 / 30%);
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

@media (max-width: 900px) {
  .screen-header {
    grid-template-columns: 1fr;
    height: auto;
    gap: 8px;
    padding: 16px;
    text-align: center;
  }
  .screen-header__side,
  .screen-header__time {
    justify-self: center;
  }
}
</style>
