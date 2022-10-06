<template>
  <van-field
    v-if="h5"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :rules="rules"
    autocomplete="off"
  >
    <template #input>
      <van-radio-group
        v-model="fieldModel"
        :disabled="item.options && item.options.disabled"
        :direction="item.options && item.options.horizontal? 'horizontal':'vertical'"
      >
        <van-radio
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :name="r.value"
          :disabled="r.disabled"
          :style="{marginBottom: item.options && item.options.horizontal? '0':'8px'}"
        >
          {{ r.label }}
        </van-radio>
      </van-radio-group>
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
    <el-radio-group
      ref="fieldEditor"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      :style="{display: item.options.display}"
    >
      <template v-if="item.options.styleButton">
        <el-radio-button
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-radio-button>
      </template>
      <template v-else>
        <el-radio
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{display: item.options.display}"
        >
          {{ r.label }}
        </el-radio>
      </template>
    </el-radio-group>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MRadio',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

