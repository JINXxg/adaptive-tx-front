<template>
  <div class="login-page">
    <header class="login-topbar">
      <BrandLogo mode="compact" />
      <LangSwitch />
    </header>

    <section class="login-main">
      <div class="login-intro">
        <div class="login-intro__brand">
          <BrandLogo mode="hero" />
        </div>

        <div class="login-intro__copy">
          <div class="login-intro__eyebrow">{{ t('login.lab') }}</div>

          <h1 class="login-intro__title">{{ t('login.title') }}</h1>

          <p class="login-intro__desc">{{ t('login.desc') }}</p>

          <div class="login-intro__tags">
            <span>{{ t('login.feature1') }}</span>
            <span>{{ t('login.feature2') }}</span>
            <span>{{ t('login.feature3') }}</span>
          </div>
        </div>
      </div>

      <section class="login-panel">
        <div class="login-panel__eyebrow">{{ t('login.localAccess') }}</div>

        <form class="login-form" @submit.prevent="handleLogin">
          <div class="login-form__item">
            <label>{{ t('login.username') }}</label>
            <input
              v-model.trim="form.username"
              type="text"
              :placeholder="t('login.usernamePlaceholder')"
              @keyup.enter="handleLogin"
            />
          </div>

          <div class="login-form__item">
            <label>{{ t('login.password') }}</label>
            <input
              v-model.trim="form.password"
              type="password"
              :placeholder="t('login.passwordPlaceholder')"
              @keyup.enter="handleLogin"
            />
          </div>

          <div v-if="errorMessage" class="login-form__error">
            {{ errorMessage }}
          </div>

          <button class="login-form__submit" @click="handleLogin">
            {{ t('login.enter') }}
          </button>
        </form>
      </section>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import BrandLogo from '@/components/BrandLogo.vue'
import LangSwitch from '@/components/LangSwitch.vue'

const router = useRouter()
const appStore = useAppStore()
const { t } = useI18n()

const form = reactive({
  username: 'adaptive-tx',
  password: 'adaptive-tx'
})

const errorMessage = ref('')

function handleLogin() {
  if (!form.username || !form.password) {
    errorMessage.value = t('login.emptyError')
    return
  }

  if (appStore.validateLogin(form.username, form.password)) {
    appStore.login()
    errorMessage.value = ''
    router.push('/dashboard')
    return
  }

  errorMessage.value = t('login.invalidError')
}
</script>
