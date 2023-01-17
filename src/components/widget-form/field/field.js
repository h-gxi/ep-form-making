import { ref, reactive, computed, watch } from 'vue'

const init = (props, emit) => {
  /** 默认值 */
  const defaultValue = computed(() => props.item.options.defaultValue)

  /** 字段值 */
  const fieldModel = computed({
    get() {
      return props.modelValue || defaultValue.value
    },
    set(val) {
      /** notFormItem非表单项字段不提交后台
       * designer 设计器中禁止修改
       */
      if (!props.designer && !props.item.notFormItem) {
        emit('update:modelValue', val)
      }
    }
  })

  /** 更新默认值，初始化默认值 */
  watch(defaultValue, (val) => {
    fieldModel.value = val
  }, { immediate: true })

  /** 校验规则 */
  let rules = reactive([{
    required: props.item.options.required,
    message: props.item.options.requiredMessage,
    trigger: 'change'
  }])

  /**
   * 表单组件事件处理
   */
  const events = computed(() => props.item.events)
  const { onChange, onFocus, onBlur, onValidate } = events.value

  if (onValidate) {
    const customFn = (rule, value, callback) => {
      const validateFn = new Function('rule', 'value', 'callback', 'formData', onValidate)
      return validateFn(rule, value, callback, props.formData)
    }
    rules.push({
      validator: customFn,
      trigger: ['blur', 'change']
    })
  }

  const handleChangeEvent = (val, oldVal) => {
    if (onChange) {
      const changeFn = new Function('value', 'oldValue', 'formData', onChange)
      changeFn(val, oldVal, props.formData)
    }
  }
  const handleBlurEvent = (event) => {
    if (onFocus) {
      const blurFn = new Function('event', onFocus)
      blurFn(event)
    }
  }
  const handleFocusEvent = (event) => {
    if (onBlur) {
      const focusFn = new Function('event', onBlur)
      focusFn(event)
    }
  }

  /**
   * 设计器中取消表单验证
   */
  if (props.designer) {
    rules = reactive([])
  }

  return {
    fieldModel,
    rules,
    handleChangeEvent,
    handleBlurEvent,
    handleFocusEvent
  }
}

export default init
