<template>
  <el-form-item v-if="fieldConfig.name !== undefined && hideOptions('name')" label="唯一标识" prop="name">
    <el-input v-model="fieldConfig.name" :readonly="true" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.label !== undefined && hideOptions('label')" label="标签名称">
    <el-input v-model="fieldConfig.label" maxlength="100" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.placeholder !== undefined && hideOptions('placeholder')" label="占位提示">
    <el-input v-model="fieldConfig.placeholder" maxlength="100" />
  </el-form-item>

  <slot :hide-options="hideOptions" />

  <el-form-item v-if="fieldConfig.readonly !== undefined && hideOptions('readonly')" label="只读">
    <el-switch v-model="fieldConfig.readonly" size="default" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.disabled !== undefined && hideOptions('disabled')" label="禁用">
    <el-switch v-model="fieldConfig.disabled" size="default" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.clearable !== undefined && hideOptions('clearable')" label="一键清空">
    <el-tooltip effect="light" content="H5表单中不生效" placement="right">
      <el-switch v-model="fieldConfig.clearable" size="default" />
    </el-tooltip>
  </el-form-item>

  <el-form-item v-if="fieldConfig.required !== undefined && hideOptions('required')" label="必填字段">
    <el-switch v-model="fieldConfig.required" size="default" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.required !== undefined && hideOptions('requiredMessage')" label="校验提示">
    <el-input v-model="fieldConfig.requiredMessage" :disabled="!fieldConfig.required" maxlength="100" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.workflow !== undefined && hideOptions('workflow')" label="">
    <el-checkbox v-model="fieldConfig.workflow" label="加入审批流程条件使用" />
  </el-form-item>
</template>

<script setup>
import { defineProps, toRefs, inject } from 'vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig } = toRefs(props)
const globalConfig = inject('globalConfig', {})

/** 组件隐藏指定属性 */
const hideOptions = (opt) => {
  const _opts = selected.value.hideOptions || []
  if (_opts.includes(opt)) {
    return false
  }
  return true
}
</script>
