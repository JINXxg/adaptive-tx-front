<template>
  <section class="dashboard-panel data-panel">
    <div class="data-panel__head">
      <div>
        <div class="data-panel__eyebrow">{{ t(eyebrowKey) }}</div>
        <h3 class="data-panel__title">{{ t(titleKey) }}</h3>
      </div>
      <div class="data-panel__count">{{ countLabel }}</div>
    </div>

    <div class="data-panel__body">
      <template v-if="items && items.length">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="data-panel__item"
        >
          <div
            v-for="(value, key) in item"
            :key="key"
            class="data-panel__kv"
          >
            <span class="data-panel__key">{{ key }}</span>
            <span class="data-panel__value">{{ value }}</span>
          </div>
        </div>
      </template>

      <div v-else class="data-panel__empty">
        {{ t(emptyTextKey) }}
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  eyebrowKey: {
    type: String,
    default: 'common.noData'
  },
  titleKey: {
    type: String,
    default: 'common.noData'
  },
  items: {
    type: Array,
    default: () => []
  },
  emptyTextKey: {
    type: String,
    default: 'common.noData'
  }
})

const countLabel = computed(() => `${props.items.length}  ${t('dashboard.countUnit')}`)
</script>