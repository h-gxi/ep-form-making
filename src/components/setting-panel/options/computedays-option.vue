<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.append!==undefined && hideOptions('append')" label="计算单位">
        <el-select
          v-model="fieldConfig.append"
        >
          <el-option label="天" value="天" />
          <el-option label="小时" value="小时" />
        </el-select>
      </el-form-item>

      <el-form-item v-if="fieldConfig.workdayMode!==undefined && hideOptions('workdayMode')" label="核算方式">
        <el-select
          v-model="fieldConfig.workdayMode"
        >
          <el-option label="按自然日计算时长" :value="0" />
          <el-option label="按工作日计算时长" :value="1" />
        </el-select>
      </el-form-item>

      <el-form-item
        v-show="fieldConfig.selectStart!==undefined"
        label="开始日期组件"
        required
      >
        <el-select v-model="fieldConfig.selectStart">
          <el-option
            v-for="item in selectList"
            :key="item.options.name"
            :label="item.options.label"
            :value="item.options.name"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        v-show="fieldConfig.selectEnd!==undefined"
        label="结束日期组件"
        required
      >
        <el-select v-model="fieldConfig.selectEnd">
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

const selectList = computed(() => {
  return widgetList.value.filter(m => m.type === 'date')
})
</script>
