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
        :ref="fieldRef"
        v-model="fieldModel"
        :disabled="item.options && item.options.disabled"
        :direction="item.options && item.options.horizontal? 'horizontal':'vertical'"
        @change="handleChangeEvent"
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
      :ref="fieldRef"
      v-model="fieldModel"
      :disabled="item.options && item.options.disabled"
      @change="handleChangeEvent"
    >
      <template v-if="item.options.styleButton">
        <el-radio-button
          v-for="(r, i) in item.options.optionItems"
          :key="i"
          :label="r.value"
          :disabled="r.disabled"
          :style="{width: item.options.horizontal ? 'auto':'100%'}"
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
          :style="{width: item.options.horizontal ? 'auto':'100%'}"
        >
          {{ r.label }}
        </el-radio>
      </template>
    </el-radio-group>
  </widget-form-item>
</template>

<script>
import { computed, ref, inject } from 'vue'
import props from './props'
import field from './field'
import event from './event'

export default {
  name: 'MRadio',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)
    const getFormModel = inject('getFormModel', null)

    return {
      fieldRef,
      ...field(props, emit),
      ...event(props.item.events, getFormModel)
    }
  }
}
</script>

