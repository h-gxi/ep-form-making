<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <!-- <el-form-item v-if="!formConfig.useTemplate && hideOptions('type')" label="输入类型">
        <el-select v-model="fieldConfig.type" @change="inputTypeChange">
          <el-option label="文本(text)" value="text" />
          <el-option label="数字(number)" value="number" />
        </el-select>
      </el-form-item> -->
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
        <el-input v-model="fieldConfig.append" placeholder="请输入后置显示文字" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number' && hideOptions('maxlength')" label="长度限制">
        <el-input v-model="fieldConfig.maxlength" placeholder="最大字符长度">
          <template #append>个字符</template>
        </el-input>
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
          :max="999999999999999"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.precision!==undefined && hideOptions('precision')" label="小数位数">
        <el-radio-group
          v-model="fieldConfig.precision"
        >
          <el-radio :value="1">1位</el-radio>
          <el-radio :value="2">2位</el-radio>
        </el-radio-group>
        <el-checkbox v-model="fieldConfig.omitEndZero" label="省略末尾的0" />
      </el-form-item>
      <el-form-item
        v-show="fieldConfig.selectSumName!==undefined"
        label="选择金额组件"
        required
      >
        <el-select
          v-model="fieldConfig.selectSumName"
          @change="selectSumChange"
        >
          <el-option
            v-for="item in selectList"
            :key="item.options.name"
            :label="item.options.label"
            :value="item.options.name"
          />
        </el-select>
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
/** input文本框类型切换 */
const inputTypeChange = (val) => {
  if (val === 'number') {
    fieldConfig.value.defaultValue = '0'
    fieldConfig.value.placeholder = ''
  } else {
    fieldConfig.value.defaultValue = ''
  }
}
/** input number类型时值转String类型 */
const inputNumberValue = computed({
  get() {
    return Number(fieldConfig.value.defaultValue)
  },
  set(val) {
    fieldConfig.value.defaultValue = String(val)
  }
})
const selectList = computed(() => {
  return widgetList.value.filter(m => m.name === '金额')
})
/** 关联大写金额 */
const selectSumChange = (val) => {
  const find = widgetList.value.find(m => m.options.name === val)
  find.options.selectUpperSumName = fieldConfig.value.name
}
</script>
