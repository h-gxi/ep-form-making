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
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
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
    :last-index="lastIndex"
  >
    <el-time-picker
      v-if="!detail"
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
    <div v-else>
      {{ fieldModel }}
    </div>
  </widget-form-item>
  <van-popup v-model:show="showPicker" round position="bottom">
    <van-time-picker
      ref="fieldRef"
      v-model="currentTime"
      :title="item.options.label"
      :columns-type="columnsType"
      @confirm="onConfirm"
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
import moment from 'moment'

export default {
  name: 'MTime',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const currentTime = ref(['12', '00', '00'])
    const columnsType = ['hour', 'minute', 'second']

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

    const onConfirm = ({ selectedValues }) => {
      const time = { hour: selectedValues[0], minute: selectedValues[1], seconds: selectedValues[2] }
      emit('update:modelValue', moment(time).format(format.value))
      showPicker.value = false
    }

    return {
      fieldRef,
      showPicker,
      currentTime,
      columnsType,
      autowidth,
      format,
      onShowPicker,
      onConfirm,
      ...field(props, emit)
    }
  }
}
</script>

