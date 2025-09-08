<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <!-- <el-form-item v-if="fieldConfig.btn!==undefined && hideOptions('btn')" label="按钮名称">
        <el-input v-model="fieldConfig.btn" placeholder="上传按钮显示名称" />
      </el-form-item> -->
      <el-form-item v-if="fieldConfig.limit!==undefined && hideOptions('limit')" label="附件数量">
        <el-input-number
          v-model="fieldConfig.limit"
          :min="1"
          :max="20"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.fileMaxSize!==undefined && hideOptions('fileMaxSize')" label="附件大小">
        <el-input-number
          v-model="fieldConfig.fileMaxSize"
          :min="1"
          :max="20"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.tip!==undefined && hideOptions('tip')" label="上传提示">
        <el-input v-model="fieldConfig.tip" placeholder="" style="font-size: 13px;" />
      </el-form-item>

      <el-form-item v-if="hideOptions('accept')" label="限制图片类型(多个类型，逗号分隔)">
        <el-input v-model="fieldConfig.accept" placeholder="如：.jpg,.jpeg,.png" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.reduce!==undefined && hideOptions('reduce')" label="照片压缩">
        <el-select v-model="fieldConfig.reduce" placeholder="">
          <el-option label="原图" :value="0" />
          <el-option label="高清无损" :value="1" />
          <el-option label="高质量" :value="2" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="fieldConfig.camera!==undefined && hideOptions('camera')" label="控制限制">
        <el-switch v-model="fieldConfig.camera" size="default" />
        <span class="label-switch" :class="{'color-g9': !fieldConfig.camera}">(成员仅可在手机端拍照上传)</span>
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

