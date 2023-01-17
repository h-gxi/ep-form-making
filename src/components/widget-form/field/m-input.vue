<template>
  <van-field
    v-if="h5"
    :ref="fieldRef"
    v-model="fieldModel"
    :type="item.options && item.options.type"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="designer || item.options && item.options.readonly"
    :placeholder="item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :maxlength="item.options && item.options.maxlength || null"
    :rules="rules"
    autocomplete="off"
    @focus="handleFocusEvent"
    @blur="limitInput(fieldModel) && handleBlurEvent"
    @change="handleChangeEvent"
  >
    <template v-if="append" #button>
      {{ append }}
    </template>
  </van-field>
  <widget-form-item
    v-else
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-input
      :ref="fieldRef"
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
      @focus="handleFocusEvent"
      @blur="limitInput(fieldModel) && handleBlurEvent"
      @change="handleChangeEvent"
    >
      <template v-if="append" #append>{{ append }}</template>
    </el-input>
  </widget-form-item>
</template>

<script>
import { ref, computed, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MInput',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const getFormModel = inject('getFormModel', null)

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
      }
      return true
    }
    const { fieldModel, rules } = field(props, emit)

    return {
      fieldRef,
      append,
      limitInput,
      fieldModel,
      rules,
      ...event(props.item.events, getFormModel, rules)
    }
  }
}
</script>

