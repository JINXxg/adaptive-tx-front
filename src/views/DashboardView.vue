<template>
  <div class="dashboard-page">
    <section class="dashboard-hero">
      <div>
        <div class="dashboard-hero__eyebrow">{{ t('dashboard.heroEyebrow') }}</div>
        <h2 class="dashboard-hero__title">{{ t('dashboard.heroTitle') }}</h2>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-stat-card">
          <span>{{ t('dashboard.statMode') }}</span>
          <strong>{{ txModeList.length || '--' }}</strong>
        </div>
        <div class="dashboard-stat-card">
          <span>{{ t('dashboard.statProduct') }}</span>
          <strong>{{ productList.length || '--' }}</strong>
        </div>
        <div class="dashboard-stat-card">
          <span>{{ t('dashboard.statRecent') }}</span>
          <strong>{{ executeResult.executeRecordId || '--' }}</strong>
        </div>
      </div>
    </section>

    <section class="dashboard-main">
      <SceneForm
        :model-value="formData"
        :products="productList"
        :accounts="accountList"
        :loading="executing"
        :submit-disabled="uiOnlyMode ? false : !productList.length"
        @update:model-value="handleFormUpdate"
        @submit="handleExecute"
        @reset="handleReset"
      />

      <ExecuteResultCard :result="executeResult" />
    </section>

    <section class="dashboard-snapshot">
      <DataPanel
        eyebrow-key="dashboard.orderSnapshot"
        title-key="dashboard.orderSnapshot"
        :items="orderSnapshot"
        empty-text-key="dashboard.noOrderData"
      />

      <DataPanel
        eyebrow-key="dashboard.inventorySnapshot"
        title-key="dashboard.inventorySnapshot"
        :items="inventorySnapshot"
        empty-text-key="dashboard.noInventoryData"
      />

      <DataPanel
        eyebrow-key="dashboard.accountSnapshot"
        title-key="dashboard.accountSnapshot"
        :items="accountSnapshot"
        empty-text-key="dashboard.noAccountData"
      />
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import SceneForm from '@/components/SceneForm.vue'
import ExecuteResultCard from '@/components/ExecuteResultCard.vue'
import DataPanel from '@/components/DataPanel.vue'

import { getOrderByOrderNo } from '@/api/order'
import { getProductList, getProductById } from '@/api/product'
import { getInventoryById, getInventoryByProductId } from '@/api/inventory'
import { getAccountList, getAccountById, getAccountByUserId } from '@/api/account'
import { matchTransaction,executeTransaction,executeXaTransaction, getTxModeList } from '@/api/platform'

import { unwrapList, unwrapPayload } from '@/api/request'

const { t, locale } = useI18n()

const uiOnlyMode = false

const executing = ref(false)
const txModeList = ref([])
const productList = ref([])
const accountList = ref([])

const orderSnapshot = ref([])
const inventorySnapshot = ref([])
const accountSnapshot = ref([])

const formData = reactive({
  sceneCode: 'ORDER',
  sceneName: '',
  userId: '',
  productId: '',
  buyCount: 1,
  consistencyLevel: 'MEDIUM',
  performanceSensitive: 0,
  needReservation: 0,
  allowBusinessIntrusion: 0,
  remark: ''
})

const executeResult = reactive({
  statusText: 'WAITING',
  matchedMode: '--',
  costTime: null,
  rollbackFlag: false,
  orderNo: '',
  matchReason: '',
  failReason: '',
  sceneConfigId: '',
  modeMatchRecordId: '',
  executeRecordId: ''
})

onMounted(async () => {
  await initPage()
})

watch(
  () => formData.productId,
  async (newVal, oldVal) => {
    if (!newVal || newVal === oldVal) return

    orderSnapshot.value = []
    await refreshInventorySnapshot()
  }
)

watch(
  () => formData.userId,
  async (newVal, oldVal) => {
    if (!newVal || newVal === oldVal) return
    await refreshAccountSnapshot()
  }
)
watch(
  () => locale.value,
  async () => {
    await refreshSnapshots()
  }
)
watch(
  locale,
  () => {
    formData.sceneName = t('dashboard.sceneNameDefault')
    formData.remark = t('dashboard.remarkDefault')
  }
)
async function initPage() {
  await Promise.all([
    loadTxModes(),
    loadProducts(),
    loadAccounts()
  ])

  handleReset()
  await refreshSnapshots()
}

