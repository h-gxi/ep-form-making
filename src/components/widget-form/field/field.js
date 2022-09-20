import { ref, reactive, watch } from 'vue'

const init = (props, emit) => {
  const fieldModel = ref(null)

  /** 更新绑定值 */
  const handleChange = val => {
    /** notFormItem非表单项字段不提交后台 */
    if (!props.item.notFormItem) {
      emit('update:modelValue', val)
    }
  }
  watch(fieldModel, handleChange)

  /** 初始化绑定值 */
  fieldModel.value = props.item.options && props.item.options.defaultValue
  fieldModel.value = props.modelValue || fieldModel.value

  /** 校验规则 */
  const rules = reactive([{
    required: props.item.options.required,
    message: props.item.options.requiredMessage,
    trigger: 'change'
  }])

  return {
    fieldModel,
    rules
  }
}

export default init
