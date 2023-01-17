<template>
  <van-field
    v-if="h5"
    :ref="fieldRef"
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
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
    @change="handleChangeEvent"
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
      :ref="fieldRef"
      v-model="fieldModel"
      value-key="value"
      style="flex:1"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
      @change="handleChangeEvent"
    >
      <el-option
        v-for="(r, i) in optionItems"
        :key="i"
        :label="r.label"
        :value="r.value"
      />
    </el-select>
  </widget-form-item>
  <van-popup v-model:show="showPicker" position="bottom">
    <van-picker
      :columns="optionItems"
      :columns-field-names="customFieldName"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref, computed, watch, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'
import axios from 'axios'

export default {
  name: 'MSelect',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const showPicker = ref(false)
    const valueTxt = ref('')
    const getFormModel = inject('getFormModel', null)

    const customFieldName = {
      text: 'label',
      children: 'children'
    }

    /** init */
    const { fieldModel, rules } = field(props, emit)

    const options = computed(() => props.item.options)

    /** h5内容显示 */
    watch(() => props.modelValue, (val) => {
      if (val) {
        const item = options.value.optionItems.find(p => p.value === val)
        if (item) {
          valueTxt.value = item.label || ''
        }
      } else {
        valueTxt.value = ''
      }
    }, { immediate: true })

    /** 切换动态数据设置默认值空 */
    watch(() => options.value.source, (val) => {
      if (val === 'dynamic') {
        fieldModel.value = null
        options.value.defaultValue = null
      } else {
        options.value.defaultValue = '1'
      }
    })

    const onConfirm = (currentValue) => {
      if (currentValue) {
        fieldModel.value = currentValue.value
        valueTxt.value = currentValue.label
      }
      showPicker.value = false
    }

    const onShowPicker = () => {
      if (!options.value.readonly &&
      !options.value.disabled) {
        showPicker.value = true
      }
    }

    const items = ref([])

    const optionItems = computed(() => {
      if (options.value.source === 'static') {
        return options.value.optionItems
      }
      return items.value
    })

    /** 动态数据调用 */
    if (options.value.source === 'dynamic') {
      if (options.value.action) {
        axios.get(options.value.action)
          .then(function(res) {
            console.log('res :>> ', res)
            items.value = res
            const first = items.value[0] || { value: '' }
            fieldModel.value = first.value
          })
          .catch(function(error) {
            items.value = []
            fieldModel.value = null
            console.log('error :>> ', error)
          })
      } else {
        fieldModel.value = null
      }
    }

    return {
      fieldRef,
      showPicker,
      valueTxt,
      customFieldName,
      onConfirm,
      onShowPicker,
      optionItems,
      fieldModel,
      rules,
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

