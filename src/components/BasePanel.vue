<template>
  <section class="base-panel" :aria-label="title">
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
  padding: 14px 16px;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgb(69 217 255 / 8%), transparent 38%),
    linear-gradient(225deg, rgb(244 201 107 / 4%), transparent 36%),
    linear-gradient(180deg, rgb(47 117 255 / 4%), transparent 50%),
    var(--panel);
  border: 1px solid var(--border);
  border-radius: 6px;
  box-shadow:
    inset 0 0 40px rgb(47 117 255 / 6%),
    0 0 30px rgb(69 217 255 / 5%),
    0 0 60px rgb(47 117 255 / 3%);
}

/* 四角装饰 */
.base-panel::before,
.base-panel::after {
  position: absolute;
  z-index: 0;
  width: 20px;
  height: 20px;
  content: '';
  pointer-events: none;
  border-color: rgb(69 217 255 / 60%);
}

.base-panel::before {
  top: 0;
  left: 0;
  border-top: 2px solid;
  border-left: 2px solid;
}

.base-panel::after {
  right: 0;
  bottom: 0;
  border-right: 2px solid;
  border-bottom: 2px solid;
}

/* 右上角小标记 */
.base-panel__body::before {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  width: 12px;
  height: 12px;
  content: '';
  pointer-events: none;
  border-top: 1.5px solid rgb(69 217 255 / 35%);
  border-right: 1.5px solid rgb(69 217 255 / 35%);
}

/* 左下角小标记 */
.base-panel__body::after {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 0;
  width: 12px;
  height: 12px;
  content: '';
  pointer-events: none;
  border-bottom: 1.5px solid rgb(244 201 107 / 35%);
  border-left: 1.5px solid rgb(244 201 107 / 35%);
}

.base-panel__header {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 10px;
  align-items: center;
  flex-shrink: 0;
  height: 32px;
  margin-bottom: 10px;
}

/* 标题左侧色块 */
.base-panel__mark {
  flex-shrink: 0;
  width: 4px;
  height: 18px;
  background: linear-gradient(180deg, var(--cyan), var(--blue));
  border-radius: 2px;
  box-shadow: 0 0 10px rgb(69 217 255 / 60%);
}

/* 标题右侧装饰线 */
.base-panel__line {
  flex: 1;
  height: 1px;
  min-width: 20px;
  background: linear-gradient(90deg, rgb(69 217 255 / 40%), transparent);
}

.base-panel h2 {
  flex-shrink: 0;
  margin: 0;
  overflow: hidden;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--text);
  text-overflow: ellipsis;
  white-space: nowrap;
  text-shadow: 0 0 12px rgb(69 217 255 / 30%);
}

.base-panel__body {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
}
</style>
