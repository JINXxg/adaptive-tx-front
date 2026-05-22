<template>
  <aside class="app-sidebar">
    <router-link to="/dashboard" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.dashboard') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.dashboardDesc') }}</div>
    </router-link>

    <router-link to="/match-records" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.matchRecords') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.matchRecordsDesc') }}</div>
    </router-link>

    <router-link to="/records" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.records') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.recordsDesc') }}</div>
    </router-link>

    <router-link to="/data-view" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.data') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.dataDesc') }}</div>
    </router-link>

    <router-link to="/product-showcase" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.product') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.productDesc') }}</div>
    </router-link>

    <router-link to="/manual" class="app-sidebar__item">
      <div class="app-sidebar__title">{{ t('sidebar.manual') }}</div>
      <div class="app-sidebar__desc">{{ t('sidebar.manualDesc') }}</div>
    </router-link>

  </aside>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>