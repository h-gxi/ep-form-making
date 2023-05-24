<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <el-upload
      ref="fieldRef"
      :style="{width: autowidth ? '100%': ''}"
      :show-file-list="true"
      :action="item.options && item.options.action"
      :disabled="item.options && item.options.disabled"
      :drag="item.options && item.options.drag"
      :limit="item.options && item.options.limit"
    >
      <el-icon class="ep-icon--upload"><i-ep-upload-filled /></el-icon>
      <div class="ep-upload__text">
        将文件拖到此处，或 <em>点击上传</em>
      </div>
      <template #tip>
        <div v-if="item.options.uploadTip" class="ep-upload__tip">
          {{ item.options.uploadTip }}
        </div>
      </template>
    </el-upload>
  </widget-form-item>
</template>

<script>
import { computed, ref } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MFileupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    const autowidth = computed(() => {
      if (props.item.options.autowidth === undefined) {
        return true // 默认自动拉伸
      }
      return props.item.options.autowidth
    })

    return {
      fieldRef,
      autowidth,
      ...field(props, emit)
    }
  }
}
</script>

