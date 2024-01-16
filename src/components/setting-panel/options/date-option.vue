<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-date-picker
        v-model="fieldConfig.defaultValue"
        :type="fieldConfig.type || 'datetime'"
        :format="format"
        :value-format="format"
      />
    </el-form-item>
    <el-form-item label="时间类型">
      <el-select v-model="fieldConfig.type">
        <el-option label="日期(date)" value="date" />
        <el-option label="日期时间(datetime)" value="datetime" />
      </el-select>
    </el-form-item>
    <el-form-item v-if="fieldConfig.format!==undefined" label="时间格式">
      <el-input v-model="fieldConfig.format" :placeholder="formatPlaceholder" />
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

const format = computed(() => {
  if (fieldConfig.value.format) {
    return fieldConfig.value.format
  }
  if (fieldConfig.value.type === 'datetime') {
    return 'YYYY-MM-DD HH:mm:ss'
  }
  return 'YYYY-MM-DD'
})
const formatPlaceholder = computed(() => {
  if (fieldConfig.value.type === 'date') {
    return 'YYYY-MM-DD'
  }
  return 'YYYY-MM-DD HH:mm:ss'
})
</script>
