<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-select
      ref="fieldEditor"
      v-model="fieldModel"
      style="flex:1"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
    >
      <el-option
        v-for="(r, i) in item.options.optionItems"
        :key="i"
        :label="r.label"
        :value="r.value"
      />
    </el-select>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MSelect',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

