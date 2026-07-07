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

    <!-- 国风装饰横线 -->
    <span class="screen-header__deco screen-header__deco--left"></span>
    <span class="screen-header__deco screen-header__deco--right"></span>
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
    linear-gradient(90deg, transparent 0%, rgb(94 200 242 / 5%) 50%, transparent 100%),
    linear-gradient(180deg, rgb(14 42 72 / 85%) 0%, rgb(6 22 44 / 50%) 100%);
  border-bottom: 1px solid rgb(94 200 242 / 22%);
  box-shadow: 0 4px 30px rgb(56 148 232 / 12%);
}

/* ===== 国风装饰横线 ===== */
.screen-header__deco {
  position: absolute;
  top: 50%;
  height: 1px;
  pointer-events: none;
  background: linear-gradient(90deg,
    transparent 0%,
    rgb(94 200 242 / 35%) 20%,
    rgb(232 184 75 / 30%) 60%,
    transparent 100%
  );
}

.screen-header__deco--left {
  left: 32px;
  width: 28%;
}

.screen-header__deco--right {
  right: 32px;
  width: 28%;
  background: linear-gradient(270deg,
    transparent 0%,
    rgb(94 200 242 / 35%) 20%,
    rgb(232 184 75 / 30%) 60%,
    transparent 100%
  );
}

/* ===== 装饰端点 ===== */
.screen-header__deco::before,
.screen-header__deco::after {
  position: absolute;
  top: -2px;
  width: 5px;
  height: 5px;
  content: '';
  border-radius: 1px;
  transform: rotate(45deg);
}

.screen-header__deco--left::before {
  left: -1px;
  background: rgb(94 200 242 / 55%);
  box-shadow: 0 0 6px rgb(94 200 242 / 50%);
}

.screen-header__deco--left::after {
  right: -1px;
  background: rgb(232 184 75 / 45%);
  box-shadow: 0 0 6px rgb(232 184 75 / 40%);
}

.screen-header__deco--right::before {
  left: -1px;
  background: rgb(232 184 75 / 45%);
  box-shadow: 0 0 6px rgb(232 184 75 / 40%);
}

.screen-header__deco--right::after {
  right: -1px;
  background: rgb(94 200 242 / 55%);
  box-shadow: 0 0 6px rgb(94 200 242 / 50%);
}

.screen-header__center {
  text-align: center;
}

.screen-header h1 {
  margin: 0;
  font-size: clamp(32px, 3.2vw, 56px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 3px;
  background: linear-gradient(180deg,
    #ffffff 20%,
    #d8ecff 45%,
    #e8b84b 65%,
    #f4d68c 85%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
  filter: drop-shadow(0 0 18px rgb(94 200 242 / 25%));
}

.screen-header p {
  margin: 8px 0 0;
  font-size: 14px;
  letter-spacing: 2px;
  color: var(--muted);
}

.screen-header__side {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font-size: 14px;
  color: var(--muted);
}

.screen-header__status {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--jade);
  box-shadow: 0 0 10px var(--jade), 0 0 20px var(--jade);
  animation: pulse-glow 2s ease-in-out infinite;
}

.screen-header__time {
  justify-self: end;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--gold);
  white-space: nowrap;
  text-shadow: 0 0 10px rgb(232 184 75 / 30%);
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
