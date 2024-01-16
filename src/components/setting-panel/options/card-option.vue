<template>
  <base-option :id="id" :field-config="fieldConfig" :form-config="formConfig" />
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { fieldConfig, formConfig } = toRefs(props)
</script>
