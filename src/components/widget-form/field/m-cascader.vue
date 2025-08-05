<template>
  <van-field
    v-if="h5"
    v-model="valueTxt"
    :is-link="!detail"
    :border="!detail"
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    @click="onShowPicker"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :rules="detail? []:rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
    :last-index="lastIndex"
  >
    <el-cascader
      ref="fieldRef"
      v-model="fieldModel"
      style="flex:1"
      :options="item.options.optionItems"
      :props="{expandTrigger: item.options.expandTrigger}"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    />
  </widget-form-item>
  <van-popup v-model:show="showPicker" round position="bottom">
    <van-cascader
      ref="fieldRef"
      v-model="cascaderValue"
      title="请选择所在地区"
      :options="item.options.optionItems"
      :field-names="fieldNames"
      @close="showPicker = false"
      @finish="onFinish"
    />
  </van-popup>
</template>

<script>
import { ref, computed, watch } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MCascader',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const valueTxt = ref('')
    const cascaderValue = ref('')

    const fieldNames = {
      text: 'label',
      value: 'value',
      children: 'children'
    }

    const modelValue = computed(() => props.modelValue)
    watch(modelValue, (val) => {
      if (!val) {
        valueTxt.value = ''
      }
    })

    // 全部选项选择完毕后，会触发 finish 事件
    const onFinish = ({ selectedOptions }) => {
      showPicker.value = false
      valueTxt.value = selectedOptions.map((option) => option.label).join('/')
      emit('update:modelValue', cascaderValue.value)
    }

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled && !props.detail) {
        showPicker.value = true
      }
    }

    return {
      fieldRef,
      showPicker,
      valueTxt,
      cascaderValue,
      fieldNames,
      onFinish,
      onShowPicker,
      ...field(props, emit)
    }
  }
}
</script>

