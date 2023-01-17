<template>
  <van-field
    v-if="h5"
    v-model="valueTxt"
    is-link
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :rules="rules"
    @click="onShowPicker"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-cascader
      :ref="fieldRef"
      v-model="fieldModel"
      style="flex:1"
      :options="item.options.optionItems"
      :props="{expandTrigger: item.options.expandTrigger}"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    />
  </widget-form-item>
  <van-popup v-model:show="showPicker" position="bottom">
    <van-cascader
      :ref="fieldRef"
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
import { ref, computed, watch, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MCascader',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const valueTxt = ref('')
    const cascaderValue = ref('')
    const getFormModel = inject('getFormModel', null)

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
      !props.item.options.disabled) {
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
      ...field(props, emit),
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

