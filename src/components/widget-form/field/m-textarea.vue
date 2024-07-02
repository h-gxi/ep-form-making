<template>
  <van-field
    v-if="h5"
    ref="fieldRef"
    v-model="fieldModel"
    type="textarea"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="detail || designer || item.options && item.options.readonly"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :maxlength="item.options && item.options.maxlength || null"
    :rows="detail ? 1 : item.options && item.options.rows"
    :show-word-limit="item.options && !detail && item.options.showWordLimit"
    :autosize="true"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    autocomplete="off"
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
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
    <el-input
      ref="fieldRef"
      v-model="fieldModel"
      type="textarea"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :maxlength="item.options && item.options.maxlength"
      :rows="item.options && item.options.rows"
      :show-word-limit="item.options && item.options.showWordLimit || true"
      :autosize="item.options && item.options.autosize"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    />
  </widget-form-item>
</template>

<script>
import { ref, computed } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MTextarea',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    return {
      fieldRef,
      ...field(props, emit)
    }
  }
}
</script>
