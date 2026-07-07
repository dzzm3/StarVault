<template>
  <div class="big-screen-layout">
    <div ref="canvasRef" class="big-screen-layout__canvas">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const DESIGN_W = 1920
const DESIGN_H = 1080

const canvasRef = ref<HTMLDivElement | null>(null)

function scaleCanvas() {
  const el = canvasRef.value
  if (!el) return

  const vw = window.innerWidth
  const vh = window.innerHeight
  const scale = Math.min(vw / DESIGN_W, vh / DESIGN_H)

  el.style.width = `${DESIGN_W}px`
  el.style.height = `${DESIGN_H}px`
  el.style.transform = `scale(${scale})`
}

let timer: ReturnType<typeof setTimeout> | null = null

function handleResize() {
  if (timer) clearTimeout(timer)
  timer = setTimeout(scaleCanvas, 60)
}

onMounted(() => {
  scaleCanvas()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (timer) clearTimeout(timer)
})
</script>

<style scoped>
.big-screen-layout {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--bg);
}

.big-screen-layout__canvas {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
  overflow: hidden;
}
</style>
