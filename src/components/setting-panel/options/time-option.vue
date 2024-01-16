<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-time-picker
        v-model="fieldConfig.defaultValue"
        :format="fieldConfig.format || 'HH:mm:ss'"
        :value-format="fieldConfig.format || 'HH:mm:ss'"
      />
    </el-form-item>
    <el-form-item v-if="fieldConfig.format!==undefined" label="时间格式">
      <el-input v-model="fieldConfig.format" placeholder="HH:mm:ss" />
    </el-form-item>
    <el-form-item v-if="fieldConfig.autowidth!==undefined" label="拉伸宽度">
      <el-tooltip effect="light" content="H5表单中自动拉伸" placement="right">
        <el-switch v-model="fieldConfig.autowidth" />
      </el-tooltip>
    </el-form-item>
    <el-form-item v-if="fieldConfig.editable!==undefined" label="允许输入">
      <el-tooltip effect="light" content="H5表单中不生效" placement="right">
        <el-switch v-model="fieldConfig.editable" />
      </el-tooltip>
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
