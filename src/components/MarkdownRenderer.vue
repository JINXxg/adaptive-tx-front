<template>
  <div class="markdown-renderer" v-html="htmlContent"></div>
</template>

<script setup>
import { ref, watch } from 'vue'
import MarkdownIt from 'markdown-it'

const props = defineProps({
  source: {
    type: String,
    default: ''
  }
})

const headingIdMap = {
  系统简介: 'intro',
  SystemIntroduction: 'intro',
  'System Introduction': 'intro',

  环境准备: 'environment',
  EnvironmentSetup: 'environment',
  'Environment Setup': 'environment',

  安装与部署: 'deploy',
  InstallationDeployment: 'deploy',
  'Installation & Deployment': 'deploy',

  系统配置: 'config',
  SystemConfiguration: 'config',
  'System Configuration': 'config',

  使用流程: 'usage',
  UsageFlow: 'usage',
  'Usage Flow': 'usage',

  注意事项: 'notice',
  Notice: 'notice',
  Notes: 'notice'
}

function normalizeHeadingText(tokens, idx) {
  const next = tokens[idx + 1]
  if (!next || next.type !== 'inline') return ''
  return next.content || ''
}

function resolveHeadingId(text) {
  const compact = text.replace(/\s+/g, '')
  return headingIdMap[text] || headingIdMap[compact] || ''
}

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true
})

md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const text = normalizeHeadingText(tokens, idx)
  const id = resolveHeadingId(text)

  if (id) {
    tokens[idx].attrSet('id', id)
  }

  return self.renderToken(tokens, idx, options)
}

const htmlContent = ref('')

watch(
  () => props.source,
  (val) => {
    htmlContent.value = md.render(val || '')
  },
  { immediate: true }
)
</script>

<style scoped>
.markdown-renderer {
  font-family: var(--font-body);
  line-height: 1.8;
  color: #14213d;
}

.markdown-renderer :deep(h1) {
  margin: 56px 0 22px;
  font-size: 36px;
  line-height: 1.25;
  color: #071833;
}

.markdown-renderer :deep(h1:first-child) {
  margin-top: 0;
}

.markdown-renderer :deep(h2) {
  margin: 36px 0 18px;
  font-size: 26px;
  color: #071833;
}

.markdown-renderer :deep(h3) {
  margin: 28px 0 14px;
  font-size: 21px;
  color: #071833;
}

.markdown-renderer :deep(p) {
  margin: 12px 0;
  font-size: 16px;
  color: #60708a;
}

.markdown-renderer :deep(strong) {
  color: #071833;
  font-weight: 800;
}

.markdown-renderer :deep(ul),
.markdown-renderer :deep(ol) {
  margin: 12px 0 20px 24px;
  color: #60708a;
}

.markdown-renderer :deep(li) {
  margin: 8px 0;
}

.markdown-renderer :deep(pre) {
  margin: 22px 0;
  padding: 20px 22px;
  overflow-x: auto;
  border-radius: 18px;
  background: #071833;
  color: #e8fff8;
  font-size: 14px;
  line-height: 1.7;
}

.markdown-renderer :deep(code) {
  font-family: Consolas, Monaco, 'Courier New', monospace;
}

.markdown-renderer :deep(p code),
.markdown-renderer :deep(li code) {
  padding: 2px 7px;
  border-radius: 8px;
  background: rgba(20, 161, 132, 0.1);
  color: #087b6b;
  font-size: 14px;
}

.markdown-renderer :deep(hr) {
  margin: 42px 0;
  border: none;
  border-top: 1px solid rgba(7, 24, 51, 0.08);
}
</style>