<template>
  <div class="big-screen-layout">
    <!-- 云纹装饰 -->
    <div class="big-screen-layout__clouds">
      <span class="cloud cloud--1"></span>
      <span class="cloud cloud--2"></span>
      <span class="cloud cloud--3"></span>
    </div>
    <div class="big-screen-layout__canvas">
      <slot />
    </div>
    <!-- 底部波纹 -->
    <div class="big-screen-layout__ripple"></div>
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
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* ===== 淡云纹 ===== */
.big-screen-layout__clouds {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.cloud {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgb(168 224 255 / 6%), transparent 70%);
}

.cloud--1 {
  top: 6%;
  left: 8%;
  width: 380px;
  height: 120px;
  animation: float-cloud 18s ease-in-out infinite alternate;
}

.cloud--2 {
  top: 4%;
  right: 12%;
  width: 260px;
  height: 90px;
  animation: float-cloud 22s ease-in-out infinite alternate-reverse;
  background: radial-gradient(ellipse, rgb(232 184 75 / 5%), transparent 70%);
}

.cloud--3 {
  top: 10%;
  left: 45%;
  width: 300px;
  height: 80px;
  animation: float-cloud 20s ease-in-out infinite alternate;
}

@keyframes float-cloud {
  0% { transform: translateX(0); }
  100% { transform: translateX(40px); }
}

/* ===== 底部水纹 ===== */
.big-screen-layout__ripple {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 0;
  height: 50px;
  pointer-events: none;
  background:
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 80px,
      rgb(94 200 242 / 4%) 80px,
      rgb(94 200 242 / 3%) 82px
    );
  mask-image: linear-gradient(to top, rgb(0 0 0 / 30%), transparent);
}
</style>
