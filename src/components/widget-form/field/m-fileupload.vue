<template>
  <div v-if="h5">
    <van-field
      class="m-van-cell"
      :name="item.options && item.options.name"
      :label="item.options && item.options.label"
      :required="item.options && item.options.required"
      :rules="rules"
      readonly
      right-icon="add-o"
      autocomplete="off"
      @click-right-icon="clickRightIcon"
    >
      <template #input>
        <el-upload
          ref="fieldRef"
          v-model:file-list="fileList"
          list-type="picture"
          style="width: 100%;"
          accept="image/*"
          :action="item.options && item.options.action"
          :disabled="item.options && item.options.disabled"
          :limit="item.options && item.options.limit"
          :before-upload="handleBeforeUpload"
          :on-success="handleOnSuccess"
          :on-error="handleOnError"
          :on-exceed="handleOnExceed"
          :http-request="handleHttpRequest"
        >
          <el-button ref="uploadBtn" type="default">{{ item.options.btn }}</el-button>
          <template #file="{ file }">
            <div style="display: flex; width: 100%;">
              <img class="el-upload-list__item-thumbnail" :src="file.url" alt="">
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
              <label class="el-upload-list__item-status-label">
                <el-icon class="el-icon--upload-success el-icon--check"><i-ep-check /></el-icon>
              </label>
              <el-icon class="el-icon--upload-success el-icon--close"><i-ep-close @click="handleRemove(file)" /></el-icon>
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
      </template>
    </van-field>
  </div>

  <widget-form-item
    v-else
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
      :style="{width: '100%'}"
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
        <div style="display: flex; width: 100%;">
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt="">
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
import { ref, computed, watch, getCurrentInstance } from 'vue'
import props from './props'
import field from './field'
import { ImagePreview, Toast } from 'vant'
import 'vant/es/toast/style'

