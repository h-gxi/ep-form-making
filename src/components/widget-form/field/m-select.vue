<template>
  <van-field
    v-if="h5"
    ref="fieldRef"
    v-model="valueTxt"
    :is-link="!isDetail"
    :border="!isDetail"
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="isDetail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :required="item.options && !isDetail && item.options.required"
    :rules="rules"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    @click="onShowPicker"
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :list="list"
    :item="item"
    :rules="isDetail? []:rules"
    :index="index"
    :show-message="!isDetail"
  >
    <el-select
      v-if="!isDetail"
      ref="fieldRef"
      v-model="fieldModel"
      value-key="value"
      style="flex:1"
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    >
      <el-option
        v-for="(r, i) in optionItems"
        :key="i"
        :label="r.label"
        :value="r.value"
      />
    </el-select>
    <div v-else>{{ valueTxt }}</div>
  </widget-form-item>
  <van-popup v-model:show="showPicker" round position="bottom">
    <van-picker
      :columns="optionItems"
      :columns-field-names="customFieldName"
      :title="item.options.label"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref, computed, watch, getCurrentInstance } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MSelect',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const fieldRef = ref(null)
    const showPicker = ref(false)
    const valueTxt = ref('')

    const customFieldName = {
      text: 'label',
      children: 'children'
    }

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
        emit('update:modelValue', null)
        options.value.defaultValue = null
      } else {
        options.value.defaultValue = '1'
      }
    })

    const onConfirm = ({ selectedOptions }) => {
      if (selectedOptions) {
        emit('update:modelValue', selectedOptions[0].value)
        valueTxt.value = selectedOptions[0].label
      }
      showPicker.value = false
    }

    const onShowPicker = () => {
      const { isDetail } = field(props, emit)
      if (!options.value.readonly &&
      !options.value.disabled && !isDetail) {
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
        proxy.$axios.get(options.value.action)
          .then(function(res) {
            console.log('res :>> ', res)
            items.value = res
            const first = items.value[0] || { value: '' }
            emit('update:modelValue', first.value)
          })
          .catch(function(error) {
            items.value = []
            emit('update:modelValue', null)
            console.log('error :>> ', error)
          })
      } else {
        emit('update:modelValue', null)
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
      ...field(props, emit)
    }
  }
}
</script>

