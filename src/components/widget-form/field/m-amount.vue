<template>
  <van-field
    v-if="h5"
    v-show="designer || (item.options && !item.options.hidden)"
    v-model="fieldModel"
    type="number"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :readonly="isDetail || designer || (item.options && item.options.readonly)"
    :placeholder="isDetail ? '' : item.options && item.options.placeholder"
    :required="item.options && !isDetail && item.options.required"
    :rules="rules"
    :border="!isDetail"
    :label-width="item.options?.labelPosition === 'top' ? '100%' : undefined"
    :label-align="(item.options && item.options.labelPosition) || undefined"
    :input-align="(item.options && item.options.inputAlign) || undefined"
    autocomplete="off"
    @update:model-value="handleInput"
    @blur="handleBlurEvent(fieldModel)"
  />
  <widget-form-item
    v-else
    v-show="designer || (item.options && !item.options.hidden)"
    :designer="designer"
    :widget-list="widgetList"
    :item="item"
    :rules="isDetail ? [] : rules"
    :index="index"
    :show-message="!isDetail"
  >
    <el-input
      v-if="!isDetail"
      :key="item.options.type"
      v-model="fieldModel"
      type="text"
      :readonly="designer || (item.options && item.options.readonly)"
      :placeholder="item.options && item.options.placeholder"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      @input="handleInput"
      @blur="handleBlurEvent(fieldModel)"
    />
    <div v-else>
      {{ fieldModel }}
    </div>
  </widget-form-item>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import props from './props'

export default {
  name: 'MAmount',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldModel = computed({
      get() {
        return props.modelValue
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

    /** 组件权限 */
    const isDetail = computed(() => {
      if (props.detail) {
        return true
      }
      return props.item.permission > 0
    })

    const rules = reactive([
      {
        required: !props.item.options.hidden && !props.item.options.readonly && props.item.options.required,
        message: props.h5 ? '' : props.item.options.requiredMessage,
        trigger: 'change'
      }
    ])

    /** 当number类型时限制输入大小范围 */
    const handleBlurEvent = (value) => {
      const limitMin = props.item.options.min || 0
      const limitMax = props.item.options.max || 9
      if (value > limitMax) {
        emit('update:modelValue', limitMax)
      }
      if (value < limitMin) {
        emit('update:modelValue', limitMin)
      }

      // 省略末尾的0
      if (props.item.options.omitEndZero && String(value).indexOf('.') !== -1) {
        const filtered = String(value).replace(/\.?0*$/, '')
        if (filtered !== String(value)) {
          emit('update:modelValue', filtered)
        }
      }
    }

    const handleInput = (value) => {
      // 基础过滤：允许数字、负号、单个小数点
      // value.replace(/[^-\d.]/g, '')
      //   .replace(/(\..*)\./g, '$1') // 禁止多个小数点
      //   .replace(/(^-+)|(-+)/g, '$1') // 负号只能在开头

      let filtered = value
        .replace(/[^\d.]/g, '') // 只允许数字和小数点
        .replace(/^0+(\d)/, '$1') // 禁止0开头
        .replace(/(\..*)\./g, '$1') // 禁止多个小数点

      // 保留小数位数处理
      if (props.item.options.decimalPlaces === 2) {
        filtered = filtered.replace(/(\.\d{2})\d+/g, '$1')
      } else {
        filtered = filtered.replace(/(\.\d)\d+/g, '$1')
      }

      if (filtered !== value) {
        emit('update:modelValue', filtered)
      }
    }

    return {
      fieldModel,
      isDetail,
      rules,
      handleInput,
      handleBlurEvent
    }
  }
}
</script>
