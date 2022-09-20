<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
  >
    <el-upload
      ref="fieldEditor"
      list-type="picture-card"
      :style="{width: item.options.autowidth ? '100%': ''}"
      :action="item.options && item.options.action"
      :disabled="item.options && item.options.disabled"
      :limit="item.options && item.options.limit"
    >
      <el-icon><i-ep-plus /></el-icon>
      <template #file="{ file }">
        <div>
          <img class="ep-upload-list__item-thumbnail" :src="file.url" alt="">
          <span class="ep-upload-list__item-actions">
            <span
              class="ep-upload-list__item-preview"
              @click="handlePictureCardPreview(file)"
            >
              <el-icon><i-ep-zoom-in /></el-icon>
            </span>
            <span
              class="ep-upload-list__item-delete"
              @click="handleRemove(file)"
            >
              <el-icon><i-ep-delete /></el-icon>
            </span>
          </span>
        </div>
      </template>
      <template #tip>
        <div v-if="item.options.uploadTip" class="ep-upload__tip">
          {{ item.options.uploadTip }}
        </div>
      </template>
    </el-upload>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MImgupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

