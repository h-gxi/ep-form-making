<template>
  <div v-if="h5">
    <van-field
      :class="['m-van-cell',item.options.listType]"
      :name="item.options && item.options.name"
      :label="item.options && item.options.label"
      :required="item.options && !detail && item.options.required"
      :rules="rules"
      readonly
      :right-icon="item.options.listType!=='picture-card'&&!detail&&!hiddenUploadBtn?'add-o':''"
      autocomplete="off"
      @click-right-icon="clickRightIcon"
    >
      <template #input>
        <van-uploader
          v-model="fileList"
          style="display: none;"
        />
        <el-upload
          ref="fieldRef"
          v-model:file-list="fileList"
          :style="{width: '100%'}"
          :class="[{hiddenUploadBtn}]"
          :accept="accept"
          :action="item.options && item.options.action"
          :disabled="item.options && item.options.disabled"
          :limit="item.options && item.options.limit"
          :list-type="item.options && item.options.listType"
          :before-upload="handleBeforeUpload"
          :on-success="handleOnSuccess"
          :on-error="handleOnError"
          :on-exceed="handleOnExceed"
          :http-request="handleHttpRequest"
        >
          <el-icon v-if="item.options.listType==='picture-card' && !detail && !hiddenUploadBtn">
            <CameraFilled v-if="item.options.camera" /><Plus v-else />
          </el-icon>
          <el-button
            v-if="item.options.listType!=='picture-card' && !detail && !hiddenUploadBtn"
            ref="uploadBtn"
            type="default"
          >
            {{ item.options.btn }}
          </el-button>
          <template v-if="item.options.listType!=='text'" #file="{ file }">
            <div v-if="item.options.listType==='picture'" style="display: flex; width: 100%;">
              <svg-icon
                v-if="getIconByFileType(file)"
                class="el-upload-list__item-thumbnail"
                :name="getIconByFileType(file)"
              />
              <img v-else class="el-upload-list__item-thumbnail" :src="file.url" alt="">
              <div class="el-upload-list__item-info">
                <a class="el-upload-list__item-name">
                  <span class="el-upload-list__item-file-name">{{ file.name }}</span>
                </a>
                <a class="el-upload-list__item-name">
                  <span class="el-upload-list__item-file-size">{{ Number(file.size / 1024 / 1024).toFixed(2) + ' MB' }}</span>
                </a>
                <el-progress
                  v-if="file.status === 'uploading'"
                  type="line"
                  :stroke-width="2"
                  :percentage="Number(file.percentage || 0)"
                  style="margin-top: 0.5rem"
                />
              </div>
              <label v-if="!detail" class="el-upload-list__item-status-label">
                <el-icon class="el-icon--upload-success el-icon--check"><Check /></el-icon>
              </label>
              <el-icon v-if="!detail" class="el-icon--upload-success el-icon--close"><Close @click="handleRemove(file)" /></el-icon>
            </div>
            <div v-if="item.options.listType==='picture'" class="el-upload-list__item-actions">
              <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
                <el-icon v-show="getFileType(file).includes('image/')" class="m-icon"><ZoomIn /></el-icon>
              </span>
              <span v-if="detail" class="el-upload-list__item-action">
                <el-icon class="action-icon" @click="downloadFile(file, true)"><Download /></el-icon>
              </span>
            </div>
            <div v-if="item.options.listType==='picture-card'" class="flex-center">
              <svg-icon
                v-if="getIconByFileType(file)"
                class="el-upload-list__item-thumbnail"
                style="width: 50%;height: 50%;"
                :name="getIconByFileType(file)"
              />
              <img v-else class="el-upload-list__item-thumbnail" :src="file.url" alt="">
              <el-progress
                v-if="file.status === 'uploading'"
                type="circle"
                :width="90"
                :stroke-width="5"
                :percentage="Number(file.percentage || 0)"
                style="display: flex;justify-content: center;align-items: center;"
              />
              <span class="el-upload-list__item-actions">
                <span
                  v-if="getFileType(file).includes('image/')"
                  class="el-upload-list__item-preview"
                  @click="handlePictureCardPreview(file)"
                >
                  <el-icon><ZoomIn /></el-icon>
                </span>
                <span
                  v-if="detail"
                  class="el-upload-list__item-download"
                  @click="downloadFile(file, true)"
                >
                  <el-icon><Download /></el-icon>
                </span>
                <span
                  v-if="!detail"
                  class="el-upload-list__item-delete"
                  @click="handleRemove(file)"
                >
                  <el-icon><Delete /></el-icon>
                </span>
              </span>
            </div>
          </template>
          <template #tip>
            <div v-if="item.options.tip && !detail" class="van-upload__tip">
              {{ item.options.tip }}
            </div>
          </template>
        </el-upload>
      </template>
    </van-field>
  </div>

  <widget-form-item
    v-else
    v-show="!item.options.camera||designer"
    class="ep-fileupload"
    :designer="designer"
    :rules="(item.options.camera||detail)?[]:rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <el-upload
      ref="fieldRef"
      v-model:file-list="fileList"
      :style="{width: '100%'}"
      :class="[{hiddenUploadBtn}]"
      :accept="accept"
      :action="item.options && item.options.action"
      :disabled="item.options && item.options.disabled || item.options.camera"
      :limit="item.options && item.options.limit"
      :list-type="item.options && item.options.listType"
      :before-upload="handleBeforeUpload"
      :on-success="handleOnSuccess"
      :on-error="handleOnError"
      :on-exceed="handleOnExceed"
      :http-request="handleHttpRequest"
    >
      <el-icon v-if="item.options.listType==='picture-card' && !detail && !hiddenUploadBtn"><Plus /></el-icon>
      <el-button v-if="item.options.listType!=='picture-card' && !detail && !hiddenUploadBtn" type="default">{{ item.options.btn }}</el-button>
      <template v-if="item.options.listType!=='text'" #file="{ file }">
        <div v-if="item.options.listType==='picture'" style="display: flex; width: 100%;">
          <svg-icon
            v-if="getIconByFileType(file)"
            class="el-upload-list__item-thumbnail"
            :name="getIconByFileType(file)"
          />
          <img v-else class="el-upload-list__item-thumbnail" :src="file.url" alt="">
          <div class="el-upload-list__item-info">
            <a class="el-upload-list__item-name">
              <span class="el-upload-list__item-file-name">{{ file.name }}</span>
            </a>
            <a class="el-upload-list__item-name">
              <span style="color: #a8abb2;">{{ Number(file.size / 1024 / 1024).toFixed(2) + ' MB' }}</span>
            </a>
            <el-progress
              v-if="file.status === 'uploading'"
              type="line"
              :stroke-width="2"
              :percentage="Number(file.percentage || 0)"
              style="margin-top: 0.5rem"
            />
          </div>
          <label v-if="!detail" class="el-upload-list__item-status-label">
            <el-icon class="el-icon--upload-success el-icon--check"><Check /></el-icon>
          </label>
          <el-icon v-if="!detail" class="el-icon--upload-success el-icon--close"><Close @click="handleRemove(file)" /></el-icon>
          <i v-if="!detail" class="el-icon--close-tip">按 delete 键可删除</i>
        </div>
        <div v-if="item.options.listType==='picture'" class="el-upload-list__item-actions">
          <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
            <el-icon v-show="getFileType(file).includes('image/')" class="m-icon"><ZoomIn /></el-icon>
          </span>
          <span v-if="detail" class="el-upload-list__item-action">
            <el-icon class="action-icon" @click="downloadFile(file)"><Download /></el-icon>
          </span>
        </div>
        <div v-if="item.options.listType==='picture-card'" class="flex-center">
          <svg-icon
            v-if="getIconByFileType(file)"
            class="el-upload-list__item-thumbnail"
            style="width: 50%;height: 50%;"
            :name="getIconByFileType(file)"
          />
          <img v-else class="el-upload-list__item-thumbnail" :src="file.url" alt="">
          <el-progress
            v-if="file.status === 'uploading'"
            type="circle"
            :width="90"
            :stroke-width="5"
            :percentage="Number(file.percentage || 0)"
            style="display: flex;justify-content: center;align-items: center;"
          />
          <span class="el-upload-list__item-actions">
            <span
              v-if="getFileType(file).includes('image/')"
              class="el-upload-list__item-preview"
              @click="handlePictureCardPreview(file)"
            >
              <el-icon><ZoomIn /></el-icon>
            </span>
            <span
              v-if="detail"
              class="el-upload-list__item-download"
              @click="downloadFile(file)"
            >
              <el-icon><Download /></el-icon>
            </span>
            <span
              v-if="!detail"
              class="el-upload-list__item-delete"
              @click="handleRemove(file)"
            >
              <el-icon><Delete /></el-icon>
            </span>
          </span>
        </div>
      </template>
      <template #tip>
        <div v-if="item.options.tip && !detail" class="el-upload__tip">
          {{ item.options.tip }}
        </div>
      </template>
    </el-upload>
  </widget-form-item>
  <template v-if="preview">
    <image-viewer
      v-if="showViewer"
      :teleported="true"
      :initial-index="imageIndex"
      :url-list="previewSrcList"
      @close="closeViewer"
    />
  </template>
