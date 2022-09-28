<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-checkbox-group
      ref="fieldEditor"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      style="flex-wrap: wrap; align-items: center;"
      :style="{display: item.options.display}"
    >
      <template v-if="item.options.styleButton">
        <el-checkbox-button
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-checkbox-button>
      </template>
      <template v-else>
        <el-checkbox
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-checkbox>
      </template>
    </el-checkbox-group>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MCheckbox',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

