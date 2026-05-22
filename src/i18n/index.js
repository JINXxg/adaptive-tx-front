import { createI18n } from 'vue-i18n'
import zh from './messages/zh'
import en from './messages/en'

const locale = localStorage.getItem('tx-demo-lang') || 'zh'

const i18n = createI18n({
  legacy: false,
  locale,
  fallbackLocale: 'zh',
  globalInjection: true,
  messages: {
    zh,
    en
  }
})

export default i18n