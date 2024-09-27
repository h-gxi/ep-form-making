<template>
  <van-field
    v-if="h5"
    v-model="fieldModel"
    :is-link="!detail"
    :border="!detail"
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :input-align="item.options.inputAlign==='undefined'?undefined:item.options.inputAlign"
    @click="onShowPicker"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :rules="detail? []:rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <el-time-picker
      ref="fieldRef"
      v-model="fieldModel"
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
  <van-popup v-model:show="showPicker" round position="bottom">
    <van-datetime-picker
      ref="fieldRef"
      v-model="fieldModel"
      type="time"
      :title="item.options.label"
      @confirm="showPicker = false"
      @cancel="showPicker = false"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    />
  </van-popup>
</template>

<script>
import { ref, computed } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MTime',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)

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
      return 'HH:mm:ss'
    })

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled && !props.detail) {
        showPicker.value = true
      }
    }

    return {
      fieldRef,
      showPicker,
      autowidth,
      format,
      onShowPicker,
      ...field(props, emit)
    }
  }
}
</script>

