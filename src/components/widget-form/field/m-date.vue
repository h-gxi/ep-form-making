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
      :style="{width: item.options.autowidth ? '100%': '220px'}"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :format="format"
      :value-format="format"
      :editable="item.options && item.options.editable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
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
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    />
  </van-popup>
</template>

<script>
import { computed, ref, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'
import moment from 'moment'

export default {
  name: 'MDate',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const currentDate = ref(new Date())
    const getFormModel = inject('getFormModel', null)

    const type = computed(() => props.item.options.type || 'datetime')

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
      format,
      onShowPicker,
      onConfirm,
      ...field(props, emit),
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

