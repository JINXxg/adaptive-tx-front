<template>
  <div class="app-shell">
    <template v-if="showShell">
      <AppHeader />

      <div class="app-shell__body">
        <AppSidebar />

        <main class="app-shell__main">
          <router-view />
        </main>
      </div>
    </template>

    <template v-else>
      <router-view />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'

const route = useRoute()

const showShell = computed(() => route.path !== '/login')
</script>