<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <!-- <el-form-item v-if="fieldConfig.btn!==undefined && hideOptions('btn')" label="按钮名称">
        <el-input v-model="fieldConfig.btn" placeholder="上传按钮显示名称" />
      </el-form-item> -->
      <!-- <el-form-item v-if="fieldConfig.action!==undefined && hideOptions('action')" label="上传地址">
        <el-input v-model="fieldConfig.action" placeholder="上传文件api接口" :disabled="!!formConfig.useTemplate" />
      </el-form-item>
      <el-form-item v-if="fieldConfig.actionBlob!==undefined && hideOptions('actionBlob')" label="访问图片">
        <el-input v-model="fieldConfig.actionBlob" placeholder="图片服务器地址" :disabled="!!formConfig.useTemplate" />
      </el-form-item> -->
      <el-form-item v-if="fieldConfig.limit!==undefined && hideOptions('limit')" label="最大上传数量">
        <el-input-number
          v-model="fieldConfig.limit"
          :min="1"
          :max="20"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.fileMaxSize!==undefined && hideOptions('fileMaxSize')" label="大小限制(MB)">
        <el-input-number
          v-model="fieldConfig.fileMaxSize"
          :min="1"
          :max="20"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.tip!==undefined && hideOptions('tip')" label="上传提示内容">
        <el-input v-model="fieldConfig.tip" placeholder="" style="font-size: 13px;" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.listType!==undefined && hideOptions('listType')" label="文件列表类型">
        <el-select v-model="fieldConfig.listType" placeholder="">
          <el-option label="text" value="text" />
          <el-option label="picture" value="picture" />
          <el-option label="picture-card" value="picture-card" />
        </el-select>
      </el-form-item>

      <el-form-item v-if="fieldConfig.fileTypes!==undefined && hideOptions('fileTypes')" label="上传文件类型">
        <el-select
          v-model="fieldConfig.fileTypes"
          multiple
          collapse-tags
          collapse-tags-tooltip
          :max-collapse-tags="2"
          placeholder="image/*"
        >
          <el-option label=".jpg" value="jpg" />
          <el-option label=".jpeg" value="jpeg" />
          <el-option label=".png" value="png" />
          <el-option label=".doc" value="doc" />
          <el-option label=".docx" value="docx" />
          <el-option label=".xls" value="xls" />
          <el-option label=".xlsx" value="xlsx" />
          <el-option label=".zip" value="zip" />
        </el-select>
      </el-form-item>

      <!-- <el-form-item v-if="fieldConfig.reduce!==undefined && hideOptions('reduce')" label="图片压缩">
        <el-tooltip effect="light" content="提高性能，推荐使用" placement="right">
          <el-switch v-model="fieldConfig.reduce" />
        </el-tooltip>
      </el-form-item> -->
      <el-form-item v-if="fieldConfig.camera!==undefined && hideOptions('camera')" label="控制限制">
        <el-switch v-model="fieldConfig.camera" />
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

