<template>
  <designer v-model="formMaking" />
</template>

<script>
import { reactive, toRefs } from 'vue'
export default {
  setup() {
    const state = reactive({
      formMaking: { // 表单设计器
        widgetList: [], // 表单数据
        formConfig: {}
      }
    })

    return { ...toRefs(state) }
  }
}
</script>
