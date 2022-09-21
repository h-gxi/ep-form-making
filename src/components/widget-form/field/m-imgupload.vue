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
      v-model:file-list="fileList"
      list-type="picture-card"
      :style="{width: item.options.autowidth ? '100%': ''}"
      :action="item.options && item.options.action"
      :disabled="item.options && item.options.disabled"
      :limit="item.options && item.options.limit"
      :before-upload="handleBeforeUpload"
      :on-success="handleOnSuccess"
      :on-error="handleOnError"
      :on-exceed="handleOnExceed"
      :http-request="handleHttpRequest"
      :auto-upload="true"
    >
      <el-icon><i-ep-plus /></el-icon>
      <template #file="{ file }">
        <img class="ep-upload-list__item-thumbnail" :src="file.url" alt="">
        <div
          v-if="file.status === 'uploading'"
          class="ep-upload-list__iitem-info"
        >
          <el-progress
            v-if="file.status === 'uploading'"
            type="circle"
            :stroke-width="6"
            :percentage="Number(file.percentage)"
          />
        </div>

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
      </template>
      <template #tip>
        <div v-if="item.options.uploadTip" class="ep-upload__tip">
          {{ item.options.uploadTip }}
        </div>
      </template>
    </el-upload>
    <el-dialog v-model="dialogVisible">
      <img w-full :src="dialogImageUrl" alt="Preview Image">
    </el-dialog>
  </widget-form-item>
</template>

<script>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import props from './props'
import field from './field'

export default {
  name: 'MImgupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const dialogImageUrl = ref('')
    const dialogVisible = ref(false)

    /** 上传文件列表 */
    const fileList = ref([])

    /** 移除图片 */
    const handleRemove = (file) => {
      console.log(file)
    }
    /** 预览图片 */
    const handlePictureCardPreview = (file) => {
      dialogImageUrl.value = file.url
      dialogVisible.value = true
    }
    /** 上传文件之前的钩子 */
    const handleBeforeUpload = (file) => {
      /** 判断照片格式 */
      const fileTypes = props.item.options.fileTypes || []
      if (!fileTypes.some((ext) => {
        return file.type === 'image/' + ext
      })) {
        ElMessage.error(`不支持格式：${file.type}`)
        return false
      }
      /** 判断照片大小 */
      const fileMaxSize = props.item.options.fileMaxSize || 5
      if (file.size >= Number(fileMaxSize) * 1024 * 1024) {
        ElMessage.error(`文件大小已超出：${fileMaxSize}MB`)
        return false
      }
    }
    /** 文件上传时的钩子 */
    const handleOnProgress = (evt, uploadFile, uploadFiles) => {
      console.log('UploadProgressEvent :>> ', evt)
      console.log('UploadFile :>> ', uploadFile)
      console.log('UploadFiles :>> ', uploadFiles)
    }
    /** 文件上传成功时的钩子 */
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log('handleOnSuccess :>> ', response)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      // fileList.value = uploadFiles
    }
    /** 文件上传失败时的钩子 */
    const handleOnError = () => {
      ElMessage.error('上传失败！')
    }
    /** 当超出限制时，执行的钩子函数 */
    const handleOnExceed = () => {
      ElMessage.error(`最大上传数量(${props.item.options.limit})已超出.`)
    }
    /** 覆盖默认的 Xhr 行为 */
    const handleHttpRequest = (options) => {
      console.log('options :>> ', options)
      const file = fileList.value.find(m => m.uid === options.file.uid)
      console.log('file :>> ', file)
      file.status = 'uploading'
      file.percentage = 100
      options.onSuccess('ok')
      // const formdata = new FormData()
      // formdata.append('file', data.file)
      // const config = {
      //   onUploadProgress: progressEvent => {
      //     // progressEvent.loaded:已上传文件大小
      //     // progressEvent.total:被上传文件的总大小
      //     this.progressPercent = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2))
      //   }
      // }
      // this.$axios.post(this.actionURL, formdata, config).then(res => {
      //   if (res.data.code === 1) {}
      // })
    }

    return {
      dialogImageUrl,
      dialogVisible,
      fileList,
      handleRemove,
      handlePictureCardPreview,
      handleBeforeUpload,
      handleOnProgress,
      handleOnSuccess,
      handleOnError,
      handleOnExceed,
      handleHttpRequest,
      ...field(props, emit)
    }
  }
}
</script>

