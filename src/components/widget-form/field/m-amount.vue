<template>
  <van-field
    v-if="h5"
    v-show="designer || item.options && !item.options.hidden"
    ref="fieldRef"
    v-model="fieldModel"
    type="number"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :readonly="detail || designer || item.options && item.options.readonly"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    autocomplete="off"
    @update:model-value="handleInput"
    @blur="handleBlurEvent(fieldModel)"
  />
  <widget-form-item
    v-else
    v-show="designer || item.options && !item.options.hidden"
    :designer="designer"
    :rules="detail? []:rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <el-input
      ref="fieldRef"
      :key="item.options.type"
      v-model="fieldModel"
      type="text"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      @input="handleInput"
      @blur="handleBlurEvent(fieldModel)"
    />
  </widget-form-item>
</template>

<script>
import { ref, reactive, computed, watch } from 'vue'
import props from './props'

export default {
  name: 'MAmount',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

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

    const rules = reactive([{
      required: !props.item.options.hidden && !props.item.options.readonly && props.item.options.required,
      message: props.h5 ? '' : props.item.options.requiredMessage,
      trigger: 'change'
    }])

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

    let timeout

    const handleInput = (value) => {
      // 基础过滤：允许数字、负号、单个小数点
      // value.replace(/[^-\d.]/g, '')
      //   .replace(/(\..*)\./g, '$1') // 禁止多个小数点
      //   .replace(/(^-+)|(-+)/g, '$1') // 负号只能在开头

      let filtered = value.replace(/[^\d.]/g, '') // 只允许数字和小数点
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

      // 关联大写金额组件时，自动转大写金额输出
      if (props.item.options.selectUpperSumName) {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
          if (filtered) {
            const num = amountToChinese(filtered)
            // eslint-disable-next-line vue/no-mutating-props
            props.formData[props.item.options.selectUpperSumName] = num
          } else {
            // eslint-disable-next-line vue/no-mutating-props
            props.formData[props.item.options.selectUpperSumName] = ''
          }
        }, 300)
      }
    }

    /** 大写金额转换 */
    function amountToChinese(amount) {
      const cnNums = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
      const cnIntRadice = ['', '拾', '佰', '仟']
      const cnIntUnits = ['', '万', '亿', '兆']
      const cnDecUnits = ['角', '分']
      const cnInteger = '整'
      const cnIntLast = '元'
      const maxNum = props.item.options.max || 999999999999999.99 // 最大金额限制
      let integerNum
      let decimalNum
      let chineseStr = ''
      let parts

      if (typeof amount !== 'string') {
        amount = amount.toString()
      }

      if (amount === '') { return '' }

      // 处理负数
      let isNegative = false
      if (amount.startsWith('-')) {
        isNegative = true
        amount = amount.slice(1)
      }

      // 拆分整数和小数部分
      if (amount.indexOf('.') === -1) {
        integerNum = amount
        decimalNum = ''
      } else {
        parts = amount.split('.')
        integerNum = parts[0]
        decimalNum = parts[1].substr(0, 2) // 只保留两位小数
      }

      if (integerNum > maxNum) {
        return ''
      }

      // 处理整数部分
      if (parseInt(integerNum, 10) > 0) {
        let zeroCount = 0
        const IntLen = integerNum.length
        for (let i = 0; i < IntLen; i++) {
          const n = integerNum.substr(i, 1)
          const p = IntLen - i - 1
          const q = Math.floor(p / 4)
          const m = p % 4
          if (n === '0') {
            zeroCount++
          } else {
            if (zeroCount > 0) {
              chineseStr += cnNums[0]
            }
            zeroCount = 0
            chineseStr += cnNums[parseInt(n)] + cnIntRadice[m]
          }
          if (m === 0 && zeroCount < 4) {
            chineseStr += cnIntUnits[q]
          }
        }
        chineseStr += cnIntLast
      }

      // 处理小数部分
      if (decimalNum !== '') {
        const decLen = decimalNum.length
        for (let i = 0; i < decLen; i++) {
          const n = decimalNum.substr(i, 1)
          if (n !== '0') {
            chineseStr += cnNums[Number(n)] + cnDecUnits[i]
          }
        }
      }

      // 处理零元整的情况
      if (chineseStr === '') {
        chineseStr += cnNums[0] + cnIntLast + cnInteger
      } else if (decimalNum === '') {
        chineseStr += cnInteger
      }

      // 处理负数
      if (isNegative) {
        chineseStr = '负' + chineseStr
      }

      return chineseStr
    }

    return {
      fieldRef,
      fieldModel,
      rules,
      handleInput,
      handleBlurEvent
    }
  }
}
</script>

