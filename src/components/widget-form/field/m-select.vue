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
    <el-select
      ref="fieldEditor"
      v-model="fieldModel"
      value-key="value"
      style="flex:1"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
    >
      <el-option
        v-for="(r, i) in item.options.optionItems"
        :key="i"
        :label="r.label"
        :value="r.value"
      />
    </el-select>
  </widget-form-item>
  <van-popup v-model:show="showPicker" position="bottom">
    <van-picker
      :columns="item.options.optionItems"
      :columns-field-names="customFieldName"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref, computed, watch } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MSelect',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const showPicker = ref(false)
    const valueTxt = ref('')
    const customFieldName = {
      text: 'label',
      children: 'children'
    }
    /** h5初始化 */
    if (props.item.options.optionItems) {
      const item = props.item.options.optionItems.find(p => p.value === props.modelValue)
      if (item) {
        valueTxt.value = item.label || ''
      }
    }
    const modelValue = computed(() => props.modelValue)
    watch(modelValue, (val) => {
      if (!val) {
        valueTxt.value = ''
      }
    })
    const onConfirm = (currentValue) => {
      emit('update:modelValue', currentValue.value)
      valueTxt.value = currentValue.label
      showPicker.value = false
    }

    const onShowPicker = () => {
      if (!props.item.options.readonly &&
      !props.item.options.disabled) {
        showPicker.value = true
      }
    }

    return {
      showPicker,
      valueTxt,
      customFieldName,
      onConfirm,
      onShowPicker,
      ...field(props, emit)
    }
  }
}
</script>

