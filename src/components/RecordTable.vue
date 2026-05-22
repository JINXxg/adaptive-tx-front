<template>
  <div class="record-table">
    <table>
      <thead>
        <tr>
          <th>{{ t('records.executeRecordId') }}</th>
          <th>{{ t('records.txMode') }}</th>
          <th>{{ t('records.executeStatus') }}</th>
          <th>{{ t('records.rollbackFlag') }}</th>
          <th>{{ t('records.orderNo') }}</th>
          <th>{{ t('records.executeTime') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in records" :key="item.id || item.executeRecordId || item.txExecuteRecordId">
          <td>{{ item.id || item.executeRecordId || item.txExecuteRecordId || '--' }}</td>
          <td>{{ item.txMode || item.modeCode || item.matchedMode || '--' }}</td>
          <td>{{ item.status || item.executeStatus || '--' }}</td>
          <td>{{ item.rollbackFlag || item.rollback ? t('records.yes') : t('records.no') }}</td>
          <td>{{ item.orderNo || '--' }}</td>
          <td>{{ item.costTime || item.executeTimeMs || '--' }}</td>
        </tr>

        <tr v-if="!records.length">
          <td colspan="6" class="record-table__empty">{{ t('records.noData') }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

defineProps({
  records: {
    type: Array,
    default: () => []
  }
})
</script>