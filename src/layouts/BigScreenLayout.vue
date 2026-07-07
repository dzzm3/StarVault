<template>
  <div class="big-screen-layout">
    <div class="big-screen-layout__canvas">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.big-screen-layout {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.big-screen-layout__canvas {
  position: relative;
  z-index: 1;
  width: min(100vw, calc(100vh * 16 / 9));
  min-width: 1180px;
  height: min(100vh, calc(100vw * 9 / 16));
  min-height: 664px;
  margin: 0 auto;
  overflow: hidden;
}

@media (max-width: 1180px) {
  .big-screen-layout__canvas {
    width: 1180px;
    height: 664px;
  }
}
</style>
