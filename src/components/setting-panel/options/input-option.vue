<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="!formConfig.useTemplate" label="输入类型">
      <el-select v-model="fieldConfig.type" @change="inputTypeChange">
        <el-option label="文本(text)" value="text" />
        <el-option label="数字(number)" value="number" />
      </el-select>
    </el-form-item>
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-input-number
        v-if="fieldConfig.type==='number'"
        v-model="inputNumberValue"
        :min="fieldConfig.min"
        :max="fieldConfig.max"
      />
      <el-input
        v-else-if="fieldConfig.type==='text'"
        v-model="fieldConfig.defaultValue"
        type="text"
        :maxlength="fieldConfig.maxlength"
      />
      <el-input v-else v-model="fieldConfig.defaultValue" />
    </el-form-item>

    <el-form-item v-if="fieldConfig.append!==undefined" label="后置内容">
      <el-input v-model="fieldConfig.append" placeholder="请输入后置显示文字" />
    </el-form-item>

    <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number'" label="长度限制">
      <el-input v-model="fieldConfig.maxlength" placeholder="最大字符长度">
        <template #append>个字符</template>
      </el-input>
    </el-form-item>

    <el-form-item v-if="fieldConfig.type==='number'" label="最小值">
      <el-input-number
        v-model="fieldConfig.min"
        :min="0"
        :max="fieldConfig.max"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item v-if="fieldConfig.type==='number'" label="最大值">
      <el-input-number
        v-model="fieldConfig.max"
        :min="fieldConfig.min"
        :max="999999999"
        controls-position="right"
      />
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
/** input文本框类型切换 */
const inputTypeChange = (val) => {
  if (val === 'number') {
    fieldConfig.value.defaultValue = '0'
    fieldConfig.value.placeholder = ''
  } else {
    fieldConfig.value.defaultValue = ''
  }
}
/** input number类型时值转String类型 */
const inputNumberValue = computed({
  get() {
    return Number(fieldConfig.value.defaultValue)
  },
  set(val) {
    fieldConfig.value.defaultValue = String(val)
  }
})
/** 是否显示默认值修改 */
const defaultValueEdit = computed(() => {
  if (fieldConfig.value.defaultValue === undefined) {
    return false
  }
  return true
})
</script>
