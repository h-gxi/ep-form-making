<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-date-picker
      ref="fieldEditor"
      v-model="fieldModel"
      type="date"
      style="display: inline-flex;"
      :style="{width: item.options.autowidth ? '100%': '220px'}"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :format="item.options && item.options.format || 'YYYY-MM-DD'"
      :value-format="item.options && item.options.valueFormat || 'YYYY-MM-DD'"
      :editable="item.options && item.options.editable"
    />
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MDate',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

