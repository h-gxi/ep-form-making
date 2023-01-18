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
    :rules="rules"
    @click="onShowPicker"
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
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
      :ref="fieldRef"
      v-model="fieldModel"
      :type="type"
      style="display: inline-flex;"
      :style="{width: autowidth ? '100%': '220px'}"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :format="format"
      :value-format="format"
      :editable="item.options && item.options.editable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    />
  </widget-form-item>
  <van-popup v-model:show="showPicker" position="bottom">
    <van-datetime-picker
      :ref="fieldRef"
      v-model="currentDate"
      :type="type"
      title="选择日期"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { computed, ref } from 'vue'
import props from './props'
import field from './field'
import moment from 'moment'

export default {
  name: 'MDate',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const currentDate = ref(new Date())

    const type = computed(() => props.item.options.type || 'datetime')
    const autowidth = computed(() => {
      if (props.item.options.autowidth === undefined) {
        return true // 默认自动拉伸
      }
      return props.item.options.autowidth
    })

    const format = computed(() => {
      if (props.item.options.format) {
        return props.item.options.format
      }
      if (props.item.options.type === 'datetime') {
        return 'YYYY-MM-DD HH:mm:ss'
      }
      return 'YYYY-MM-DD'
    })

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled) {
        showPicker.value = true
      }
    }
    const onConfirm = (val) => {
      emit('update:modelValue', moment(val).format(format.value))
      showPicker.value = false
    }
    return {
      fieldRef,
      showPicker,
      currentDate,
      type,
      autowidth,
      format,
      onShowPicker,
      onConfirm,
      ...field(props, emit)
    }
  }
}
</script>

