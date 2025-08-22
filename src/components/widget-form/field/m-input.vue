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
    :readonly="isDetail || designer || item.options && item.options.readonly"
    :placeholder="isDetail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :maxlength="item.options && item.options.maxlength || undefined"
    :show-word-limit="item.options && !isDetail && item.options.showWordLimit"
    :required="item.options && !isDetail && item.options.required"
    :rules="rules"
    :border="!isDetail"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    autocomplete="off"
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
    :list="list"
    :item="item"
    :rules="isDetail? []:rules"
    :index="index"
    :show-message="!isDetail"
  >
    <el-input
      v-if="!isDetail"
      ref="fieldRef"
      :key="item.options.type"
      v-model="fieldModel"
      :type="item.options && item.options.type"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      :show-word-limit="item.options && item.options.showWordLimit"
      :min="item.options && item.options.min"
      :max="item.options && item.options.max"
      @focus="handleFocusEvent"
      @blur="limitInput(fieldModel) && handleBlurEvent"
    >
      <template v-if="append" #append>{{ append }}</template>
    </el-input>
    <div v-else>
      {{ fieldModel }}
      <span v-if="append" style="padding-left: 8px">{{ append }}</span>
    </div>
  </widget-form-item>
</template>

<script>
import _ from 'lodash'
import { ref, computed, watch } from 'vue'
import props from './props'
import field from './field'
import { ExcelFormulaParserService, ExcelFields } from './excelFormulaParser'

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
      }
      return true
    }

    const formFields = computed(() => {
      const arr = props.list.filter(x => ExcelFields.includes(x.type) && x.id !== props.item.id)
      const card = props.list.find(x => x.type === 'card')
      if (card && Array.isArray(card.components)) {
        const components = card.components.filter(x => ExcelFields.includes(x.type) && x.id !== props.item.id)
        arr.push(...components)
      }
      return arr
    })

    // 创建服务实例
    const card = props.list.find(x => x.type === 'card')
    const CONFIG = {
      publicVars: card?.publicVars || {},
      formula: props.item.options.defaultValueFunc
    }
    // console.log('CONFIG :>> ', CONFIG)
    const refundService = new ExcelFormulaParserService(CONFIG)

    watch(() => _.cloneDeep(props.formData), (newValue, oldValue) => {
      if (props.item.options.defaultValueFunc && props.item.options.defaultValueType === 1) {
        const cleanedObj1 = _.omit(newValue, props.item.options.name)
        const cleanedObj2 = _.omit(oldValue, props.item.options.name)
        const isEqual = _.isEqual(cleanedObj1, cleanedObj2)
        if (!isEqual) {
          const result = refundService.parse(formFields.value, newValue)
          console.log('result :>> ', result)
          emit('update:modelValue', String(result))
        }
      }
    }, { deep: true })

    return {
      fieldRef,
      append,
      limitInput,
      ...field(props, emit)
    }
  }
}
</script>

