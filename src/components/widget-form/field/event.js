/**
 * 表单组件事件处理
 */
export default (events, getFormModel, rules) => {
  const { onChange, onFocus, onBlur, onValidate } = events

  if (onValidate) {
    const customFn = (rule, value, callback) => {
      const validateFn = new Function('rule', 'value', 'callback', onValidate)
      return validateFn(rule, value, callback)
    }
    rules.push({
      validator: customFn,
      trigger: ['blur', 'change']
    })
  }

  const handleChangeEvent = async(val, oldVal) => {
    if (onChange) {
      const data = await getFormModel()
      const changeFn = new Function('value', 'oldValue', 'formData', onChange)
      changeFn(val, oldVal, data)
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

  return {
    handleChangeEvent,
    handleBlurEvent,
    handleFocusEvent
  }
}
