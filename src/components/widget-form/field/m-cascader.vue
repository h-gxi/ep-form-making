<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-cascader
      ref="fieldEditor"
      v-model="fieldModel"
      style="flex:1"
      :options="item.options.optionItems"
      :props="{expandTrigger: item.options.expandTrigger}"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
    />
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MCascader',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