</template>

<script>
import { ref, computed, watch, getCurrentInstance, onMounted } from 'vue'
import props from './props'
import field from './field'
import { pressImg } from './m-fileupload'
import { getFileType, getIconByFileType, downloadByBlob, savePicture } from '../../../utils'
import { ImagePreview, Toast } from 'vant'

export default {
  name: 'MFileupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const fieldRef = ref(null)
    const showViewer = ref(false)

    /** 预览图片 */
    const preview = computed(() => {
      return Array.isArray(fileList.value) && fileList.value.length > 0
    })

    /** 预览图片索引位置 */
    const previewIndex = ref(0)
    const imageIndex = computed(() => {
      if (previewIndex.value > fileList.value.length - 1) {
        return 0
      }
      return previewIndex.value
    })
    /** 预览图片列表 */
    const previewSrcList = computed(() => {
      return fileList.value.map(s => s.url)
    })
    const prevOverflow = ''

    function closeViewer() {
      document.body.style.overflow = prevOverflow
      showViewer.value = false
    }

    const accept = computed(() => {
      let ext = 'image/*'
      const { fileTypes } = props.item.options
      if (fileTypes && fileTypes.length > 0) {
        ext = '.' + props.item.options.fileTypes.join(',.')
      }
      return ext
    })

    /** 上传文件列表 */
    const fileList = ref([])

    /** 设置上传文件列表 */
    const setFileList = (files) => {
      // 图片服务器，获取图片
      const { actionBlob } = props.item.options
      if (files && actionBlob) {
        const list = files.filter(m => m.id && (!m.url || m.url.indexOf('blob:') !== -1))
        list.forEach(file => {
          if (getFileType(file).includes('image/')) {
            file.url = ''
            proxy.$axios.preview(actionBlob + '/' + file.id).then(res => {
              file.url = res
            })
          }
        })
      }
      fileList.value = files || []
      console.log('fileList.value :>> ', fileList.value)
    }

    /** 下载文件，移动端全部远程下载，PC端照片采用downloadByBlob原下载方式 */
    const downloadFile = (file, mobile) => {
      if (mobile) {
        const { actionBlob } = props.item.options
        // const remoteUrl = proxy.$axios.getUrl(actionBlob + '/' + file.id)
        const extFileName = file.name.substring(file.name.lastIndexOf('.') + 1)
        const params = {
          fileName: file.uid || file.id, // 文件名
          fileType: extFileName, // 文件类型  doc, docx, xls, xlsx, ppt, pptx, pdf
          url: '' // 下载资源的 url，完整的url地址 https://xxxxxx.xx
        }
        if (window.ECampus) {
          proxy.$axios.preview(actionBlob + '/' + file.id).then(res => {
            params.url = res
            window.ECampus.downloadFile(params)
          })
        } else {
          proxy.$axios.download(actionBlob + '/' + file.id)
        }
      } else {
        if (getFileType(file).includes('image/')) {
          downloadByBlob(file.url, file.name)
        } else {
          const { actionBlob } = props.item.options
          proxy.$axios.download(actionBlob + '/' + file.id)
        }
      }
    }

    onMounted(() => {
      const { camera } = props.item.options
      if (camera && fieldRef) { fieldRef.value.$refs.uploadRef.$refs.inputRef.setAttribute('capture', 'camera') }
    })

    watch(() => props.modelValue, (files) => {
      if (files) {
        setFileList(files)
      }
    }, { immediate: true })

    // setTimeout(() => {
    //   emit('update:modelValue', [
    //     {
    //       uid: 1663834651944,
    //       name: 'food1.doc',
    //       type: 'application/msword',
    //       size: 400960,
    //       id: '00098cf4-60f5-4630-b1f6-d3d567bd1a7d',
    //       url: ''
    //     }, {
    //       uid: 1663834651945,
    //       name: 'food2.jpeg',
    //       type: 'image/jpeg',
    //       size: 400960,
    //       id: '',
    //       url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'
    //     }
    //   ])
    // }, 3000)

    /** 移除图片 */
    const handleRemove = (file) => {
      fileList.value.splice(fileList.value.indexOf(file), 1)
      // emit('update:modelValue', fileList.value)
    }
    /** 预览图片 */
    const handlePictureCardPreview = (file) => {
      if (props.h5) {
        ImagePreview({
          images: [file.url],
          closeable: true,
          showIndex: false
        })
      } else {
        if (!preview.value) return
        const index = fileList.value.findIndex(x => x === file)
        previewIndex.value = index
        document.body.style.overflow = 'hidden'
        showViewer.value = true
      }
    }

    /** 上传文件之前的钩子 */
    const handleBeforeUpload = async(file) => {
      /** 判断照片格式 */
      const fileTypes = props.item.options.fileTypes || []
      const extFileName = file.name.substring(file.name.lastIndexOf('.') + 1)
      if (!fileTypes.some(ext => extFileName.toLowerCase() === ext.toLowerCase())) {
        if (props.h5) {
          Toast({
            message: `不支持格式：${file.type}`,
            icon: 'info-o',
            iconSize: '20px'
          })
        } else {
          proxy.$message.error(`不支持格式：${file.type}`)
        }
        return false
      }
      /** 判断文件大小 */
      const fileMaxSize = props.item.options.fileMaxSize || 5
      if (file.size >= Number(fileMaxSize) * 1024 * 1024) {
        if (props.h5) {
          Toast({
            message: `文件大小已超出：${fileMaxSize}MB`,
            icon: 'info-o',
            iconSize: '20px'
          })
        } else {
          proxy.$message.error(`文件大小已超出：${fileMaxSize}MB`)
        }
        return false
      }
      /** 图片压缩处理 */
      if (props.item.options.reduce && file.type.includes('image')) {
        const newfile = await pressImg(file, 0.8).catch(() => {
          if (props.h5) {
            Toast({
              message: '图片压缩错误！',
              icon: 'info-o',
              iconSize: '20px'
            })
          } else {
            proxy.$message.error('图片压缩错误！')
          }
          return false
        })
        return newfile
      }
    }
    /** 文件上传成功时的钩子 */
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log('handleOnSuccess :>> ', response)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      // 回写id
      const { size, id, url } = response
      if (size) uploadFile.size = size
      if (id) uploadFile.id = id
      if (url) uploadFile.url = url
      uploadFile.type = uploadFile.raw.type

      const list = uploadFiles.map(m => {
        const { uid, name, type, size, id, url } = m
        return { uid, name, type, size, id, url }
      })
      emit('update:modelValue', list)
    }
    /** 文件上传失败时的钩子 */
    const handleOnError = (error, uploadFile, uploadFiles) => {
      console.log('handleOnError :>> ', error)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      if (props.h5) {
        Toast({
          message: '上传失败！',
          icon: 'info-o',
          iconSize: '20px'
        })
      } else {
        proxy.$message.error('上传失败！')
      }
    }
    /** 当超出限制时，执行的钩子函数 */
    const handleOnExceed = () => {
      if (props.h5) {
        Toast({
          message: `最大上传数量(${props.item.options.limit})已超出.`,
          icon: 'info-o',
          iconSize: '20px'
        })
      } else {
        proxy.$message.error(`最大上传数量(${props.item.options.limit})已超出.`)
      }
    }
    /** 覆盖默认的 Xhr 行为 */
    const handleHttpRequest = (options) => {
      console.log('options :>> ', options, fileList)
      const file = fileList.value.find(m => m.uid === options.file.uid)
      file.status = 'uploading'

      const config = {
        'Content-Type': 'multipart/form-data',
        timeout: 999999,
        onUploadProgress: progressEvent => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2))
        }
      }

      const formdata = new FormData()
      formdata.append('file', options.file)

      proxy.$axios.post(options.action, formdata, config)
        .then(res => {
          file.progress = 'success'
          options.onSuccess(res)
        })
        .catch(error => {
          console.log('error :>> ', error)
          file.progress = 'warning'
          options.onError(error)
        })
    }

    /** 超出上传文件数量时，隐藏上传按钮 */
    const hiddenUploadBtn = computed(() => {
      return fileList.value.length >= props.item.options.limit
    })

    const uploadBtn = ref(null)
    const clickRightIcon = () => {
      uploadBtn.value.$.vnode.el?.click()
    }

    return {
      fieldRef,
      preview,
      imageIndex,
      showViewer,
      previewSrcList,
      fileList,
      uploadBtn,
      accept,
      hiddenUploadBtn,
      getFileType,
      getIconByFileType,
      downloadFile,
      downloadByBlob,
      savePicture,
      closeViewer,
      handleRemove,
      handlePictureCardPreview,
      handleBeforeUpload,
      handleOnSuccess,
      handleOnError,
      handleOnExceed,
      handleHttpRequest,
      clickRightIcon,
      ...field(props, emit)
    }
  }
}
</script>