async function loadTxModes() {
  try {
    const res = await getTxModeList()
    txModeList.value = unwrapList(res)
  } catch {
    txModeList.value = []
  }
}

async function loadProducts() {
  try {
    const res = await getProductList()
    productList.value = unwrapList(res)

    if (!formData.productId && productList.value.length) {
      formData.productId = productList.value[0].id || productList.value[0].productId || ''
    }
  } catch {
    productList.value = []
  }
}

async function loadAccounts() {
  try {
    const res = await getAccountList()
    accountList.value = unwrapList(res)

    if (!formData.userId && accountList.value.length) {
      formData.userId = accountList.value[0].userId ?? accountList.value[0].id
    }
  } catch (error) {
    console.error('loadAccounts error =>', error)
    accountList.value = []
  }
}

function resetResult() {
  executeResult.statusText = 'WAITING'
  executeResult.matchedMode = '--'
  executeResult.costTime = null
  executeResult.rollbackFlag = false
  executeResult.orderNo = ''
  executeResult.matchReason = ''
  executeResult.failReason = ''
  executeResult.sceneConfigId = ''
  executeResult.modeMatchRecordId = ''
  executeResult.executeRecordId = ''
}

function handleReset() {
  formData.sceneCode = 'ORDER'
  formData.sceneName = t('dashboard.sceneNameDefault')

  formData.userId =
    accountList.value[0]?.userId ??
    accountList.value[0]?.id ??
    ''

  formData.productId =
    productList.value[0]?.id ??
    productList.value[0]?.productId ??
    ''

  formData.buyCount = 1
  formData.consistencyLevel = 'MEDIUM'
  formData.needReservation = 0
  formData.performanceSensitive = 0
  formData.allowBusinessIntrusion = 0
  formData.remark = t('dashboard.remarkDefault')

  resetResult()
}

function handleFormUpdate(newForm) {
  Object.assign(formData, newForm)
}

async function handleExecute() {
  executing.value = true
  resetResult()

  // 用于区分错误发生在哪个阶段
  let currentPhase = 'INIT'

  try {
    if (!formData.sceneName) {
      executeResult.statusText = 'FAILED'
      executeResult.rollbackFlag = false
      executeResult.failReason = '请填写场景名称'
      return
    }

    if (!formData.productId) {
      executeResult.statusText = 'FAILED'
      executeResult.rollbackFlag = false
      executeResult.failReason = '请选择商品'
      return
    }

    const payload = buildExecutePayload()

    currentPhase = 'MATCH'
    executeResult.statusText = 'MATCHING'

    const matchRes = await matchTransaction(payload)
    const matchRaw = matchRes?.data ?? matchRes

    if (matchRaw.code && matchRaw.code !== 200) {
      // 匹配阶段失败：不是事务回滚，是配置无法匹配或不可执行
      applyBusinessError(matchRaw, {
        statusText: 'FAILED',
        rollbackFlag: false
      })
      await refreshSnapshots()
      return
    }

    const matchData = matchRaw.data ?? matchRaw
    applyMatchResult(matchData)

    const matchedMode = matchData?.matchedMode

    if (!matchedMode) {
      executeResult.statusText = 'FAILED'
      executeResult.rollbackFlag = false
      executeResult.failReason = '事务模式匹配失败，未返回 matchedMode'
      return
    }

    currentPhase = 'EXECUTE'
    executeResult.statusText = 'PROCESSING'

    const executeRes =
      matchedMode === 'XA'
        ? await executeXaTransaction(payload)
        : await executeTransaction(payload)

    const executeRaw = executeRes?.data ?? executeRes

    if (executeRaw.code && executeRaw.code !== 200) {
      // 执行阶段业务失败：这里按事务回滚展示
      applyBusinessError(executeRaw, {
        statusText: 'ROLLBACK',
        rollbackFlag: true
      })
      await refreshSnapshots()
      return
    }

    const executeData = executeRaw.data ?? executeRaw
    applyExecuteResult(executeData)

    await Promise.all([
      refreshOrderSnapshot(executeData.orderNo),
      refreshInventorySnapshot(),
      refreshAccountSnapshot()
    ])
  } catch (error) {
    const responseData = error?.response?.data

    if (responseData?.code) {
      if (currentPhase === 'EXECUTE') {
        // execute 请求已经发出，后端返回业务异常或事务异常
        applyBusinessError(responseData, {
          statusText: 'ROLLBACK',
          rollbackFlag: true
        })
      } else {
        // match 阶段或请求前失败
        applyBusinessError(responseData, {
          statusText: 'FAILED',
          rollbackFlag: false
        })
      }

      await refreshSnapshots()
      return
    }

    executeResult.statusText = 'FAILED'
    executeResult.rollbackFlag = false
    executeResult.failReason =
      responseData?.message ||
      error?.message ||
      '事务执行请求失败'
  } finally {
    executing.value = false
  }
}

