<template>
  <ep-form-making v-model="formMaking" :form-templates="formTemplates" />
  <!-- <van-form-making v-model="formMaking" /> -->
</template>

<script setup>
import { reactive, toRefs, onMounted } from 'vue'
import axios from 'axios'

const state = reactive({
  formMaking: { // 表单设计器
    widgetList: [], // 表单数据
    formConfig: {}
  },
  formTemplates: [] // 模板数据
})
const { formMaking, formTemplates } = toRefs(state)

onMounted(async() => {
  axios.get('form-templates.json').then(res => {
    state.formTemplates = res.data
  })
})
</script>
