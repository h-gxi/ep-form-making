<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-date-picker
          v-model="fieldConfig.defaultValue"
          :type="fieldConfig.type || 'datetime'"
          :format="format"
          :value-format="format"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.type!==undefined && hideOptions('type')" label="时间类型">
        <el-select v-model="fieldConfig.type">
          <el-option label="日期(date)" value="date" />
          <el-option label="日期时间(datetime)" value="datetime" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="fieldConfig.format!==undefined && hideOptions('format')" label="时间格式">
        <el-input v-model="fieldConfig.format" :placeholder="formatPlaceholder" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.autowidth!==undefined && hideOptions('autowidth')" label="拉伸宽度">
        <el-tooltip effect="light" content="H5表单中自动拉伸" placement="right">
          <el-switch v-model="fieldConfig.autowidth" size="default" />
        </el-tooltip>
      </el-form-item>
      <el-form-item v-if="fieldConfig.editable!==undefined && hideOptions('editable')" label="允许输入">
        <el-tooltip effect="light" content="H5表单中不生效" placement="right">
          <el-switch v-model="fieldConfig.editable" size="default" />
        </el-tooltip>
      </el-form-item>
    </template>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)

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
