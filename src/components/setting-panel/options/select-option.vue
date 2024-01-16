<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-select
        v-if="fieldConfig.source!=='dynamic'"
        v-model="fieldConfig.defaultValue"
        value-key="value"
        placeholder="请选择默认值"
      >
        <el-option
          v-for="(r, i) in fieldConfig.optionItems"
          :key="i"
          :label="r.label"
          :value="r.value"
        />
      </el-select>
      <el-input v-else v-model="fieldConfig.defaultValue" />
    </el-form-item>

    <el-form-item v-if="fieldConfig.source!==undefined" label="数据来源">
      <el-radio-group v-model="fieldConfig.source">
        <el-radio-button label="dynamic">动态数据</el-radio-button>
        <el-radio-button label="static">静态数据</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <slot />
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
