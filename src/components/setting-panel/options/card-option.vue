<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <span>请假组件</span>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>
