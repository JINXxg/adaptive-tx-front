import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import i18n from '@/i18n'

const DEFAULT_USERNAME = 'adaptive-tx'
const DEFAULT_PASSWORD = 'adaptive-tx'

export const useAppStore = defineStore('app', () => {
  const authed = ref(localStorage.getItem('tx-demo-auth') === '1')
  const language = ref(localStorage.getItem('tx-demo-lang') || 'zh')

  const storedUsername = ref(localStorage.getItem('tx-demo-username') || DEFAULT_USERNAME)
  const storedPassword = ref(localStorage.getItem('tx-demo-password') || DEFAULT_PASSWORD)

  const isZh = computed(() => language.value === 'zh')

  function login() {
    localStorage.setItem('tx-demo-auth', '1')
    authed.value = true
  }

  function logout() {
    localStorage.removeItem('tx-demo-auth')
    authed.value = false
  }

  function toggleLanguage() {
    language.value = language.value === 'zh' ? 'en' : 'zh'
    localStorage.setItem('tx-demo-lang', language.value)
    i18n.global.locale.value = language.value
  }

  function validateLogin(username, password) {
    return username === storedUsername.value && password === storedPassword.value
  }

  function updatePassword(newPassword) {
    storedPassword.value = newPassword
    localStorage.setItem('tx-demo-password', newPassword)
  }

  function resetDemoAccount() {
    storedUsername.value = DEFAULT_USERNAME
    storedPassword.value = DEFAULT_PASSWORD
    localStorage.setItem('tx-demo-username', DEFAULT_USERNAME)
    localStorage.setItem('tx-demo-password', DEFAULT_PASSWORD)
  }

  return {
    authed,
    language,
    isZh,
    storedUsername,
    storedPassword,
    login,
    logout,
    toggleLanguage,
    validateLogin,
    updatePassword,
    resetDemoAccount
  }
})