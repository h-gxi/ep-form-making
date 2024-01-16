<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <el-form-item v-if="fieldConfig.defaultValue!==undefined" label="默认值">
      <el-input v-model="fieldConfig.defaultValue" />
    </el-form-item>

    <el-form-item label="文字大小">
      <el-input v-model="fieldConfig.size" placeholder="14px" />
    </el-form-item>
    <el-form-item label="文字颜色">
      <el-input v-model="fieldConfig.color" placeholder="#303133" />
    </el-form-item>
    <el-form-item label="左边距">
      <el-input v-model="fieldConfig.left" placeholder="5px" />
    </el-form-item>
    <el-form-item label="右边距">
      <el-input v-model="fieldConfig.right" placeholder="5px" />
    </el-form-item>
    <el-form-item label="上边距">
      <el-input v-model="fieldConfig.top" placeholder="5px" />
    </el-form-item>
    <el-form-item label="下边距">
      <el-input v-model="fieldConfig.bottom" placeholder="18px" />
    </el-form-item>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>
