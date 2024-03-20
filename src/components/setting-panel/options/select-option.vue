<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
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

      <el-form-item v-if="fieldConfig.source!==undefined && hideOptions('source')" label="数据来源">
        <el-radio-group v-model="fieldConfig.source">
          <el-radio-button label="dynamic" value="dynamic">动态数据</el-radio-button>
          <el-radio-button label="static" value="static">静态数据</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <slot />
    </template>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>
