<template>
  <van-field
    v-if="h5"
    v-show="designer || item.options && !item.options.hidden"
    ref="fieldRef"
    v-model="fieldModel"
    type="text"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :readonly="detail || designer || item.options && item.options.readonly"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :maxlength="item.options && item.options.maxlength || undefined"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    autocomplete="off"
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
    :last-index="lastIndex"
  >
    <el-input
      v-if="!detail"
      ref="fieldRef"
      v-model="fieldModel"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :maxlength="item.options && item.options.maxlength"
    />
    <div v-else>
      {{ fieldModel }}
    </div>
  </widget-form-item>
</template>

<script>
import { ref, computed, watch } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MUpperamount',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    let timeout
    watch(() => props.formData, data => {
      const { selectSumName } = props.item.options
      if (selectSumName) {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
          if (data[selectSumName]) {
            const num = amountToChinese(data[selectSumName])
            emit('update:modelValue', num)
          } else {
            emit('update:modelValue', '')
          }
        }, 50)
      }
    }, { deep: true })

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
      ...field(props, emit)
    }
  }
}
</script>

