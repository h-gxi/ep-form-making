<template>
  <el-form-item v-if="!formConfig.useTemplate && !fieldConfig.isReadonly" label="组件名称" prop="name">
    <el-tooltip effect="light" content="组件名称必须唯一名称" placement="bottom">
      <el-input v-model="fieldConfig.name" :disabled="nameReadonly" />
    </el-tooltip>
  </el-form-item>

  <el-form-item v-if="formConfig.flex" label="组件宽度">
    <el-slider
      v-model="fieldConfig.width"
      :style="{padding: '0 5px'}"
      :step="2"
      :marks="{50: ''}"
    />
  </el-form-item>
  <el-form-item v-if="fieldConfig.label!==undefined" label="标签名称">
    <el-input v-model="fieldConfig.label" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.placeholder!==undefined && fieldConfig.type!=='number'" label="占位提示">
    <el-input v-model="fieldConfig.placeholder" />
  </el-form-item>

  <slot />

  <el-form-item v-if="fieldConfig.readonly!==undefined" label="只读">
    <el-switch v-model="fieldConfig.readonly" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.disabled!==undefined" label="禁用">
    <el-switch v-model="fieldConfig.disabled" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.clearable!==undefined" label="一键清空">
    <el-tooltip effect="light" content="H5表单中不生效" placement="right">
      <el-switch v-model="fieldConfig.clearable" />
    </el-tooltip>
  </el-form-item>

  <el-form-item v-if="fieldConfig.required!==undefined" label="必填字段">
    <el-switch v-model="fieldConfig.required" :disabled="requiredEdit || isDisabled" />
    <span v-if="isDisabled" class="label-switch color-g9">(勾选后可作为流程条件)</span>
  </el-form-item>
  <el-form-item v-if="fieldConfig.required!==undefined" label="校验提示">
    <el-input v-model="fieldConfig.requiredMessage" :disabled="!fieldConfig.required" />
  </el-form-item>
</template>

<script setup>
import { defineProps, toRefs, inject, computed } from 'vue'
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
const nameReadonly = inject('nameReadonly', false)
const usedConditionIds = inject('usedConditionIds', null)

/** 禁用已使用流程条件项开关 */
const isDisabled = computed(() => {
  if (usedConditionIds && usedConditionIds.includes(props.id)) {
    return true
  }
  return false
})

/** 是否可修改必选字段 */
const requiredEdit = computed(() => {
  if (formConfig.value.useTemplate) {
    return true
  }
  if (fieldConfig.value.isReadonly) {
    return true
  }
  return false
})
</script>
