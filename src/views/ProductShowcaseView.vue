<template>
  <div class="product-showcase-page">
    <section class="dashboard-hero">
      <div>
        <div class="dashboard-hero__eyebrow">{{ t('productShowcase.heroEyebrow') }}</div>
        <h2 class="dashboard-hero__title">{{ t('productShowcase.heroTitle') }}</h2>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-stat-card">
          <span>{{ t('productShowcase.total') }}</span>
          <strong>{{ productList.length }}</strong>
        </div>
      </div>
    </section>

    <section class="product-showcase-grid">
      <div
        v-for="item in productList"
        :key="item.id || item.productId"
        class="product-card"
      >
        <div class="product-card__cover">
          <img
            v-if="item.imageUrl"
            :src="getImageUrl(item.imageUrl)"
            :alt="item.productName || item.name"
          />
          <div v-else class="product-card__placeholder">
            {{ (item.productName || item.name || 'P').slice(0, 1) }}
          </div>
        </div>

        <div class="product-card__body">
          <h3 class="product-card__title">
            {{ item.productName || item.name || t('productShowcase.unnamed') }}
          </h3>

          <div class="product-card__meta">
            <span>{{ t('productShowcase.productId') }}</span>
            <strong>{{ item.id || item.productId || '--' }}</strong>
          </div>

          <div class="product-card__meta">
            <span>{{ t('productShowcase.price') }}</span>
            <strong>¥ {{ item.price || item.productPrice || '--' }}</strong>
          </div>

          <div class="product-card__meta">
            <span>{{ t('productShowcase.status') }}</span>
            <strong>{{ item.status || t('productShowcase.available') }}</strong>
          </div>
        </div>
      </div>

      <div v-if="!productList.length" class="product-card product-card--empty">
        {{ t('productShowcase.empty') }}
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { getProductList } from '@/api/product'
import { unwrapList } from '@/api/request'

const { t } = useI18n()
const productList = ref([])

onMounted(() => {
  loadProducts()
})

async function loadProducts() {
  try {
    const res = await getProductList()
    productList.value = unwrapList(res)
  } catch {
    productList.value = []
  }
}

function getImageUrl(imageUrl) {
  if (!imageUrl) return ''

  // 已经是完整地址，直接返回
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl
  }

  // 相对路径，拼接后端网关地址
  return `http://localhost:10010${imageUrl}`
}
</script>