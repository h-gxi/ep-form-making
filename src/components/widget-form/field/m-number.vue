<template>
  <van-field
    v-if="h5"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :rules="rules"
    autocomplete="off"
  >
    <template #input>
      <van-stepper
        :ref="fieldRef"
        v-model="fieldModel"
        :disabled="item.options && item.options.disabled"
        :disable-plus="designer || item.options && item.options.readonly"
        :disable-minus="designer || item.options && item.options.readonly"
        :disable-input="designer || item.options && item.options.readonly || item.options.themeRound"
        :placeholder="item.options && item.options.placeholder"
        :min="item.options && item.options.min"
        :max="item.options && item.options.max"
        :step="item.options && item.options.step"
        :decimal-length="item.options && item.options.precision"
        :integer="item.options && item.options.precision===0"
        :theme="item.options && item.options.themeRound ? 'round':''"
      />
    </template>
  </van-field>
  <widget-form-item
    v-else
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input-number
      :ref="fieldRef"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      :step="item.options && item.options.step"
      :precision="item.options && item.options.precision"
      :controls-position="item.options && item.options.controlsPosition"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    />
  </widget-form-item>
</template>

<script>
import { computed, ref, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MNumber',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const getFormModel = inject('getFormModel', null)

    return {
      fieldRef,
      ...field(props, emit),
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

