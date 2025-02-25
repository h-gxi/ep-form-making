<template>
  <ep-form-making v-model="formMaking" />
</template>

<script setup>
import { reactive, toRefs, onMounted } from 'vue'

const state = reactive({
  formMaking: { // 表单设计器
    widgetList: [], // 表单数据
    formConfig: {}
  }
})
const { formMaking } = toRefs(state)

onMounted(() => {
})
</script>
