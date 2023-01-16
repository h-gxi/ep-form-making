
export default (events, getFormModel) => {
  const { onChange, onFocus, onBlur } = events

  const handleChangeEvent = async(val, oldVal) => {
    if (onChange) {
      const data = await getFormModel()
      console.log('data :>> ', data)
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
