<template>
  <div
    :class="['brand-logo', `brand-logo--${mode}`, { 'brand-logo--interactive': interactive }]"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    :style="rootStyle"
  >
    <div class="brand-logo__icon">
      <svg viewBox="0 0 100 100" class="brand-logo__svg" aria-hidden="true">
        <rect x="8" y="8" width="84" height="84" rx="24" class="brand-logo__outline" />
        <path d="M28 66 L42 30 L57 30 L71 66" class="brand-logo__stroke" />
        <path d="M35 51 H64" class="brand-logo__stroke" />
        <path d="M50 30 V66" class="brand-logo__stroke brand-logo__stroke--thin" />
      </svg>
    </div>

    <div class="brand-logo__wordmark">
      <div class="brand-logo__text">adaptive-tx</div>
      <div v-if="mode === 'hero'" class="brand-logo__subtext">
        ADAPTIVE TRANSACTION SYSTEM
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  mode: {
    type: String,
    default: 'compact'
  },
  interactive: {
    type: Boolean,
    default: true
  }
})

const offsetX = ref(0)

function handleMouseMove(event) {
  if (!props.interactive) return

  const rect = event.currentTarget.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const deltaX = event.clientX - centerX
  const ratio = deltaX / (rect.width / 2)

  offsetX.value = Math.max(-1, Math.min(1, ratio)) * 14
}

function handleMouseLeave() {
  offsetX.value = 0
}

const rootStyle = computed(() => ({
  transform: `translateX(${offsetX.value}px)`
}))
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  color: #0f766e;
  transition: transform 0.22s ease;
  will-change: transform;
}

.brand-logo--interactive:hover {
  transition: transform 0.12s ease;
}

.brand-logo__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-logo__svg {
  display: block;
}

.brand-logo__outline {
  fill: rgba(255, 255, 255, 0.72);
  stroke: #0f766e;
  stroke-width: 3;
}

.brand-logo__stroke {
  fill: none;
  stroke: #0f766e;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.brand-logo__stroke--thin {
  stroke-width: 4;
  opacity: 0.9;
}

.brand-logo__wordmark {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-logo__text {
  font-weight: 900;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.01em;
  color: #0b7a74;
  white-space: nowrap;
}

.brand-logo__subtext {
  margin-top: 10px;
  font-size: 12px;
  color: #6b7a90;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brand-logo--compact {
  gap: 12px;
}

.brand-logo--compact .brand-logo__svg {
  width: 44px;
  height: 44px;
}

.brand-logo--compact .brand-logo__text {
  font-size: 28px;
}

.brand-logo--hero {
  gap: 22px;
  align-items: center;
}

.brand-logo--hero .brand-logo__svg {
  width: 150px;
  height: 150px;
}

.brand-logo--hero .brand-logo__text {
  font-size: 72px;
}

@media (max-width: 768px) {
  .brand-logo--hero {
    gap: 18px;
  }

  .brand-logo--hero .brand-logo__svg {
    width: 112px;
    height: 112px;
  }

  .brand-logo--hero .brand-logo__text {
    font-size: 44px;
  }
}
</style>


<!-- <template>
  <div :class="['brand-logo', `brand-logo--${mode}`]">
    <div class="brand-logo__icon">
      <svg viewBox="0 0 100 100" class="brand-logo__svg" aria-hidden="true">
        <rect x="8" y="8" width="84" height="84" rx="24" class="brand-logo__outline" />
        <path d="M28 66 L42 30 L57 30 L71 66" class="brand-logo__stroke" />
        <path d="M35 51 H64" class="brand-logo__stroke" />
        <path d="M50 30 V66" class="brand-logo__stroke brand-logo__stroke--thin" />
      </svg>
    </div>

    <div class="brand-logo__wordmark">
      <div class="brand-logo__text">adaptive-tx</div>
      <div v-if="mode === 'hero'" class="brand-logo__subtext">
        ADAPTIVE TRANSACTION SYSTEM
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  mode: {
    type: String,
    default: 'compact'
  }
})
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  color: #0f766e;
}

.brand-logo__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-logo__svg {
  display: block;
}

.brand-logo__outline {
  fill: rgba(255, 255, 255, 0.72);
  stroke: #0f766e;
  stroke-width: 3;
}

.brand-logo__stroke {
  fill: none;
  stroke: #0f766e;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.brand-logo__stroke--thin {
  stroke-width: 4;
  opacity: 0.9;
}

.brand-logo__wordmark {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-logo__text {
  font-weight: 900;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.01em;
  color: #0b7a74;
  white-space: nowrap;
}

.brand-logo__subtext {
  margin-top: 10px;
  font-size: 12px;
  color: #6b7a90;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brand-logo--compact {
  gap: 12px;
}

.brand-logo--compact .brand-logo__svg {
  width: 44px;
  height: 44px;
}

.brand-logo--compact .brand-logo__text {
  font-size: 28px;
}

.brand-logo--hero {
  gap: 22px;
  align-items: center;
}

.brand-logo--hero .brand-logo__svg {
  width: 150px;
  height: 150px;
}

.brand-logo--hero .brand-logo__text {
  font-size: 72px;
}

@media (max-width: 768px) {
  .brand-logo--hero {
    gap: 18px;
  }

  .brand-logo--hero .brand-logo__svg {
    width: 112px;
    height: 112px;
  }

  .brand-logo--hero .brand-logo__text {
    font-size: 44px;
  }
}
</style> -->
