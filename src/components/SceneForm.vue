<template>
  <section class="dashboard-panel scene-form">
    <div class="panel-head">
      <div>
        <div class="panel-head__eyebrow">{{ t('dashboard.step1') }}</div>
        <h3 class="panel-head__title">{{ t('dashboard.formTitle') }}</h3>
      </div>
      <div class="panel-head__tag">{{ t('dashboard.coreInput') }}</div>
    </div>

    <div class="form-grid">
      <div class="form-item">
        <label>{{ t('dashboard.scene') }}</label>
        <select v-model="localForm.sceneCode">
          <option value="ORDER">ORDER</option>
        </select>
      </div>
      
      <div class="form-item">
        <label>{{ t('dashboard.sceneName') }}</label>
        <input
          v-model.trim="localForm.sceneName"
          type="text"
          :placeholder="t('dashboard.sceneNamePlaceholder')"
        />
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.userId') }}</label>
        <select v-model="localForm.userId">
          <option v-if="!accounts.length" disabled value="">
            {{ t('dashboard.noAccountData') }}
          </option>

          <option
            v-for="item in accounts"
            :key="item.userId ?? item.id"
            :value="item.userId ?? item.id"
          >
            {{ item.userId ?? item.id }} - {{ item.userName || item.username || 'Unnamed' }}
          </option>
        </select>
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.chooseProduct') }}</label>
        <select v-model="localForm.productId">
          <option v-if="!products.length" disabled value="">
            {{ t('dashboard.noProductData') }}
          </option>

          <option
            v-for="item in products"
            :key="item.id || item.productId"
            :value="item.id || item.productId"
          >
            {{ (item.id || item.productId) }} - {{ item.productName || item.name || 'Unnamed' }}
          </option>
        </select>
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.buyCount') }}</label>
        <input v-model="localForm.buyCount" type="number" min="1" />
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.consistencyLevel') }}</label>
        <select v-model="localForm.consistencyLevel">
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.performanceSensitivity') }}</label>
        <select v-model="localForm.performanceSensitive">
          <option :value="0">{{ t('dashboard.no') }}</option>
          <option :value="1">{{ t('dashboard.yes') }}</option>
        </select>
      </div>
      

      <div class="form-item">
        <label>{{ t('dashboard.needReserve') }}</label>
        <select v-model="localForm.needReservation">
          <option :value="0">{{ t('dashboard.no') }}</option>
          <option :value="1">{{ t('dashboard.yes') }}</option>
        </select>
      </div>

      <div class="form-item">
        <label>{{ t('dashboard.allowBusinessIntrusion') }}</label>
        <select v-model="localForm.allowBusinessIntrusion">
          <option :value="0">{{ t('dashboard.no') }}</option>
          <option :value="1">{{ t('dashboard.yes') }}</option>
        </select>
      </div>

      <div class="form-item form-item--full">
        <label>{{ t('dashboard.remark') }}</label>
        <textarea v-model="localForm.remark" rows="4"></textarea>
      </div>
    </div>

    <div class="form-actions">
      <button
        class="primary-btn"
        :disabled="loading || submitDisabled"
        @click="handleSubmit"
      >
        {{ loading ? '...' : t('dashboard.execute') }}
      </button>
      <button class="secondary-btn" @click="handleReset">
        {{ t('dashboard.reset') }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
 modelValue: {
    type: Object,
    required: true
  },
  products: {
    type: Array,
    default: () => []
  },
  accounts: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  submitDisabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'submit', 'reset'])

const localForm = reactive({ ...props.modelValue })

watch(
  () => props.modelValue,
  (val) => {
    Object.assign(localForm, val)
  },
  { deep: true }
)

watch(
  localForm,
  (val) => {
    emit('update:modelValue', { ...val })
  },
  { deep: true }
)

function handleSubmit() {
  emit('submit')
}

function handleReset() {
  emit('reset')
}
</script>