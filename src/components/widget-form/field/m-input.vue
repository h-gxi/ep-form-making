<template>
  <van-field
    v-if="h5"
    v-model="fieldModel"
    type="text"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="designer || item.options && item.options.readonly"
    :placeholder="item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :maxlength="item.options && item.options.maxlength || null"
    :rules="rules"
    autocomplete="off"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input
      ref="fieldEditor"
      v-model="fieldModel"
      type="text"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
    />
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MInput',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

