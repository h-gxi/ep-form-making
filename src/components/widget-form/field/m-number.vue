<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input-number
      ref="fieldEditor"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      :step="item.options && item.options.step"
      :precision="item.options && item.options.precision"
      :controls-position="item.options && item.options.controlsPosition"
    />
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MNumber',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

