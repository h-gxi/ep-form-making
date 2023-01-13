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
