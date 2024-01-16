<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-input v-model="fieldConfig.defaultValue" />
    </el-form-item>
    <slot />
    <el-form-item label="展开方式">
      <el-radio-group v-model="fieldConfig.expandTrigger">
        <el-radio-button label="click">click</el-radio-button>
        <el-radio-button label="hover">hover</el-radio-button>
      </el-radio-group>
    </el-form-item>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
const props = defineProps({
  id: {
    type: String,
    default: ''
  },
  fieldConfig: {
    type: Object,
    default: null
  },
  formConfig: {
    type: Object,
    default: null
  }
})
const { fieldConfig, formConfig } = toRefs(props)

/** 是否显示默认值修改 */
const defaultValueEdit = computed(() => {
  if (fieldConfig.value.defaultValue === undefined) {
    return false
  }
  return true
})
</script>
