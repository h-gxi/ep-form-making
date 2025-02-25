<template>
  <el-form-item v-if="!formConfig.useTemplate && selected.type!=='card' && hideOptions('name')" label="组件名称" prop="name">
    <el-tooltip effect="light" content="组件名称必须唯一名称" placement="bottom">
      <el-input v-model="fieldConfig.name" :disabled="globalConfig.nameReadonly" />
    </el-tooltip>
  </el-form-item>

  <el-form-item v-if="hideOptions('width')" label="组件宽度">
    <el-slider
      v-model="fieldConfig.width"
      :style="{padding: '0 5px'}"
      :step="2"
      :marks="{50: ''}"
    />
  </el-form-item>
  <el-form-item v-if="hideOptions('labelPosition')" label="标签位置">
    <el-select v-model="fieldConfig.labelPosition" placeholder="继承">
      <el-option label="继承" value />
      <el-option label="左侧对齐" value="left" />
      <el-option label="右侧对齐" value="right" />
      <el-option label="顶部对齐" value="top" />
    </el-select>
  </el-form-item>
  <el-form-item v-if="hideOptions('inputAlign')" label="输入框位置">
    <el-select v-model="fieldConfig.inputAlign" placeholder="继承">
      <el-option label="继承" value />
      <el-option label="左侧对齐" value="left" />
      <el-option label="右侧对齐" value="right" />
    </el-select>
  </el-form-item>
  <el-form-item v-if="fieldConfig.label!==undefined && hideOptions('label')" label="标签名称">
    <el-input v-model="fieldConfig.label" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.placeholder!==undefined && hideOptions('placeholder')" label="占位提示">
    <el-input v-model="fieldConfig.placeholder" />
  </el-form-item>

  <slot :hide-options="hideOptions" />

  <el-form-item v-if="fieldConfig.readonly!==undefined && hideOptions('readonly')" label="只读">
    <el-switch v-model="fieldConfig.readonly" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.disabled!==undefined && hideOptions('disabled')" label="禁用">
    <el-switch v-model="fieldConfig.disabled" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.isHide!==undefined && hideOptions('isHide')" label="隐藏">
    <el-switch v-model="fieldConfig.isHide" />
  </el-form-item>

  <el-form-item v-if="fieldConfig.clearable!==undefined && hideOptions('clearable')" label="一键清空">
    <el-tooltip effect="light" content="H5表单中不生效" placement="right">
      <el-switch v-model="fieldConfig.clearable" />
    </el-tooltip>
  </el-form-item>

  <el-form-item v-if="fieldConfig.required!==undefined && hideOptions('required')" label="必填字段">
    <el-switch v-model="fieldConfig.required" :disabled="isDisabled" />
    <span v-if="isDisabled" class="label-switch color-g9">(勾选后可作为流程条件)</span>
  </el-form-item>
  <el-form-item v-if="fieldConfig.required!==undefined && hideOptions('requiredMessage')" label="校验提示">
    <el-input v-model="fieldConfig.requiredMessage" :disabled="!fieldConfig.required" />
  </el-form-item>
  <el-form-item v-if="fieldConfig.workflow!==undefined && hideOptions('workflow')" label="">
    <el-checkbox v-model="fieldConfig.workflow" label="加入审批流程条件使用" />
  </el-form-item>
</template>

<script setup>
import { defineProps, toRefs, inject, computed } from 'vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
const globalConfig = inject('globalConfig', {})
const usedConditionIds = inject('usedConditionIds', null)

/** 禁用已使用流程条件项开关 */
const isDisabled = computed(() => {
  if (usedConditionIds && usedConditionIds.includes(selected.value.id)) {
    return true
  }
  return false
})

/** 自定义组件、模板隐藏指定属性 */
const hideOptions = (opt) => {
  const _opts = selected.value.hideOptions || []
  if (_opts.includes(opt)) {
    return false
  }
  return true
}
</script>
