<template>
  <section class="base-panel" :aria-label="title">
    <!-- 窗棂四角 -->
    <span class="base-panel__corner base-panel__corner--tl"></span>
    <span class="base-panel__corner base-panel__corner--tr"></span>
    <span class="base-panel__corner base-panel__corner--bl"></span>
    <span class="base-panel__corner base-panel__corner--br"></span>

    <header class="base-panel__header">
      <span class="base-panel__mark"></span>
      <h2>{{ title }}</h2>
      <span class="base-panel__line"></span>
      <slot name="extra" />
    </header>
    <div class="base-panel__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<style scoped>
.base-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 16px 18px;
  overflow: hidden;
  background:
    linear-gradient(160deg, rgb(94 200 242 / 5%), transparent 30%),
    linear-gradient(200deg, rgb(232 184 75 / 3%), transparent 35%),
    linear-gradient(180deg, rgb(56 148 232 / 3%), transparent 50%),
    var(--panel);
  border: 1px solid var(--border);
  box-shadow:
    inset 0 0 50px rgb(56 148 232 / 5%),
    0 0 30px rgb(94 200 242 / 4%),
    0 0 60px rgb(56 148 232 / 2%);
}

/* ===== 窗棂式四角装饰 ===== */
.base-panel__corner {
  position: absolute;
  z-index: 0;
  width: 26px;
  height: 26px;
  pointer-events: none;
}

/* 左上·青蓝 */
.base-panel__corner--tl {
  top: 1px;
  left: 1px;
  border-top: 2px solid rgb(94 200 242 / 55%);
  border-left: 2px solid rgb(94 200 242 / 55%);
}

/* 右上·鎏金 */
.base-panel__corner--tr {
  top: 1px;
  right: 1px;
  border-top: 2px solid rgb(232 184 75 / 40%);
  border-right: 2px solid rgb(232 184 75 / 40%);
}

/* 左下·玉青 */
.base-panel__corner--bl {
  bottom: 1px;
  left: 1px;
  border-bottom: 2px solid rgb(94 212 180 / 40%);
  border-left: 2px solid rgb(94 212 180 / 40%);
}

/* 右下·青蓝 */
.base-panel__corner--br {
  right: 1px;
  bottom: 1px;
  border-right: 2px solid rgb(94 200 242 / 45%);
  border-bottom: 2px solid rgb(94 200 242 / 45%);
}

/* 内角小方点 */
.base-panel__corner::after {
  position: absolute;
  width: 6px;
  height: 6px;
  content: '';
  border-radius: 1px;
}

.base-panel__corner--tl::after {
  top: 0;
  left: 0;
  background: rgb(94 200 242 / 70%);
  box-shadow: 0 0 8px rgb(94 200 242 / 60%);
}

.base-panel__corner--tr::after {
  top: 0;
  right: 0;
  background: rgb(232 184 75 / 60%);
  box-shadow: 0 0 8px rgb(232 184 75 / 50%);
}

.base-panel__corner--bl::after {
  bottom: 0;
  left: 0;
  background: rgb(94 212 180 / 55%);
  box-shadow: 0 0 8px rgb(94 212 180 / 45%);
}

.base-panel__corner--br::after {
  right: 0;
  bottom: 0;
  background: rgb(94 200 242 / 60%);
  box-shadow: 0 0 8px rgb(94 200 242 / 50%);
}

/* ===== 标题栏 ===== */
.base-panel__header {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 10px;
  align-items: center;
  flex-shrink: 0;
  height: 34px;
  margin-bottom: 10px;
}

/* 标题左侧 · 鎏金竖线 */
.base-panel__mark {
  flex-shrink: 0;
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, var(--gold), var(--cyan));
  border-radius: 2px;
  box-shadow: 0 0 10px rgb(232 184 75 / 50%);
}

/* 标题右侧 · 青蓝渐隐线 */
.base-panel__line {
  flex: 1;
  height: 1px;
  min-width: 20px;
  background: linear-gradient(90deg, rgb(94 200 242 / 35%), transparent 80%);
}

.base-panel h2 {
  flex-shrink: 0;
  margin: 0;
  overflow: hidden;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--text);
  text-overflow: ellipsis;
  white-space: nowrap;
  text-shadow: 0 0 10px rgb(94 200 242 / 25%);
}

.base-panel__body {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
}
</style>