function buildExecutePayload() {
  return {
    sceneCode: formData.sceneCode,
    sceneName: formData.sceneName,
    consistencyLevel: formData.consistencyLevel,
    needReservation: Number(formData.needReservation),
    performanceSensitive: Number(formData.performanceSensitive),
    allowBusinessIntrusion: Number(formData.allowBusinessIntrusion),
    userId: Number(formData.userId),
    productId: Number(formData.productId),
    buyCount: Number(formData.buyCount),
    remark: formData.remark
  }
}
function applyMatchResult(matchData) {
  executeResult.matchedMode = matchData.matchedMode ?? '--'
  executeResult.matchReason = matchData.matchReason ?? ''
}

function normalizeRollbackFlag(value) {
  return (
    value === 1 ||
    value === '1' ||
    value === true ||
    value === 'true' ||
    value === 'TRUE' ||
    value === 'Y' ||
    value === 'YES' ||
    value === 'ROLLBACK'
  )
}

function normalizeExecuteStatus(status, rollbackFlag) {
  const value = String(status || '').toUpperCase()

  if (value === 'ROLLBACK' || rollbackFlag) {
    return 'ROLLBACK'
  }

  if (value === 'SUCCESS') {
    return 'SUCCESS'
  }

  if (value === 'FAILED' || value === 'FAIL' || value === 'ERROR') {
    return 'FAILED'
  }

  if (value === 'PROCESSING') {
    return 'PROCESSING'
  }

  if (value === 'MATCHING') {
    return 'MATCHING'
  }

  return 'UNKNOWN'
}

function applyExecuteResult(data = {}) {
  const rawStatus =
    data.executeStatus ??
    data.status ??
    data.executeState ??
    data.resultStatus ??
    ''

  const rawRollback =
    data.rollbackFlag ??
    data.rollback ??
    data.isRollback ??
    data.rollbackStatus ??
    0

  const rollbackFlag = normalizeRollbackFlag(rawRollback)
  const normalizedStatus = normalizeExecuteStatus(rawStatus, rollbackFlag)

  executeResult.statusText = normalizedStatus

  executeResult.matchedMode =
    data.matchedMode ??
    executeResult.matchedMode ??
    '--'

  executeResult.costTime =
    data.executeTimeMs ??
    data.costTime ??
    data.executeTime ??
    data.duration ??
    null

  executeResult.rollbackFlag = rollbackFlag

  executeResult.orderNo =
    data.orderNo ??
    data.orderNumber ??
    ''

  executeResult.matchReason =
    data.matchReason ??
    executeResult.matchReason ??
    ''

  executeResult.failReason =
    normalizedStatus === 'FAILED'
      ? (data.failReason ?? data.errorMessage ?? '')
      : (data.failReason ?? '')

  executeResult.sceneConfigId =
    data.sceneConfigId ??
    ''

  executeResult.modeMatchRecordId =
    data.matchRecordId ??
    data.modeMatchRecordId ??
    ''

  executeResult.executeRecordId =
    data.executeRecordId ??
    data.txExecuteRecordId ??
    ''
}

