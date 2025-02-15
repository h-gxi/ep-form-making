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
            const num = convertToChinese(Number(filtered))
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
    function convertToChinese(num) {
    // fraction数组定义了小数部分的单位
      const fraction = ['角', '分']
      // digit数组定义了0-9的中文大写表示
      const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
      // unit数组定义了整数部分的单位,包括个位、十位、百位等,以及元、万、亿等大单位
      const unit = [['元', '万', '亿'], ['', '拾', '佰', '仟']]
      // 如果num小于0,头部添加'欠'
      const head = num < 0 ? '欠' : ''
      // 取num的绝对值进行计算
      num = Math.abs(num)
      let s = ''

      // 处理小数部分
      for (let i = 0; i < fraction.length; i++) {
        s += (digit[Math.floor(num * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '')
      }
      s = s || '整'

      // 处理整数部分
      num = Math.floor(num)
      for (let i = 0; i < unit[0].length && num > 0; i++) {
        let p = ''
        for (let j = 0; j < unit[1].length && num > 0; j++) {
          p = digit[num % 10] + unit[1][j] + p
          num = Math.floor(num / 10)
        }
        s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s
      }

      // 返回处理后的字符串
      return head + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整')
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

