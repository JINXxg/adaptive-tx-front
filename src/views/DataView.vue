<template>
  <div class="data-view-page">
    <section class="dashboard-hero">
      <div>
        <div class="dashboard-hero__eyebrow">{{ t('dataView.heroEyebrow') }}</div>
        <h2 class="dashboard-hero__title">{{ t('dataView.heroTitle') }}</h2>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-stat-card">
          <span>{{ t('dataView.productCount') }}</span>
          <strong>{{ productList.length }}</strong>
        </div>
        <div class="dashboard-stat-card">
          <span>{{ t('dataView.inventoryCount') }}</span>
          <strong>{{ inventoryList.length }}</strong>
        </div>
        <div class="dashboard-stat-card">
          <span>{{ t('dataView.accountCount') }}</span>
          <strong>{{ accountList.length }}</strong>
        </div>
      </div>
    </section>

    <section class="dashboard-snapshot">
      <DataPanel
        eyebrow-key="dataView.productEyebrow"
        title-key="dataView.productTitle"
        :items="productPanelData"
        empty-text-key="dataView.noProductData"
      />

      <DataPanel
        eyebrow-key="dataView.inventoryEyebrow"
        title-key="dataView.inventoryTitle"
        :items="inventoryPanelData"
        empty-text-key="dataView.noInventoryData"
      />

      <DataPanel
        eyebrow-key="dataView.accountEyebrow"
        title-key="dataView.accountTitle"
        :items="accountPanelData"
        empty-text-key="dataView.noAccountData"
      />
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import DataPanel from '@/components/DataPanel.vue'
import { getProductList } from '@/api/product'
import { getInventoryList } from '@/api/inventory'
import { getAccountList } from '@/api/account'
import { unwrapList } from '@/api/request'

const { t } = useI18n()

const productList = ref([])
const inventoryList = ref([])
const accountList = ref([])

onMounted(() => {
  initPage()
})

async function initPage() {
  await Promise.all([
    loadProducts(),
    loadInventories(),
    loadAccounts()
  ])
}

async function loadProducts() {
  try {
    const res = await getProductList()
    productList.value = unwrapList(res)
  } catch {
    productList.value = []
  }
}

async function loadInventories() {
  try {
    const res = await getInventoryList()
    inventoryList.value = unwrapList(res)
  } catch {
    inventoryList.value = []
  }
}

async function loadAccounts() {
  try {
    const res = await getAccountList()
    accountList.value = unwrapList(res)
  } catch {
    accountList.value = []
  }
}

const productPanelData = computed(() =>
  productList.value.slice(0, 5).map(item => ({
    [t('dataView.productId')]: item.id ?? item.productId ?? '--',
    [t('dataView.productName')]: item.productName ?? item.name ?? '--',
    [t('dataView.price')]: item.price ?? item.productPrice ?? '--'
  }))
)

const inventoryPanelData = computed(() =>
  inventoryList.value.slice(0, 5).map(item => ({
    [t('dataView.productId')]: item.productId ?? '--',
    [t('dataView.availableStock')]: item.residueCount ?? '--',
    [t('dataView.frozenStock')]: item.frozenCount ?? '--'
  }))
)

const accountPanelData = computed(() =>
  accountList.value.slice(0, 5).map(item => ({
    [t('dataView.userId')]: item.userId ?? item.id ?? '--',
    [t('dataView.balance')]: item.residueMoney ?? '--',
    [t('dataView.frozenMoney')]: item.frozenMoney ?? '--'
  }))
)
</script>