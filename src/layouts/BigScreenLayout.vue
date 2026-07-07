<template>
  <div class="big-screen-layout">
    <div class="big-screen-layout__canvas">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.big-screen-layout {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.big-screen-layout__canvas {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
