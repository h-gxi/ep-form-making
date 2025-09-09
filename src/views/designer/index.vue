<template>
  <ep-form-making v-model="formMaking" :used-condition-ids="usedConditionIds" :options="{ permissionShow: true }" />
</template>

<script setup>
import { reactive, toRefs, onMounted } from 'vue'

const state = reactive({
  formMaking: {
    // 表单设计器
    widgetList: [], // 表单数据
    formConfig: {}
  },
  usedConditionIds: []
})
const { formMaking, usedConditionIds } = toRefs(state)

onMounted(() => {})
</script>
