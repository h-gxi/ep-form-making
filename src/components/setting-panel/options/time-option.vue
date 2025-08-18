<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-time-picker
          v-model="fieldConfig.defaultValue"
          :format="fieldConfig.format || 'HH:mm:ss'"
          :value-format="fieldConfig.format || 'HH:mm:ss'"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.format!==undefined && hideOptions('format')" label="时间格式">
        <el-input v-model="fieldConfig.format" placeholder="HH:mm:ss" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.autowidth!==undefined && hideOptions('autowidth')" label="拉伸宽度">
        <el-tooltip effect="light" content="H5表单中自动拉伸" placement="right">
          <el-switch v-model="fieldConfig.autowidth" size="default" />
        </el-tooltip>
      </el-form-item>
      <el-form-item v-if="fieldConfig.editable!==undefined && hideOptions('editable')" label="允许输入">
        <el-tooltip effect="light" content="H5表单中不生效" placement="right">
          <el-switch v-model="fieldConfig.editable" size="default" />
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
