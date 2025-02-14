<template>
  <van-field
    v-if="h5"
    v-show="designer || item.options && !item.options.hidden"
    ref="fieldRef"
    v-model="fieldModel"
    :type="item.options && item.options.type"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="detail || designer || item.options && item.options.readonly"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :maxlength="item.options && item.options.maxlength || undefined"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    autocomplete="off"
    @update:model-value="handleInput"
    @focus="handleFocusEvent"
    @blur="limitInput(fieldModel) && handleBlurEvent"
  >
    <template v-if="append" #button>
      {{ append }}
    </template>
  </van-field>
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
      :type="item.options && item.options.type"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      @input="handleInput"
      @focus="handleFocusEvent"
      @blur="limitInput(fieldModel) && handleBlurEvent"
    >
      <template v-if="append" #append>{{ append }}</template>
    </el-input>
  </widget-form-item>
</template>

<script>
import { ref, computed } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MInput',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    const append = computed(() => {
      if (props.item.options.append) {
        return props.item.options.append
      }
      return ''
    })

    /** 当number类型时限制输入大小范围 */
    const limitInput = (val) => {
      if (props.item.options.type === 'number') {
        const limitMin = props.item.options.min || 0
        const limitMax = props.item.options.max || 9
        if (val > limitMax) {
          emit('update:modelValue', String(limitMax))
          return false
        }
        if (val < limitMin) {
          emit('update:modelValue', String(limitMin))
          return false
        }
        // 省略末尾的0
        if (props.item.options.omitEndZero && val.indexOf('.') !== -1) {
          const filtered = val.replace(/\.?0*$/, '')
          if (filtered !== val) {
            emit('update:modelValue', String(filtered))
          }
        }
      }
      return true
    }

    const handleInput = (value) => {
      let filtered = value.replace(/[^\d.]/g, '').replace(/^0+(\d)/, '$1')

      // 保留小数位数处理
      if (props.item.options.precision === 2) {
        filtered = filtered.replace(/(\.\d{2})\d+/g, '$1')
      } else {
        filtered = filtered.replace(/(\.\d)\d+/g, '$1')
      }

      if (filtered !== value) {
        emit('update:modelValue', String(filtered))
      }
    }

    return {
      fieldRef,
      append,
      limitInput,
      handleInput,
      ...field(props, emit)
    }
  }
}
</script>

