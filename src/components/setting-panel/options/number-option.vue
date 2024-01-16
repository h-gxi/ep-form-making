<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-input-number
        v-model="fieldConfig.defaultValue"
        :min="fieldConfig.min"
        :max="fieldConfig.max"
        :precision="fieldConfig.precision"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item label="精度">
      <el-input-number
        v-model="fieldConfig.precision"
        :min="0"
        :max="9"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item label="步长">
      <el-input-number
        v-model="fieldConfig.step"
        :min="0"
        :max="999999999"
        :precision="fieldConfig.precision"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item label="最小值">
      <el-input-number
        v-model="fieldConfig.min"
        :min="0"
        :max="fieldConfig.max"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item label="最大值">
      <el-input-number
        v-model="fieldConfig.max"
        :min="fieldConfig.min"
        :max="999999999"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item label="按钮位置">
      <el-radio-group v-model="fieldConfig.controlsPosition">
        <el-radio-button label="">default</el-radio-button>
        <el-tooltip effect="light" content="H5表单中不生效" placement="bottom-start">
          <el-radio-button label="right">right</el-radio-button>
        </el-tooltip>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="圆角风格">
      <el-tooltip effect="light" content="仅H5表单中生效" placement="right">
        <el-switch v-model="fieldConfig.themeRound" />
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
