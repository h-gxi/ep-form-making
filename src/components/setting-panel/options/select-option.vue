<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.source!==undefined && hideOptions('source')" label="数据来源">
        <el-radio-group v-model="fieldConfig.source" class="ep-setting-panel-container__radio-group">
          <el-radio-button label="dynamic" value="dynamic">动态数据</el-radio-button>
          <el-radio-button label="static" value="static">静态数据</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <option-items
        v-if="fieldConfig.optionItems!==undefined && fieldConfig.source!=='dynamic'"
        :selected="selected"
        :field-config="fieldConfig"
        :form-config="formConfig"
      />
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
