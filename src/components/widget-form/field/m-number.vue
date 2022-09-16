<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input-number
      ref="fieldEditor"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      :step="item.options && item.options.step"
      :precision="item.options && item.options.precision"
      :controls-position="item.options && item.options.controlsPosition"
    />
  </widget-form-item>
</template>

<script>
import { ref, reactive, watch } from 'vue'

export default {
  name: 'MNumber',
  props: {
    item: {
      type: Object,
      default: null
    },
    index: {
      type: Number,
      default: 0
    },
    selected: {
      type: Boolean,
      default: false
    },
    designer: {
      type: Boolean,
      default: false
    },
    modelValue: {
      type: [String, Number],
      default: ''
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldModel = ref(0)
    fieldModel.value = props.item.options && props.item.options.defaultValue

    /** 初始化绑定值 */
    fieldModel.value = props.modelValue || fieldModel.value

    /** 校验规则 */
    const rules = reactive([{
      required: props.item.options.required,
      message: props.item.options.requiredMessage,
      trigger: 'change'
    }])

    const handleChange = val => {
      emit('update:modelValue', val)
    }

    watch(fieldModel, handleChange)

    return { fieldModel, rules }
  }
}
</script>

