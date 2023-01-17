<template>
  <van-field
    v-if="h5"
    :ref="fieldRef"
    v-model="fieldModel"
    type="textarea"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="designer || item.options && item.options.readonly"
    :placeholder="item.options && item.options.placeholder"
    :maxlength="item.options && item.options.maxlength || null"
    :rows="item.options && item.options.rows"
    :show-word-limit="item.options && item.options.showWordLimit"
    :autosize="true"
    :rules="rules"
    autocomplete="off"
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
    @change="handleChangeEvent"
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
    <el-input
      :ref="fieldRef"
      v-model="fieldModel"
      type="textarea"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :maxlength="item.options && item.options.maxlength"
      :rows="item.options && item.options.rows"
      :show-word-limit="item.options && item.options.showWordLimit"
      :autosize="item.options && item.options.autosize"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    />
  </widget-form-item>
</template>

<script>
import { ref, computed, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MTextarea',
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
