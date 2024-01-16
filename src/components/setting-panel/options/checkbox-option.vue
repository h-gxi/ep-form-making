<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-checkbox-group
        v-model="fieldConfig.defaultValue"
      >
        <el-checkbox
          v-for="(r, i) in fieldConfig.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{width: '100%'}"
        >
          {{ r.label }}
        </el-checkbox>
      </el-checkbox-group>
    </el-form-item>
    <slot />

    <el-form-item v-if="fieldConfig.horizontal!==undefined" label="水平排列">
      <el-switch v-model="fieldConfig.horizontal" />
    </el-form-item>
    <el-form-item v-if="fieldConfig.styleButton!==undefined" label="按钮样式">
      <el-tooltip effect="light" content="H5表单中不生效" placement="right">
        <el-switch v-model="fieldConfig.styleButton" />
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
