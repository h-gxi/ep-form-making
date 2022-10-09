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
  <van-popup v-model:show="showPicker" position="bottom">
    <van-datetime-picker
      v-model="currentDate"
      type="date"
      title="选择日期"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref } from 'vue'
import props from './props'
import field from './field'
import moment from 'moment'

export default {
  name: 'MDate',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const showPicker = ref(false)
    const currentDate = ref(new Date())

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled) {
        showPicker.value = true
      }
    }
    const onConfirm = (val) => {
      emit('update:modelValue', moment(val).format('YYYY-MM-DD'))
      showPicker.value = false
    }
    return {
      showPicker,
      currentDate,
      onShowPicker,
      onConfirm,
      ...field(props, emit)
    }
  }
}
</script>

