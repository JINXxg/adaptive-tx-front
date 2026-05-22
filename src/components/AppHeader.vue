<template>
  <header class="app-header">
    <div class="app-header__brand">
      <BrandLogo mode="compact" />
      <div class="app-header__title">
        {{ t('app.systemTitle') }}
      </div>
    </div>

    <div class="app-header__actions">
      <div class="app-header__env">
        {{ t('app.gateway') }}: http://localhost:10010
      </div>

      <LangSwitch />
      <AccountMenu />
    </div>
  </header>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import BrandLogo from '@/components/BrandLogo.vue'
import LangSwitch from '@/components/LangSwitch.vue'
import AccountMenu from '@/components/AccountMenu.vue'

const { t } = useI18n()
</script>