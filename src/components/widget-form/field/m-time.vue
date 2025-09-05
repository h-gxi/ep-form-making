<template>
  <van-field
    v-if="h5"
    v-model="fieldModel"
    :is-link="!isDetail"
    :border="!isDetail"
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="isDetail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :required="item.options && !isDetail && item.options.required"
    :rules="rules"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    @click="onShowPicker"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :list="list"
    :item="item"
    :rules="isDetail? []:rules"
    :index="index"
    :show-message="!isDetail"
  >
    <el-time-picker
      v-if="!isDetail"
      ref="fieldRef"
      v-model="fieldModel"
      style="display: inline-flex;"
      :style="{width: '100%'}"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :format="format"
      :value-format="format"
      :editable="false"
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

    const format = computed(() => {
      if (props.item.options.format) {
        return props.item.options.format
      }
      return 'HH:mm:ss'
    })

    const onShowPicker = () => {
      const { isDetail } = field(props, emit)
      if (!props.item.options.readonly &&
      !props.item.options.disabled && !isDetail.value) {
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
      format,
      onShowPicker,
      onConfirm,
      ...field(props, emit)
    }
  }
}
</script>

