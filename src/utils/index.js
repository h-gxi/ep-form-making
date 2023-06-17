/** 下载文件 */
function downloadByBlob(url, name) {
  const image = new Image()
  image.setAttribute('crossOrigin', 'anonymous')
  image.src = url
  image.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(image, 0, 0, image.width, image.height)
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      download(url, name)
      // 用完释放URL对象
      URL.revokeObjectURL(url)
    })
  }
}
function download(href, name) {
  const eleLink = document.createElement('a')
  eleLink.download = name
  eleLink.href = href
  eleLink.click()
  eleLink.remove()
}

/** 获取文件类型图标 */
const getIconByFileType = (file) => {
  const type = getFileType(file)
  if (type.includes('image/')) {
    return ''
  }
  if (type === 'application/msword') {
    return 'file-doc'
  }
  if (type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return 'file-docx'
  }
  if (type === 'application/vnd.ms-excel') {
    return 'file-xls'
  }
  if (type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
    return 'file-xlsx'
  }
  if (type === 'application/vnd.ms-powerpoint') {
    return 'file-ppt'
  }
  if (type === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
    return 'file-ppt'
  }
  if (type === 'application/x-zip-compressed') {
    return 'file-zip'
  }
  return 'file-unknown'
}
/** 去文件列表中文件类型 */
const getFileType = (file) => {
  let { type } = file
  if (!type) {
    type = file.raw.type
  }
  return type || 'unknown'
}

export { getFileType, getIconByFileType, downloadByBlob }
