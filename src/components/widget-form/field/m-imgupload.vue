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
      v-model:file-list="fileList"
      list-type="picture"
      :style="{width: autowidth ? '100%': ''}"
      :action="item.options && item.options.action"
      :disabled="item.options && item.options.disabled"
      :limit="item.options && item.options.limit"
      :before-upload="handleBeforeUpload"
      :on-success="handleOnSuccess"
      :on-error="handleOnError"
      :on-exceed="handleOnExceed"
      :http-request="handleHttpRequest"
    >
      <el-button type="default">{{ item.options.btn }}</el-button>
      <template #file="{ file }">
        <div style="display: flex;">
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt="">
          <div class="el-upload-list__item-info">
            <a class="el-upload-list__item-name">
              <span class="el-upload-list__item-file-name">{{ file.name }}</span>
            </a>
            <a class="el-upload-list__item-name">
              <span class="el-upload-list__item-file-size">{{ file.size }}</span>
            </a>
          </div>
          <label class="el-upload-list__item-status-label">
            <el-icon class="el-icon--upload-success el-icon--check"><i-ep-check /></el-icon>
          </label>
          <el-icon class="el-icon--upload-success el-icon--close"><i-ep-close @click="handleRemove(file)" /></el-icon>
          <i class="el-icon--close-tip">按 delete 键可删除</i>
        </div>
        <span class="el-upload-list__item-actions">
          <span
            class="el-upload-list__item-preview"
            @click="handlePictureCardPreview(file)"
          >
            <el-icon class="m-icon"><i-ep-zoom-in /></el-icon>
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
      <img style="width: 100%;" :src="dialogImageUrl" alt="Preview Image">
    </el-dialog>
  </widget-form-item>
</template>

<script>
import { computed, ref, getCurrentInstance } from 'vue'
import axios from 'axios'
import props from './props'
import field from './field'

export default {
  name: 'MImgupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const fieldRef = ref(null)
    const dialogImageUrl = ref('')
    const dialogVisible = ref(false)

    const autowidth = computed(() => {
      if (props.item.options.autowidth === undefined) {
        return true // 默认自动拉伸
      }
      return props.item.options.autowidth
    })

    /** 上传文件列表 */
    const fileList = ref([{
      name: 'food1.jpeg',
      id: 1663834651944,
      size: '400.96 KB',
      url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'
    }, {
      name: 'food2.jpeg',
      id: 1663834651945,
      size: '400.96 KB',
      url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'
    }])

    /** 移除图片 */
    const handleRemove = (file) => {
      fileList.value.splice(fileList.value.indexOf(file), 1)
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
        proxy.$message.error(`不支持格式：${file.type}`)
        return false
      }
      /** 判断照片大小 */
      const fileMaxSize = props.item.options.fileMaxSize || 5
      if (file.size >= Number(fileMaxSize) * 1024 * 1024) {
        proxy.$message.error(`文件大小已超出：${fileMaxSize}MB`)
        return false
      }
    }
    /** 文件上传成功时的钩子 */
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log('handleOnSuccess :>> ', response)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
    }
    /** 文件上传失败时的钩子 */
    const handleOnError = (error, uploadFile, uploadFiles) => {
      console.log('handleOnError :>> ', error)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      console.log('fileList :>> ', fileList)
      proxy.$message.error('上传失败！')
    }
    /** 当超出限制时，执行的钩子函数 */
    const handleOnExceed = () => {
      proxy.$message.error(`最大上传数量(${props.item.options.limit})已超出.`)
    }
    /** 覆盖默认的 Xhr 行为 */
    const handleHttpRequest = (options) => {
      console.log('options :>> ', options)
      const file = fileList.value.find(m => m.uid === options.file.uid)
      console.log('file :>> ', file)
      file.status = 'uploading'
      const config = {
        'Content-Type': 'multipart/form-data',
        timeout: 999999,
        onUploadProgress: progressEvent => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2))
        }
      }

      const formdata = new FormData()
      formdata.append('id', options.file.id)
      formdata.append('file', options.file)

      axios.post(options.action, formdata, config)
        .then(function(response) {
          file.progress = 'success'
          setTimeout(() => { options.onSuccess(response) }, 1000)
        })
        .catch(function(error) {
          file.progress = 'warning'
          setTimeout(() => { options.onError(error) }, 1000)
        })
    }

    return {
      fieldRef,
      dialogImageUrl,
      dialogVisible,
      autowidth,
      fileList,
      handleRemove,
      handlePictureCardPreview,
      handleBeforeUpload,
      handleOnSuccess,
      handleOnError,
      handleOnExceed,
      handleHttpRequest,
      ...field(props, emit)
    }
  }
}
</script>

<style lang="scss" scoped>
  .el-upload-list__item-file-name {
    line-height: 20px;
  }

  .el-upload-list__item-file-size {
    line-height: 20px;
    color: #a8abb2;
  }

  .el-upload-list--picture .el-upload-list__item-thumbnail {
    width: 40px;
    height: 40px;
    z-index: auto;
  }
  .el-upload-list__item-actions {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    cursor: default;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    opacity: 0;
    font-size: 20px;
    background-color: rgba(0, 0, 0, 0.04);
    transition: opacity var(--el-transition-duration);

    &:hover {
      opacity: 1;
    }
  }

  .el-upload-list__item-actions:hover span {
    display: inline-flex;
  }
  .el-upload-list__item-actions span {
    display: none;
    cursor: pointer;
    position: absolute;
    left: 12px;
  }
  .el-icon--close {
    z-index: 1;
  }
</style>

