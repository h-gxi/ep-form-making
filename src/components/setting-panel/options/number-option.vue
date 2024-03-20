<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-input-number
          v-model="fieldConfig.defaultValue"
          :min="fieldConfig.min"
          :max="fieldConfig.max"
          :precision="fieldConfig.precision"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.precision!==undefined && hideOptions('precision')" label="精度">
        <el-input-number
          v-model="fieldConfig.precision"
          :min="0"
          :max="9"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.step!==undefined && hideOptions('step')" label="步长">
        <el-input-number
          v-model="fieldConfig.step"
          :min="0"
          :max="999999999"
          :precision="fieldConfig.precision"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.min!==undefined && hideOptions('min')" label="最小值">
        <el-input-number
          v-model="fieldConfig.min"
          :min="0"
          :max="fieldConfig.max"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.max!==undefined && hideOptions('max')" label="最大值">
        <el-input-number
          v-model="fieldConfig.max"
          :min="fieldConfig.min"
          :max="999999999"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.controlsPosition!==undefined && hideOptions('controlsPosition')" label="按钮位置">
        <el-radio-group v-model="fieldConfig.controlsPosition">
          <el-radio-button label="" value="">default</el-radio-button>
          <el-tooltip effect="light" content="H5表单中不生效" placement="bottom-start">
            <el-radio-button label="right" value="right">right</el-radio-button>
          </el-tooltip>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="fieldConfig.themeRound!==undefined && hideOptions('themeRound')" label="圆角风格">
        <el-tooltip effect="light" content="仅H5表单中生效" placement="right">
          <el-switch v-model="fieldConfig.themeRound" />
        </el-tooltip>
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
