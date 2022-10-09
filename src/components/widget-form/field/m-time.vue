<template>
  <van-field
    v-if="h5"
    v-model="fieldModel"
    is-link
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :rules="rules"
    @click="onShowPicker"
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
    <el-time-picker
      ref="fieldEditor"
      v-model="fieldModel"
      style="display: inline-flex;"
      :style="{width: item.options.autowidth ? '100%': '220px'}"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :format="item.options && item.options.format || 'HH:mm:ss'"
      :value-format="item.options && item.options.valueFormat || 'HH:mm:ss'"
      :editable="item.options && item.options.editable"
    />
  </widget-form-item>
  <van-popup v-model:show="showPicker" position="bottom">
    <van-datetime-picker
      v-model="fieldModel"
      type="time"
      title="选择时间"
      @confirm="showPicker = false"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MTime',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const showPicker = ref(false)
    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled) {
        showPicker.value = true
      }
    }
    return {
      showPicker,
      onShowPicker,
      ...field(props, emit)
    }
  }
}
</script>

