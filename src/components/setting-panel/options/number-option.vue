<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-input-number
          v-if="fieldConfig.type==='number'"
          v-model="inputNumberValue"
          :min="fieldConfig.min"
          :max="fieldConfig.max"
        />
        <el-input
          v-else-if="fieldConfig.type==='text'"
          v-model="fieldConfig.defaultValue"
          type="text"
          :maxlength="fieldConfig.maxlength"
        />
        <el-input v-else v-model="fieldConfig.defaultValue" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.append!==undefined && hideOptions('append')" label="后置内容">
        <el-input v-model="fieldConfig.append" maxlength="3" placeholder="请输入后置显示文字" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number' && hideOptions('maxlength')" label="长度限制">
        <el-input v-model="fieldConfig.maxlength" type="number" min="1" max="20" placeholder="最大字符长度" @blur="limitInput" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.type==='number' && hideOptions('min')" label="最小值">
        <el-input-number
          v-model="fieldConfig.min"
          :min="0"
          :max="fieldConfig.max"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.type==='number' && hideOptions('max')" label="最大值">
        <el-input-number
          v-model="fieldConfig.max"
          :min="fieldConfig.min"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.showWordLimit!==undefined && hideOptions('showWordLimit')" label="显示字数">
        <el-switch v-model="fieldConfig.showWordLimit" />
      </el-form-item>
    </template>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, widgetList, fieldConfig, formConfig } = toRefs(props)
/** input number类型时值转String类型 */
const inputNumberValue = computed({
  get() {
    return Number(fieldConfig.value.defaultValue)
  },
  set(val) {
    fieldConfig.value.defaultValue = String(val)
  }
})
const limitInput = () => {
  if (fieldConfig.value.maxlength > 20) {
    fieldConfig.value.maxlength = '20'
  }
  if (fieldConfig.value.maxlength < 1) {
    fieldConfig.value.maxlength = '1'
  }
}
</script>