<style lang="scss" scoped>
  .flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .ep-fileupload {
    .el-upload-list--picture {
      .el-upload-list__item-actions {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        cursor: default;
        display: inline-flex;
        justify-content: flex-start;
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

      .el-upload-list__item-name {
        line-height: 16px;
      }

      .el-upload-list__item-thumbnail {
        margin: 0;
        width: 30px;
        height: 30px;
        z-index: auto;
      }

      .el-upload-list__item-actions span {
        display: none;
        cursor: pointer;
        &.el-upload-list__item-preview{
          width: 50%;
          padding-left: 8px;
        }

        &.el-upload-list__item-action{
          color: var(--el-text-color-regular);
          border-radius: 2px;

          &:hover {
            background-color: rgba(0, 0, 0, 0.05);
          }
        }

        .action-icon {
          margin: 5px;
        }
      }

      .el-icon--close {
        z-index: 1;
      }
    }

    .el-upload__tip {
      font-size: 12px;
      color: var(--el-color-info);
      margin-top: 7px;
    }

    :deep .hiddenUploadBtn .el-upload-list .el-upload--picture-card {
      display: none !important;
    }

    :deep .el-upload-list--picture-card {
      .el-upload-list__item {
        width: 100px !important;
        height: 100px !important;
      }
      .el-upload--picture-card {
        width: 100px !important;
        height: 100px !important;
      }

      .el-upload-list__item-thumbnail {
        height: auto !important;
      }
    }

    :deep .el-progress__text {
      color: #fff;
    }

    :deep .el-upload-list--picture-card {
      .el-upload-list__item {
        width: 100px !important;
        height: 100px !important;
      }
      .el-upload--picture-card {
        width: 100px !important;
        height: 100px !important;
      }

      .el-upload-list__item-thumbnail {
        height: auto !important;
      }
    }
  }

  .van-upload__tip {
    font-size: 12px;
    color: var(--el-color-info);
    margin-top: 7px;
  }

  :deep .el-progress__text {
    color: #fff;
  }

  .m-van-cell.picture-card {
    position: relative;
    display: flex;
    flex-direction: column;

    :deep .hiddenUploadBtn .el-upload-list .el-upload--picture-card {
      display: none !important;
    }

    :deep .van-cell__value.van-field__value {
      margin-top: 8px;
    }
    :deep .el-upload-list__item {
      width: 74px !important;
      height: 74px !important;
    }
    :deep .el-upload-list--picture-card {
      width: 100%;
    }
    :deep .el-upload.el-upload--picture-card {
      width: 74px !important;
      height: 74px !important;
    }
  }
  .m-van-cell.picture {
    display: flex;
    flex-direction: column;

    .el-upload-list__item-actions {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      cursor: default;
      display: inline-flex;
      justify-content: flex-start;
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

    .el-upload-list__item-name {
      line-height: 16px;
    }

    .el-upload-list__item-thumbnail {
      margin: 0;
      width: 30px;
      height: 30px;
      z-index: auto;
    }

    .el-upload-list__item-actions span {
      display: none;
      cursor: pointer;
      &.el-upload-list__item-preview{
        width: 50%;
        padding-left: 8px;
      }

      &.el-upload-list__item-action{
        color: var(--el-text-color-regular);
        border-radius: 2px;

        &:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
      }

      .action-icon {
        margin: 5px;
      }
    }

    .el-icon--close {
      z-index: 1;
    }

    :deep .el-upload-list {
      margin: 0;
    }

    :deep .el-upload--picture {
      display: none;
    }

    :deep .van-field__right-icon {
      position: absolute;
      top: -25px;
      right: 0;
    }
  }
  .m-van-cell.text {
    display: flex;
    flex-direction: column;

    :deep .el-upload-list {
      margin: 0;
    }

    :deep .el-upload--text {
      display: none;
    }

    :deep .van-field__right-icon {
      position: absolute;
      top: -25px;
      right: 0;
    }
    :deep .el-upload-list__item .el-upload-list__item-info {
      width: 100%;
    }
  }
</style>

