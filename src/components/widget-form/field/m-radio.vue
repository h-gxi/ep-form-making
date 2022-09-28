<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-radio-group
      ref="fieldEditor"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      :style="{display: item.options.display}"
    >
      <template v-if="item.options.styleButton">
        <el-radio-button
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-radio-button>
      </template>
      <template v-else>
        <el-radio
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-radio>
      </template>
    </el-radio-group>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MRadio',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

