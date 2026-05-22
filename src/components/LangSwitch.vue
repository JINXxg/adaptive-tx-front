<template>
  <button
    class="lang-switch"
    :class="{ 'is-animating': animating }"
    @click="handleToggle"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    :style="rootStyle"
    :aria-label="appStore.isZh ? 'Switch to English' : '切换为中文'"
  >
    <span class="lang-switch__burst"></span>

    <svg class="lang-switch__star" viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 10
           L61 36
           L89 39
           L68 58
           L74 86
           L50 72
           L26 86
           L32 58
           L11 39
           L39 36
           Z"
      />
    </svg>

    <span class="lang-switch__label">
      {{ appStore.isZh ? 'En' : '中' }}
    </span>
  </button>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const animating = ref(false)
const offsetX = ref(0)

function handleToggle() {
  animating.value = true
  appStore.toggleLanguage()

  window.setTimeout(() => {
    animating.value = false
  }, 620)
}

function handleMouseMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const deltaX = event.clientX - centerX
  const ratio = deltaX / (rect.width / 2)
  offsetX.value = Math.max(-1, Math.min(1, ratio)) * 10
}

function handleMouseLeave() {
  offsetX.value = 0
}

const rootStyle = computed(() => ({
  transform: `translateX(${offsetX.value}px)`
}))
</script>

<style scoped>
.lang-switch {
  position: relative;
  width: 86px;
  height: 56px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #20263b;
  font-weight: 900;
  overflow: visible;
  transition: transform 0.18s ease;
  will-change: transform;
}

.lang-switch__star {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  filter: drop-shadow(0 10px 18px rgba(15, 23, 42, 0.08));
}

.lang-switch__star path {
  fill: rgba(255, 255, 255, 0.86);
  stroke: #2f374b;
  stroke-width: 5;
  stroke-linejoin: round;
}

.lang-switch__label {
  position: relative;
  z-index: 3;
  font-size: 18px;
  line-height: 1;
  color: #1f2a44;
  transform: translateY(-1px);
}

.lang-switch__burst {
  position: absolute;
  inset: 50%;
  width: 18px;
  height: 18px;
  transform: translate(-50%, -50%) scale(0.2);
  border-radius: 50%;
  opacity: 0;
  background:
    conic-gradient(
      from 0deg,
      rgba(32, 38, 59, 0),
      rgba(32, 38, 59, 0.42),
      rgba(16, 163, 127, 0.22),
      rgba(32, 38, 59, 0.26),
      rgba(32, 38, 59, 0)
    );
  filter: blur(2px);
  z-index: 1;
}

.lang-switch.is-animating {
  animation: switchSpinZoom 0.62s ease;
}

.lang-switch.is-animating .lang-switch__burst {
  animation: kaleidoBurst 0.62s ease;
}

.lang-switch.is-animating .lang-switch__star {
  animation: starRotate 0.62s ease;
}

@keyframes switchSpinZoom {
  0% { transform: scale(1) rotate(0deg); }
  35% { transform: scale(1.18) rotate(18deg); }
  60% { transform: scale(0.92) rotate(-10deg); }
  100% { transform: scale(1) rotate(0deg); }
}

@keyframes starRotate {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.18); }
  100% { transform: rotate(360deg) scale(1); }
}

@keyframes kaleidoBurst {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.2) rotate(0deg);
  }
  25% {
    opacity: 0.9;
    transform: translate(-50%, -50%) scale(2.6) rotate(80deg);
  }
  60% {
    opacity: 0.45;
    transform: translate(-50%, -50%) scale(4.3) rotate(180deg);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(5.4) rotate(360deg);
  }
}
</style>


<!-- <template>
  <button
    class="lang-switch"
    :class="{ 'is-animating': animating }"
    @click="handleToggle"
    :aria-label="appStore.isZh ? 'Switch to English' : '切换为中文'"
  >
    <span class="lang-switch__burst"></span>

    <svg class="lang-switch__star" viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 10
           L61 36
           L89 39
           L68 58
           L74 86
           L50 72
           L26 86
           L32 58
           L11 39
           L39 36
           Z"
      />
    </svg>

    <span class="lang-switch__label">
      {{ appStore.isZh ? 'En' : '中' }}
    </span>
  </button>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const animating = ref(false)

function handleToggle() {
  animating.value = true
  appStore.toggleLanguage()

  window.setTimeout(() => {
    animating.value = false
  }, 620)
}
</script>

<style scoped>
.lang-switch {
  position: relative;
  width: 86px;
  height: 56px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #20263b;
  font-weight: 900;
  overflow: visible;
}

.lang-switch__star {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  filter: drop-shadow(0 10px 18px rgba(15, 23, 42, 0.08));
}

.lang-switch__star path {
  fill: rgba(255, 255, 255, 0.86);
  stroke: #2f374b;
  stroke-width: 5;
  stroke-linejoin: round;
}

.lang-switch__label {
  position: relative;
  z-index: 3;
  font-size: 18px;
  line-height: 1;
  color: #1f2a44;
  transform: translateY(-1px);
}

.lang-switch__burst {
  position: absolute;
  inset: 50%;
  width: 18px;
  height: 18px;
  transform: translate(-50%, -50%) scale(0.2);
  border-radius: 50%;
  opacity: 0;
  background:
    conic-gradient(
      from 0deg,
      rgba(32, 38, 59, 0),
      rgba(32, 38, 59, 0.42),
      rgba(16, 163, 127, 0.22),
      rgba(32, 38, 59, 0.26),
      rgba(32, 38, 59, 0)
    );
  filter: blur(2px);
  z-index: 1;
}

.lang-switch.is-animating {
  animation: switchSpinZoom 0.62s ease;
}

.lang-switch.is-animating .lang-switch__burst {
  animation: kaleidoBurst 0.62s ease;
}

.lang-switch.is-animating .lang-switch__star {
  animation: starRotate 0.62s ease;
}

@keyframes switchSpinZoom {
  0% { transform: scale(1) rotate(0deg); }
  35% { transform: scale(1.18) rotate(18deg); }
  60% { transform: scale(0.92) rotate(-10deg); }
  100% { transform: scale(1) rotate(0deg); }
}

@keyframes starRotate {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.18); }
  100% { transform: rotate(360deg) scale(1); }
}

@keyframes kaleidoBurst {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.2) rotate(0deg);
  }
  25% {
    opacity: 0.9;
    transform: translate(-50%, -50%) scale(2.6) rotate(80deg);
  }
  60% {
    opacity: 0.45;
    transform: translate(-50%, -50%) scale(4.3) rotate(180deg);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(5.4) rotate(360deg);
  }
}
</style> -->