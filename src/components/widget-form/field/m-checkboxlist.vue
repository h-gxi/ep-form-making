<template>
  <van-field
    v-if="h5"
    v-model="fieldModelText"
    :is-link="!isDetail"
    readonly
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :placeholder="isDetail ? '' : item.options && item.options.placeholder"
    :clearable="item.options && item.options.clearable"
    :required="item.options && !isDetail && item.options.required"
    :rules="isDetail ? [] : rules"
    :border="false"
    :label-width="item.options?.labelPosition === 'top' ? '100%' : undefined"
    :label-align="(item.options && item.options.labelPosition) || undefined"
    :input-align="(item.options && item.options.inputAlign) || undefined"
    @click="onShowPicker"
  />
  <widget-form-item
    v-else
    :designer="designer"
    :widget-list="widgetList"
    :item="item"
    :rules="isDetail ? [] : rules"
    :index="index"
    :show-message="!isDetail"
  >
    <el-select
      v-if="!isDetail"
      :model-value="fieldModel"
      value-key="value"
      style="flex: 1"
      multiple
      :disabled="item.options && item.options.disabled"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      @change="onChange"
      @remove-tag="onRemoveTag"
    >
      <el-checkbox-group v-model="fieldModel">
        <el-option
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.label"
          :value="r.value"
          :disabled="r.disabled"
        >
          <el-checkbox :label="r.label" :value="r.value" :disabled="r.disabled" style="pointer-events: none" />
        </el-option>
      </el-checkbox-group>
    </el-select>
    <div v-else>{{ fieldModelText }}</div>
  </widget-form-item>
  <van-popup v-model:show="showPicker" round position="bottom">
    <van-picker
      :columns="item.options.optionItems"
      :columns-field-names="customFieldName"
      :title="item.options.label"
      @confirm="onConfirm"
      @cancel="showPicker = false"
    />
  </van-popup>
</template>

<script>
import { ref, computed } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MCheckboxList',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const showPicker = ref(false)

    const customFieldName = {
      text: 'label',
      children: 'children'
    }

    const options = computed(() => props.item.options)

    const fieldModel = computed({
      get() {
        return props.modelValue
      },
      set(val) {
        emit('update:modelValue', val)
      }
    })

    const fieldModelText = computed(() => {
      if (Array.isArray(props.item.options.optionItems)) {
        const options = props.item.options.optionItems
          .filter((x) => fieldModel.value.includes(x.value))
          .map((x) => x.label)
        return options.join(', ')
      }
      return '--'
    })

    const onConfirm = ({ selectedOptions }) => {
      if (selectedOptions) {
        emit('update:modelValue', selectedOptions[0].value)
      }
      showPicker.value = false
    }

    const onShowPicker = () => {
      const { isDetail } = field(props, emit)
      if (!options.value.readonly && !options.value.disabled && !isDetail.value) {
        showPicker.value = true
      }
    }

    const onChange = (val) => {
      emit('update:modelValue', val)
    }

    const onRemoveTag = (tag) => {
      const val = props.modelValue.filter((v) => v !== tag)
      emit('update:modelValue', val)
    }

    return {
      showPicker,
      customFieldName,
      fieldModelText,
      onConfirm,
      onShowPicker,
      onChange,
      onRemoveTag,
      ...field(props, emit)
    }
  }
}
</script>

<style lang="scss" scoped>
:deep(.el-select-dropdown__item) {
  padding-right: 0 !important;
  &.is-selected:after {
    width: 0 !important;
  }
}
</style>