export default {
  name: 'MFileupload',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const fieldRef = ref(null)
    const dialogImageUrl = ref('')
    const dialogVisible = ref(false)

    watch(() => props.modelValue, (files) => {
      // 图片服务器，获取图片
      const { imageManage } = props.item.options
      if (files && imageManage) {
        const list = files.filter(m => m.imageId && !m.url)
        list.forEach(file => {
          if (file.imageId) {
            const config = {
              // baseURL: 'https://k12wx.xzxyun.com', // 测试用
              responseType: 'blob',
              headers: { xzx_preview: true }
            }
            proxy.$axios.get(imageManage + '/' + file.imageId, config).then(res => {
              const select = fileList.value.find(m => m === file)
              if (select) {
                const { config } = res
                if (config && config.responseType && config.responseType === 'blob') {
                  select.url = window.URL.createObjectURL(res.data)
                } else {
                  select.url = res
                }
              }
            })
          }
        })
      }
      fileList.value = files || []
    })

    // setTimeout(() => {
    //   emit('update:modelValue', [
    //     {
    //       uid: 1663834651944,
    //       name: 'food1.jpeg',
    //       size: 400960,
    //       imageId: '00098cf4-60f5-4630-b1f6-d3d567bd1a7d',
    //       url: ''
    //     }, {
    //       uid: 1663834651945,
    //       name: 'food2.jpeg',
    //       size: 400960,
    //       imageId: '',
    //       url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100'
    //     }
    //   ])
    // }, 3000)

    /** 上传文件列表 */
    const fileList = ref([])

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
        dialogImageUrl.value = file.url
        dialogVisible.value = true
      }
    }
    /** 上传文件之前的钩子 */
    const handleBeforeUpload = async(file) => {
      /** 判断照片格式 */
      const fileTypes = props.item.options.fileTypes || []
      if (!fileTypes.some((ext) => {
        return file.type === 'image/' + ext
      })) {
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
      /** 判断照片大小 */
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
      /** 压缩处理 */
      if (props.item.options.base64) {
        console.log('file :>> ', file)
        const resBase64 = await getBase64(file).catch(() => {
          if (props.h5) {
            Toast({
              message: '图片转换错误！',
              icon: 'info-o',
              iconSize: '20px'
            })
          } else {
            proxy.$message.error('图片转换错误！')
          }
          return false
        })
        const fileBase64 = await suofang(resBase64).catch(() => {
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
        const _file = fileList.value.find(m => m.uid === file.uid)
        _file.image = fileBase64.split(',')[1]
      }
    }
    /** 文件上传成功时的钩子 */
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log('handleOnSuccess :>> ', response)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      // 回写imageId
      const { uid, name, size, imageId, url } = response
      if (size) uploadFile.size = size
      if (imageId) uploadFile.imageId = imageId
      if (url) uploadFile.url = url

      const list = uploadFiles.map(m => {
        const { uid, name, size, imageId, url } = m
        return { uid, name, size, imageId, url }
      })
      emit('update:modelValue', list)
    }
    /** 文件上传失败时的钩子 */
    const handleOnError = (error, uploadFile, uploadFiles) => {
      console.log('handleOnError :>> ', error)
      console.log('uploadFile :>> ', uploadFile)
      console.log('uploadFiles :>> ', uploadFiles)
      console.log('fileList :>> ', fileList)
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
        timeout: 999999,
        onUploadProgress: progressEvent => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2))
        }
      }

      if (props.item.options.base64) {
        const { image } = file
        proxy.$axios.post(options.action, { image }, config)
          .then(response => {
            file.progress = 'success'
            const { data } = response
            const { success, result } = data
            if (success) {
              setTimeout(() => { options.onSuccess(result) }, 1000)
            } else {
              setTimeout(() => { options.onSuccess(response) }, 1000)
            }
          })
          .catch(error => {
            // console.log('error :>> ', error)
            // file.progress = 'success'
            // setTimeout(() => { options.onSuccess({ imageId: '000b43b1-e319-477f-85bd-bbcbc7d3c2ef' }) }, 1000) // 测试用
            file.progress = 'warning'
            setTimeout(() => { options.onError(error) }, 1000)
          })
      } else {
        config['Content-Type'] = 'multipart/form-data'

        const formdata = new FormData()
        formdata.append('uid', options.file.uid)
        formdata.append('file', options.file)

        proxy.$axios.post(options.action, formdata, config)
          .then(response => {
            file.progress = 'success'
            setTimeout(() => { options.onSuccess(response) }, 1000)
          })
          .catch(error => {
            file.progress = 'warning'
            setTimeout(() => { options.onError(error) }, 1000)
          })
      }
    }

    const getBase64 = (file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        let fileResult = ''
        reader.readAsDataURL(file)
        reader.onload = function() {
          fileResult = reader.result
        }
        reader.onerror = function(error) {
          reject(error)
        }
        reader.onloadend = function() {
          resolve(fileResult)
        }
      })
    }

    const suofang = (base64) => {
      return new Promise(function(resolve, reject) {
        var scale = 0.8
        for (let index = 1 * 1024 * 1024; index < base64.length; index += 1 * 1024 * 1024) {
          scale = scale * 0.9
        }
        var _img = new Image()
        _img.src = base64
        _img.onload = async function() {
          var _canvas = document.createElement('canvas')
          var w = this.width * scale
          var h = this.height * scale
          _canvas.setAttribute('width', w)
          _canvas.setAttribute('height', h)
          _canvas.getContext('2d').drawImage(this, 0, 0, w, h)
          var base64 = _canvas.toDataURL('image/jpeg')
          if (base64.length > 500 * 1024) {
            resolve(await suofang(base64))
          } else {
            return resolve(base64)
          }
        }
      })
    }

    const uploadBtn = ref(null)
    const clickRightIcon = () => {
      uploadBtn.value.$.vnode.el?.click()
    }

    return {
      fieldRef,
      dialogImageUrl,
      dialogVisible,
      fileList,
      uploadBtn,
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

  .m-van-cell {
    display: flex;
    flex-direction: column;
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
</style>

