<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <option-items
        v-if="fieldConfig.optionItems!==undefined && fieldConfig.source!=='dynamic'"
        :selected="selected"
        :field-config="fieldConfig"
        :form-config="formConfig"
        multiple
      />

      <el-form-item v-if="fieldConfig.horizontal!==undefined && hideOptions('horizontal')" label="水平排列">
        <el-switch v-model="fieldConfig.horizontal" size="default" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.styleButton!==undefined && hideOptions('styleButton')" label="按钮样式">
        <el-tooltip effect="light" content="H5表单中不生效" placement="right">
          <el-switch v-model="fieldConfig.styleButton" size="default" />
        </el-tooltip>
      </el-form-item>
    </template>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import optionItems from '../option-items.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>
