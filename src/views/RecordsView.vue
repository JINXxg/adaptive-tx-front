<template>
  <div class="records-view-page">
    <section class="dashboard-hero">
      <div>
        <div class="dashboard-hero__eyebrow">{{ t('records.heroEyebrow') }}</div>
        <h2 class="dashboard-hero__title">{{ t('records.heroTitle') }}</h2>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-stat-card">
          <span>{{ t('records.total') }}</span>
          <strong>{{ recordList.length }}</strong>
        </div>
      </div>
    </section>

    <section class="dashboard-panel">
      <div class="panel-head">
        <div>
          <div class="panel-head__eyebrow">{{ t('records.filterEyebrow') }}</div>
          <h3 class="panel-head__title">{{ t('records.filterTitle') }}</h3>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-item">
          <label>{{ t('records.mode') }}</label>
          <input v-model="queryForm.modeKeyword" :placeholder="t('records.modePlaceholder')" />
        </div>

        <div class="form-item">
          <label>{{ t('records.orderNo') }}</label>
          <input v-model="queryForm.orderNo" :placeholder="t('records.orderNoPlaceholder')" />
        </div>
      </div>

      <div class="form-actions">
        <button class="primary-btn" @click="handleSearch">{{ t('records.search') }}</button>
        <button class="secondary-btn" @click="handleReset">{{ t('records.reset') }}</button>
      </div>
    </section>

    <section class="dashboard-panel">
      <div class="panel-head">
        <div>
          <div class="panel-head__eyebrow">{{ t('records.tableEyebrow') }}</div>
          <h3 class="panel-head__title">{{ t('records.tableTitle') }}</h3>
        </div>
      </div>

      <RecordTable :records="filteredRecords" />
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import RecordTable from '@/components/RecordTable.vue'
import { getTxExecuteRecordList, getTxExecuteRecordByOrderNo } from '@/api/records'
import { unwrapList } from '@/api/request'

const { t } = useI18n()
const recordList = ref([])

const queryForm = reactive({
  modeKeyword: '',
  orderNo: ''
})

onMounted(() => {
  loadRecords()
})

async function loadRecords() {
  try {
    const res = await getTxExecuteRecordList()
    recordList.value = unwrapList(res)
  } catch {
    recordList.value = []
  }
}

async function handleSearch() {
  if (queryForm.orderNo) {
    try {
      const res = await getTxExecuteRecordByOrderNo(queryForm.orderNo)
      const data = res?.data ?? res
      recordList.value = Array.isArray(data) ? data : data ? [data] : []
    } catch {
      recordList.value = []
    }
  } else {
    await loadRecords()
  }
}

async function handleReset() {
  queryForm.modeKeyword = ''
  queryForm.orderNo = ''
  await loadRecords()
}

const filteredRecords = computed(() => {
  return recordList.value.filter(item => {
    const modeText = String(item.txMode || item.modeCode || item.matchedMode || '')

    const modeMatch = !queryForm.modeKeyword || modeText.includes(queryForm.modeKeyword)

    return modeMatch
  })
})
</script>