async function refreshOrderSnapshot(orderNo) {
  const targetOrderNo = orderNo ?? executeResult.orderNo

  if (!targetOrderNo) {
    orderSnapshot.value = []
    return
  }

  try {
    const res = await getOrderByOrderNo(targetOrderNo)
    const data = unwrapPayload(res)

    orderSnapshot.value = [
      {
        [t('dashboard.snapshotOrderNo')]:
          data.orderNo ??
          targetOrderNo ??
          '--',

        [t('dashboard.snapshotOrderUserId')]:
          data.userId ??
          '--',

        [t('dashboard.snapshotOrderProductId')]:
          data.productId ??
          '--',

        [t('dashboard.snapshotOrderBuyCount')]:
          data.buyCount ??
          '--',

        [t('dashboard.snapshotOrderMoney')]:
          data.money ??
          '--',

        [t('dashboard.snapshotOrderStatus')]:
          data.status ??
          '--',

        [t('dashboard.snapshotOrderTxMode')]:
          data.txMode ??
          '--',

        [t('dashboard.snapshotOrderCreateTime')]:
          formatDateTime(data.createTime)
      }
    ]
  } catch (error) {
    console.error('refreshOrderSnapshot error =>', error)
    orderSnapshot.value = []
  }
}

function formatDateTime(value) {
  if (!value) return '--'
  return String(value).replace('T', ' ')
}

async function refreshInventorySnapshot() {
  if (!formData.productId) {
    inventorySnapshot.value = []
    return
  }

  try {
    const res = await getInventoryByProductId(formData.productId)
    const data = unwrapPayload(res)

    inventorySnapshot.value = [
      {
        [t('dashboard.snapshotProductId')]:
          data.productId ??
          data.id ??
          formData.productId ??
          '--',

        [t('dashboard.snapshotProductName')]:
          data.productName ??
          '--',

        [t('dashboard.snapshotTotalStock')]:
          data.totalCount ??
          '--',

        [t('dashboard.snapshotUsedStock')]:
          data.usedCount ??
          '--',

        [t('dashboard.snapshotAvailableStock')]:
          data.residueCount ??
          '--',

        [t('dashboard.snapshotFrozenStock')]:
          data.frozenCount ??
          '--'
      }
    ]
  } catch (error) {
    console.error('refreshInventorySnapshot error =>', error)
    inventorySnapshot.value = []
  }
}

async function refreshAccountSnapshot() {
  if (!formData.userId) {
    accountSnapshot.value = []
    return
  }

  try {
    const res = await getAccountByUserId(formData.userId)
    const data = unwrapPayload(res)

    accountSnapshot.value = [
      {
        [t('dashboard.snapshotUserId')]:
          data.userId ??
          data.id ??
          formData.userId ??
          '--',

        [t('dashboard.snapshotUsername')]:
          data.userName ??
          data.username ??
          data.name ??
          '--',

        [t('dashboard.snapshotTotalMoney')]:
          data.totalMoney ??
          '--',

        [t('dashboard.snapshotUsedMoney')]:
          data.usedMoney ??
          '--',

        [t('dashboard.snapshotBalance')]:
          data.residueMoney ??
          '--',

        [t('dashboard.snapshotFrozenAmount')]:
          data.frozenMoney ??
          '--'
      }
    ]
  } catch (error) {
    console.error('refreshAccountSnapshot error =>', error)
    accountSnapshot.value = []
  }
}

async function refreshSnapshots() {
  await Promise.all([
    refreshOrderSnapshot(),
    refreshInventorySnapshot(),
    refreshAccountSnapshot()
  ])
}

function applyBusinessError(responseData, options = {}) {
  const message = responseData?.message || '业务执行失败'

  executeResult.statusText = options.statusText ?? 'FAILED'
  executeResult.rollbackFlag = options.rollbackFlag ?? false
  executeResult.failReason = message

  // 业务失败或回滚时，本次没有有效订单快照
  executeResult.orderNo = ''
  executeResult.costTime = null
  executeResult.sceneConfigId = ''
  executeResult.modeMatchRecordId = ''
  executeResult.executeRecordId = ''

  orderSnapshot.value = []
}

</script>