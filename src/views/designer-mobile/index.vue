<template>
  <van-form-making v-model="formMaking" />
</template>

<script setup>
import { reactive, toRefs, onMounted } from 'vue'

const state = reactive({
  formMaking: { // 表单设计器
    widgetList: [{
      id: 'input50520',
      type: 'input',
      name: '输入框',
      icon: 'input-field',
      options: {
        name: '',
        label: '',
        width: 100,
        defaultValue: '',
        type: 'text',
        min: 0,
        max: 9,
        maxlength: '100',
        placeholder: '请输入',
        append: '',
        disabled: false,
        readonly: false,
        clearable: false,
        required: true,
        requiredMessage: '不能为空！'
      },
      events: {
        onChange: '',
        onFocus: '',
        onBlur: '',
        onValidate: ''
      }
    }], // 表单数据
    formConfig: {
      size: 'default',
      labelWidth: 263,
      labelPosition: 'top',
      inputPosition: 'left',
      flex: true,
      paddingLeft: 8,
      paddingRight: 8,
      useTemplate: 0,
      editable: 0
    }
  }
})
const { formMaking, formTemplates } = toRefs(state)

onMounted(async() => {
})
</script>
