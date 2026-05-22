<template>
  <section class="dashboard-panel execute-result">
    <div class="panel-head">
      <div>
        <div class="panel-head__eyebrow">{{ t('dashboard.step2') }}</div>
        <h3 class="panel-head__title">{{ t('dashboard.resultTitle') }}</h3>
      </div>
      <div class="panel-head__tag" :class="statusClass">
        {{ formatStatus(result.statusText) }}
      </div>
    </div>

    <div class="result-grid">
      <div class="result-item result-item--highlight">
        <span>{{ t('dashboard.matchedMode') }}</span>
        <strong>{{ result.matchedMode || t('dashboard.none') }}</strong>
      </div>

      <div class="result-item">
        <span>{{ t('dashboard.costTime') }}</span>
        <strong>{{ result.costTime != null ? `${result.costTime} ms` : t('dashboard.none') }}</strong>
      </div>

      <div class="result-item">
        <span>{{ t('dashboard.rollback') }}</span>
        <strong>{{ result.rollbackFlag ? t('dashboard.yes') : t('dashboard.no') }}</strong>
      </div>

      <div class="result-item">
        <span>{{ t('dashboard.orderNo') }}</span>
        <strong>{{ result.orderNo || t('dashboard.none') }}</strong>
      </div>
    </div>

    <div class="result-block">
      <label>{{ t('dashboard.matchReason') }}</label>
      <p>{{ result.matchReason || t('dashboard.none') }}</p>
    </div>

    <div class="result-block">
      <label>{{ t('dashboard.failReason') }}</label>
      <p>{{ result.failReason || t('dashboard.none') }}</p>
    </div>

    <div class="result-block">
      <label>{{ t('dashboard.traceRecord') }}</label>
      <p>
        {{ t('dashboard.traceSceneConfigId') }}：{{ result.sceneConfigId || t('dashboard.none') }}<br />
        {{ t('dashboard.traceModeMatchRecordId') }}：{{ result.modeMatchRecordId || t('dashboard.none') }}<br />
        {{ t('dashboard.traceExecuteRecordId') }}：{{ result.executeRecordId || t('dashboard.none') }}
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  result: {
    type: Object,
    default: () => ({})
  }
})

const normalizedStatus = computed(() => {
  return String(props.result.statusText || 'WAITING').toUpperCase()
})

const statusClass = computed(() => {
  return {
    'panel-head__tag--success': normalizedStatus.value === 'SUCCESS',
    'panel-head__tag--rollback': normalizedStatus.value === 'ROLLBACK',
    'panel-head__tag--failed': normalizedStatus.value === 'FAILED',
    'panel-head__tag--processing':
      normalizedStatus.value === 'MATCHING' ||
      normalizedStatus.value === 'PROCESSING'
  }
})

function formatStatus(status) {
  const value = String(status || 'WAITING').toUpperCase()

  const map = {
    WAITING: 'WAITING',
    MATCHING: 'MATCHING',
    PROCESSING: 'PROCESSING',
    SUCCESS: 'SUCCESS',
    ROLLBACK: 'ROLLBACK',
    FAILED: 'FAILED',
    UNKNOWN: 'UNKNOWN'
  }

  return map[value] || value
}
</script>