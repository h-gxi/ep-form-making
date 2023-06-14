/**
 * 解析base64中的数据信息
 * @param {String} base64
 * @returns
 */
function parseBase64(base64) {
  const arr = base64.split(',')
  const mime = arr[0].match(/:(.*?);/)[1]

  return {
    mime,
    data: arr[1]
  }
}

/**
 * base64转Uint8
 * @param {String} base64
 * @returns
 */
function base64ToUint8Array(base64) {
  const parsedBase64 = parseBase64(base64)

  const bstr = atob(parsedBase64.data)
  let n = bstr.length
  const u8arr = new Uint8Array(n)

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }

  return u8arr
}

/**
 * 将base64转换为blob
 * @param {String} base64
 * @returns
 */
function base64ToBlob(base64) {
  const parsedBase64 = parseBase64(base64)
  const u8arr = base64ToUint8Array(base64)
  return new Blob([u8arr], { type: parsedBase64.mime })
}

/**
 * 将blob转换为file
 * @param {Blob} blobData
 * @param {String} fileName	  文件名
 * @returns
 */
function blobToFile(blobData, fileName) {
  const date = new Date()

  blobData.lastModifiedDate = date
  blobData.lastModified = date.getTime()
  blobData.name = fileName

  return blobData
}

/**
 * base64 转 File
 * @param {String} base64
 * @param {String} fileName	  文件名
 * @param {String} mimeType	  [可选]文件类型，默认为base64中的类型
 * @returns
 */
function base64ToFile(base64, fileName, mimeType = null) {
  let file = null

  // 浏览器兼容
  if (window.File !== undefined) {
    const parsedBase64 = parseBase64(base64)
    const u8arr = base64ToUint8Array(base64)
    file = new File([u8arr], fileName, {
      type: parsedBase64.mime
    })
  } else {
    file = blobToFile(base64ToBlob(base64), fileName)
  }

  return file
}

/**
 * 获取文件的Base64
 * @param {File} file  文件
 */
function fileToBase64(file) {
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

/**
 * 图片压缩和尺寸裁剪
 * @param file          {File}      图片文件
 * @param quality       {Number}    生成图片质量，0.0~1.0之间，质量越小、文件越小、图片越模糊，默认1.0
 * @param sizeThreshold {Number}    [可选]大小阈值，单位：B，默认500K
 * @param targetWidth   {Number}    [可选]生成图片的宽度，单位：px，默认800
 * @param targetHeight  {Number}    [可选]生成图片的高度，单位：px，默认值按宽度自适应获取
 */
async function pressImg(file, quality = 1.0, sizeThreshold = 512000, targetWidth = 800, targetHeight = null) {
  return new Promise((resolve, reject) => {
    if (!file.type.includes('image')) {
      resolve('文件格式非图片')
    } else {
      fileToBase64(file).then(base64 => {
        if (base64) {
          const image = new Image()
          image.src = base64
          image.onload = function() {
            // 大小、宽度均小于阈值，则不需处理，返回原文件
            if (file.size <= sizeThreshold && this.width <= targetWidth) {
              resolve(file)
            } else {
              const canvas = document.createElement('canvas')
              const context = canvas.getContext('2d')
              const scale = this.width / this.height
              canvas.width = targetWidth
              canvas.height = targetHeight || (targetWidth / scale)
              context.drawImage(image, 0, 0, canvas.width, canvas.height)
              const dataURL = canvas.toDataURL(file.type, quality)
              const newFile = base64ToFile(dataURL, file.name)
              resolve(newFile)
            }
          }
        } else {
          resolve('图片转换异常')
        }
      }).catch(error => {
        reject(error)
      })
    }
  })
}

/**
 * 递归缩放，图片不失真
 * @param {*} base64
 * @returns
 */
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

export { base64ToFile, suofang, pressImg }
