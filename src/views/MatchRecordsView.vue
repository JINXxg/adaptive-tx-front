<template>
  <div class="records-view-page">
    <section class="dashboard-hero">
      <div>
        <div class="dashboard-hero__eyebrow">{{ t('matchRecords.heroEyebrow') }}</div>
        <h2 class="dashboard-hero__title">{{ t('matchRecords.heroTitle') }}</h2>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-stat-card">
          <span>{{ t('matchRecords.total') }}</span>
          <strong>{{ recordList.length }}</strong>
        </div>
      </div>
    </section>

    <section class="dashboard-panel">
      <div class="panel-head">
        <div>
          <div class="panel-head__eyebrow">{{ t('matchRecords.filterEyebrow') }}</div>
          <h3 class="panel-head__title">{{ t('matchRecords.filterTitle') }}</h3>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-item">
          <label>{{ t('matchRecords.mode') }}</label>
          <input v-model="queryForm.modeKeyword" :placeholder="t('matchRecords.modePlaceholder')" />
        </div>

        <div class="form-item">
          <label>{{ t('matchRecords.sceneConfigId') }}</label>
          <input v-model="queryForm.sceneConfigId" :placeholder="t('matchRecords.sceneConfigIdPlaceholder')" />
        </div>
      </div>

      <div class="form-actions">
        <button class="primary-btn" @click="handleSearch">{{ t('matchRecords.search') }}</button>
        <button class="secondary-btn" @click="handleReset">{{ t('matchRecords.reset') }}</button>
      </div>
    </section>

    <section class="dashboard-panel">
      <div class="panel-head">
        <div>
          <div class="panel-head__eyebrow">{{ t('matchRecords.tableEyebrow') }}</div>
          <h3 class="panel-head__title">{{ t('matchRecords.tableTitle') }}</h3>
        </div>
      </div>

      <div class="record-table">
        <table>
          <thead>
            <tr>
              <th>{{ t('matchRecords.matchRecordId') }}</th>
              <th>{{ t('matchRecords.sceneConfigId') }}</th>
              <th>{{ t('matchRecords.matchedMode') }}</th>
              <th>{{ t('matchRecords.matchReason') }}</th>
              <th>{{ t('matchRecords.createTime') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredRecords" :key="item.id || item.matchRecordId || item.modeMatchRecordId">
              <td>{{ item.id || item.matchRecordId || item.modeMatchRecordId || '--' }}</td>
              <td>{{ item.sceneConfigId || '--' }}</td>
              <td>{{ item.matchedMode || item.matchMode || item.mode || item.modeCode || item.txMode || '--' }}</td>
              <td>{{ item.matchReason || item.reason || '--' }}</td>
              <td>{{ formatDateTime(item.createTime) }}</td>
            </tr>

            <tr v-if="!filteredRecords.length">
              <td colspan="5" class="record-table__empty">{{ t('matchRecords.empty') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { getModeMatchRecordList } from '@/api/records'
import { unwrapList } from '@/api/request'

const { t } = useI18n()
const recordList = ref([])

const queryForm = reactive({
  modeKeyword: '',
  sceneConfigId: ''
})

onMounted(() => {
  loadRecords()
})

async function loadRecords() {
  try {
    const res = await getModeMatchRecordList()
    recordList.value = unwrapList(res)
    if (recordList.value.length) {
      console.log('ModeMatchRecord fields:', Object.keys(recordList.value[0]))
    }
  } catch {
    recordList.value = []
  }
}

function handleSearch() {}

function handleReset() {
  queryForm.modeKeyword = ''
  queryForm.sceneConfigId = ''
}

const filteredRecords = computed(() => {
  return recordList.value.filter(item => {
    const modeText = String(item.matchedMode || item.matchMode || item.mode || item.modeCode || item.txMode || '')
    const sceneIdText = String(item.sceneConfigId || '')

    const modeMatch = !queryForm.modeKeyword || modeText.toLowerCase().includes(queryForm.modeKeyword.toLowerCase())
    const sceneIdMatch = !queryForm.sceneConfigId || sceneIdText.includes(queryForm.sceneConfigId)

    return modeMatch && sceneIdMatch
  })
})

function formatDateTime(value) {
  if (!value) return '--'
  return String(value).replace('T', ' ')
}
</script>
