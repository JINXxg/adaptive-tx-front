<template>
  <div
    class="account-menu"
    @mouseenter="openMenu"
    @mouseleave="closeMenu"
  >
    <button class="account-menu__trigger" type="button">
      <div class="account-menu__logo-box">
        <svg viewBox="0 0 100 100" class="account-menu__logo" aria-hidden="true">
          <rect x="8" y="8" width="84" height="84" rx="24" class="account-menu__outline" />
          <path d="M28 66 L42 30 L57 30 L71 66" class="account-menu__stroke" />
          <path d="M35 51 H64" class="account-menu__stroke" />
          <path d="M50 30 V66" class="account-menu__stroke account-menu__stroke--thin" />
        </svg>
      </div>
    </button>

    <transition name="account-menu-fade">
      <div v-if="menuVisible" class="account-menu__dropdown">
        <button class="account-menu__item" type="button" @click="handleOpenPasswordModal">
          {{ isZh ? '修改密码' : 'Change Password' }}
        </button>
        <button class="account-menu__item account-menu__item--danger" type="button" @click="handleLogout">
          {{ isZh ? '退出' : 'Logout' }}
        </button>
      </div>
    </transition>
  </div>

  <Teleport to="body">
    <transition name="account-modal-fade">
      <div v-if="passwordModalVisible" class="account-modal">
        <div class="account-modal__mask" @click="closePasswordModal"></div>

        <div class="account-modal__container">
          <div class="account-modal__panel">
            <div class="account-modal__header">
              <h3>{{ isZh ? '修改密码' : 'Change Password' }}</h3>
              <button class="account-modal__close" type="button" @click="closePasswordModal">×</button>
            </div>

            <div class="account-modal__body">
              <div class="account-modal__field">
                <label>{{ isZh ? '用户名' : 'Username' }}</label>
                <input :value="appStore.storedUsername" disabled />
              </div>

              <div class="account-modal__field">
                <label>{{ isZh ? '新密码' : 'New Password' }}</label>
                <input
                  v-model.trim="passwordForm.password"
                  type="password"
                  :placeholder="isZh ? '请输入新密码' : 'Enter new password'"
                />
              </div>

              <div class="account-modal__field">
                <label>{{ isZh ? '确认密码' : 'Confirm Password' }}</label>
                <input
                  v-model.trim="passwordForm.confirmPassword"
                  type="password"
                  :placeholder="isZh ? '请再次输入新密码' : 'Re-enter new password'"
                />
              </div>

              <div v-if="errorMessage" class="account-modal__error">
                {{ errorMessage }}
              </div>

              <div v-if="successMessage" class="account-modal__success">
                {{ successMessage }}
              </div>
            </div>

            <div class="account-modal__footer">
              <button class="account-modal__btn account-modal__btn--secondary" type="button" @click="closePasswordModal">
                {{ isZh ? '取消' : 'Cancel' }}
              </button>
              <button class="account-modal__btn account-modal__btn--primary" type="button" @click="handleSubmitPassword">
                {{ isZh ? '确认修改' : 'Confirm' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

const menuVisible = ref(false)
const passwordModalVisible = ref(false)

const passwordForm = reactive({
  password: '',
  confirmPassword: ''
})

const errorMessage = ref('')
const successMessage = ref('')

const isZh = computed(() => appStore.isZh)

function openMenu() {
  menuVisible.value = true
}

function closeMenu() {
  menuVisible.value = false
}

function handleLogout() {
  appStore.logout()
  closeMenu()
  router.replace('/login')
}

function handleOpenPasswordModal() {
  closeMenu()
  passwordModalVisible.value = true
  passwordForm.password = ''
  passwordForm.confirmPassword = ''
  errorMessage.value = ''
  successMessage.value = ''
}

function closePasswordModal() {
  passwordModalVisible.value = false
  passwordForm.password = ''
  passwordForm.confirmPassword = ''
  errorMessage.value = ''
  successMessage.value = ''
}

function handleSubmitPassword() {
  errorMessage.value = ''
  successMessage.value = ''

  if (!passwordForm.password || !passwordForm.confirmPassword) {
    errorMessage.value = isZh.value ? '请完整填写密码信息' : 'Please complete password fields'
    return
  }

  if (passwordForm.password.length < 4) {
    errorMessage.value = isZh.value ? '密码长度至少为 4 位' : 'Password must be at least 4 characters'
    return
  }

  if (passwordForm.password !== passwordForm.confirmPassword) {
    errorMessage.value = isZh.value ? '两次输入的密码不一致' : 'Passwords do not match'
    return
  }

  appStore.updatePassword(passwordForm.password)
  successMessage.value = isZh.value ? '密码修改成功，请使用新密码登录' : 'Password updated successfully'

  window.setTimeout(() => {
    closePasswordModal()
  }, 900)
}
</script>