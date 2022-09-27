import { ref, reactive, computed, watch } from 'vue'

const init = (props, emit) => {
  const fieldModel = ref(null)

  /** 默认值 */
  const defaultValue = computed(() => props.item.options && props.item.options.defaultValue)

  /** 更新绑定值 */
  const handleChange = val => {
    /** notFormItem非表单项字段不提交后台 */
    if (!props.item.notFormItem) {
      emit('update:modelValue', val)
    }
  }
  watch(fieldModel, handleChange)

  /** 更新默认值 */
  watch(defaultValue, (val) => {
    console.log(val)
    fieldModel.value = props.modelValue.value || defaultValue.value
  })

  /** 初始化绑定值 */
  fieldModel.value = props.modelValue.value || defaultValue.value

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
