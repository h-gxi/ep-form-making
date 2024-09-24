<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-input
          v-model="fieldConfig.defaultValue"
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 7}"
          :maxlength="fieldConfig.maxlength"
        />
      </el-form-item>

      <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number' && hideOptions('maxlength')" label="长度限制">
        <el-input v-model="fieldConfig.maxlength" placeholder="最大字符长度">
          <template #append>个字符</template>
        </el-input>
      </el-form-item>

      <el-form-item v-if="fieldConfig.rows!==undefined && hideOptions('rows')" label="行数高度">
        <el-input-number
          v-model="fieldConfig.rows"
          :min="2"
          :max="9"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.showWordLimit!==undefined && hideOptions('showWordLimit')" label="显示字数">
        <el-switch v-model="fieldConfig.showWordLimit" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.expanded!==undefined && hideOptions('expanded')" label="自动展开">
        <el-switch v-model="fieldConfig.expanded" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.hideTips!==undefined && hideOptions('hideTips')" label="隐藏展开提示">
        <el-switch v-model="fieldConfig.hideTips" />
      </el-form-item>
    </template>
  </base-option>
</template>

<script setup>
import { defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
</script>

