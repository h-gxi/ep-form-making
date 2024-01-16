<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="defaultValueEdit" label="默认值">
      <el-input v-model="fieldConfig.defaultValue" />
    </el-form-item>

    <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number'" label="长度限制">
      <el-input v-model="fieldConfig.maxlength" placeholder="最大字符长度">
        <template #append>个字符</template>
      </el-input>
    </el-form-item>

    <el-form-item label="行数高度">
      <el-input-number
        v-model="fieldConfig.rows"
        :min="2"
        :max="9"
        controls-position="right"
      />
    </el-form-item>
    <el-form-item v-if="fieldConfig.showWordLimit!==undefined" label="显示字数">
      <el-switch v-model="fieldConfig.showWordLimit" />
    </el-form-item>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { fieldConfig, formConfig } = toRefs(props)

/** 是否显示默认值修改 */
const defaultValueEdit = computed(() => {
  if (fieldConfig.value.defaultValue === undefined) {
    return false
  }
  return true
})
</script>

