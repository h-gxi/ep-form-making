<template>
  <van-field
    v-if="h5"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    :label-width="item.options?.labelPosition==='top'?'100%':undefined"
    :label-align="item.options && item.options.labelPosition || undefined"
    :input-align="item.options && item.options.inputAlign || undefined"
    autocomplete="off"
  >
    <template #input>
      <van-checkbox-group
        ref="fieldRef"
        v-model="fieldModel"
        :disabled="detail || item.options && item.options.disabled"
        :direction="item.options && item.options.horizontal? 'horizontal':'vertical'"
      >
        <van-checkbox
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :name="r.value"
          :disabled="r.disabled"
          :style="{marginBottom: item.options && item.options.horizontal? '0':'8px'}"
        >
          {{ r.label }}
        </van-checkbox>
      </van-checkbox-group>
    </template>
  </van-field>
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
    <el-checkbox-group
      ref="fieldRef"
      v-model="fieldModel"
      :disabled="detail || item.options && item.options.disabled"
    >
      <template v-if="item.options.styleButton">
        <el-checkbox-button
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :value="r.value"
          :disabled="r.disabled"
          :style="{width: item.options.horizontal ? 'auto':'100%'}"
        >
          {{ r.label }}
        </el-checkbox-button>
      </template>
      <template v-else>
        <el-checkbox
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :value="r.value"
          :disabled="r.disabled"
          :style="{width: item.options.horizontal ? 'auto':'100%'}"
        >
          {{ r.label }}
        </el-checkbox>
      </template>
    </el-checkbox-group>
  </widget-form-item>
</template>

<script>
import _ from 'lodash'
import { ref } from 'vue'
import props from './props'
import field from './field'

const checkboxProps = _.defaultsDeep({
  modelValue: {
    type: Array,
    default: []
  }}, props)

export default {
  name: 'MCheckbox',
  props: checkboxProps,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    return {
      fieldRef,
      ...field(props, emit)
    }
  }
}
</script>

