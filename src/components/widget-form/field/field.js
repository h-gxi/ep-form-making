import { ref, reactive, computed, watch } from 'vue'

const init = (props, emit) => {
  const fieldModel = ref(null)

  /** 默认值 */
  const defaultValue = computed(() => props.item.options && props.item.options.defaultValue)
  const modelValue = computed(() => props.modelValue)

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
    fieldModel.value = val
  })

  /** 更新绑定值 */
  watch(modelValue, (val) => {
    fieldModel.value = val
  })

  /** 初始化绑定值 */
  fieldModel.value = modelValue.value || defaultValue.value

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
