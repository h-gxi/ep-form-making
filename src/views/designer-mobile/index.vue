<template>
  <van-form-making v-model="formMaking" />
</template>

<script setup>
import { reactive, toRefs, onMounted } from 'vue'

const state = reactive({
  formMaking: { // 表单设计器
    widgetList: [], // 表单数据
    formConfig: {}
  },
  formTemplates: [] // 模板数据
})
const { formMaking, formTemplates } = toRefs(state)

onMounted(async() => {
})
</script>
