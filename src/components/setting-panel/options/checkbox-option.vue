<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-checkbox-group
          v-model="fieldConfig.defaultValue"
        >
          <el-checkbox
            v-for="(r, i) in fieldConfig.optionItems"
            :key="i"
            :label="r.value"
            :value="r.value"
            :disabled="r.disabled"
            :style="{width: '100%'}"
          >
            {{ r.label }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <slot />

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
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>
