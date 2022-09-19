import { ref, reactive, watch } from 'vue'

const init = (props, emit) => {
  const fieldModel = ref(null)
  fieldModel.value = props.item.options && props.item.options.defaultValue

  /** 初始化绑定值 */
  fieldModel.value = props.modelValue || fieldModel.value

  /** 校验规则 */
  const rules = reactive([{
    required: props.item.options.required,
    message: props.item.options.requiredMessage,
    trigger: 'change'
  }])

  /** 更新绑定值 */
  const handleChange = val => {
    emit('update:modelValue', val)
  }
  watch(fieldModel, handleChange)

  return {
    fieldModel,
    rules
  }
}

export default init
