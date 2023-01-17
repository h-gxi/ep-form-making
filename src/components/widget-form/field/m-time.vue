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
      :ref="fieldRef"
      v-model="fieldModel"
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
      v-model="fieldModel"
      type="time"
      title="选择时间"
      @confirm="showPicker = false"
      @cancel="showPicker = false"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    />
  </van-popup>
</template>

<script>
import { ref, computed, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MTime',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const getFormModel = inject('getFormModel', null)

    const format = computed(() => {
      if (props.item.options.format) {
        return props.item.options.format
      }
      return 'HH:mm:ss'
    })

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled) {
        showPicker.value = true
      }
    }

    return {
      fieldRef,
      showPicker,
      format,
      onShowPicker,
      ...field(props, emit),
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

