<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-input v-model="fieldConfig.defaultValue" />
      </el-form-item>
      <slot />
      <el-form-item v-if="fieldConfig.expandTrigger!==undefined && hideOptions('expandTrigger')" label="展开方式">
        <el-radio-group v-model="fieldConfig.expandTrigger">
          <el-radio-button label="click" value="click">click</el-radio-button>
          <el-radio-button label="hover" value="hover">hover</el-radio-button>
        </el-radio-group>
      </el-form-item>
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
