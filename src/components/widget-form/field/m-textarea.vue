<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input
      ref="fieldEditor"
      v-model="fieldModel"
      type="textarea"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      :rows="item.options && item.options.rows"
      :show-word-limit="item.options && item.options.showWordLimit"
      :autosize="item.options && item.options.autosize"
    />
  </widget-form-item>
</template>

<script>
import { ref, reactive, watch } from 'vue'

export default {
  name: 'MTextarea',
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
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldModel = ref('')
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
