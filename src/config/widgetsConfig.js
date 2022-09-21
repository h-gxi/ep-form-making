export const basicFields = [
  {
    type: 'input',
    name: '输入框',
    icon: 'input-field',
    options: {
      name: '',
      label: '',
      defaultValue: '',
      maxlength: '',
      placeholder: '',
      disabled: false,
      readonly: false,
      clearable: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'textarea',
    name: '多行输入',
    icon: 'textarea-field',
    options: {
      name: '',
      label: '',
      defaultValue: '',
      maxlength: '',
      rows: 3,
      showWordLimit: false,
      autosize: false,
      placeholder: '',
      disabled: false,
      readonly: false,
      clearable: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'number',
    name: '步进器',
    icon: 'number-field',
    options: {
      name: '',
      label: '',
      defaultValue: 0,
      min: 0,
      max: 9,
      step: 1,
      precision: 0,
      controlsPosition: '',
      placeholder: '',
      disabled: false,
      readonly: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'radio',
    name: '单选框',
    icon: 'radio-field',
    options: {
      name: '',
      label: '',
      defaultValue: 1,
      optionItems: [
        { label: 'radio 1', value: 1 },
        { label: 'radio 2', value: 2 },
        { label: 'radio 3', value: 3 },
        { label: 'radio 4', value: 4 }
      ],
      block: false,
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: ''
    }
  },
  {
    type: 'checkbox',
    name: '复选框',
    icon: 'checkbox-field',
    options: {
      name: '',
      label: '',
      defaultValue: [],
      optionItems: [
        { label: 'check 1', value: 1 },
        { label: 'check 2', value: 2 },
        { label: 'check 3', value: 3 }
      ],
      block: false,
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: ''
    }
  },
  {
    type: 'select',
    name: '选择器',
    icon: 'select-field',
    options: {
      name: '',
      label: '',
      defaultValue: '',
      optionItems: [
        { label: 'select 1', value: 1 },
        { label: 'select 2', value: 2 },
        { label: 'select 3', value: 3 }
      ],
      placeholder: '',
      disabled: false,
      clearable: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'time',
    name: '时间选择',
    icon: 'time-field',
    options: {
      name: '',
      label: '',
      defaultValue: null,
      format: 'HH:mm:ss', // 时间格式
      valueFormat: 'HH:mm:ss',
      placeholder: '',
      autowidth: false, // 拉伸宽度
      disabled: false,
      readonly: false,
      clearable: false,
      editable: true, // 文本框可输入
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'date',
    name: '日期选择',
    icon: 'date-field',
    options: {
      name: '',
      label: '',
      defaultValue: null,
      format: 'YYYY-MM-DD', // 日期显示格式
      valueFormat: 'YYYY-MM-DD', // 日期对象格式
      placeholder: '',
      autowidth: false, // 拉伸宽度
      disabled: false,
      readonly: false,
      clearable: false,
      editable: true, // 文本框可输入
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'cascader',
    name: '级联选择',
    icon: 'cascader-field',
    options: {
      name: '',
      label: '',
      defaultValue: [],
      optionItems: [
        { label: 'select 1', value: 1, children: [{ label: 'child 1', value: 11 }] },
        { label: 'select 2', value: 2 },
        { label: 'select 3', value: 3 }
      ],
      expandTrigger: 'hover', // 次级菜单的展开方式 click / hover
      placeholder: '',
      disabled: false,
      clearable: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'text',
    name: '描述文字',
    icon: 'text-field',
    notFormItem: true, // 非表单项
    options: {
      defaultValue: 'This is a text',
      size: '', // 文字大小
      color: '', // 文字颜色
      left: '', // 左边距
      right: '', // 右边距
      top: '', // 上边距
      bottom: '18px' // 下边距
    }
  },
  {
    type: 'fileupload',
    name: '文件上传',
    icon: 'fileupload',
    options: {
      name: '',
      label: '',
      defaultValue: [],
      tokenFunc: 'funcGetToken', // 凭证接口
      action: '/api/fileupload', // 上传接口
      remove: '', // 删除接口
      autowidth: false, // 拉伸宽度
      drag: true, // 拖拽上传，仅PC端
      limit: 9, // 最大数量
      fileMaxSize: 5, // 文件大小MB
      fileTypes: ['doc', 'docx', 'xls', 'xlsx'],
      uploadTip: '上传文件的大小不能超过5MB', // 提示
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onSelect: '',
      onUploadSuccess: '',
      onUploadError: '',
      onRemove: ''
    }
  },
  {
    type: 'imgupload',
    name: '照片上传',
    icon: 'imgupload',
    options: {
      name: '',
      label: '',
      defaultValue: [],
      tokenFunc: 'funcGetToken', // 凭证接口
      action: 'https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15', // 上传接口
      remove: '', // 删除接口
      limit: 9, // 最大数量
      fileMaxSize: 5, // 文件大小MB
      fileTypes: ['jpg', 'jpeg', 'png'],
      uploadTip: '上传照片的大小不能超过5MB', // 提示
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onSelect: '',
      onUploadSuccess: '',
      onUploadError: '',
      onRemove: ''
    }
  }
]

export const layoutComponents = [
  {
    type: 'grid',
    name: '栅格布局',
    icon: 'grid',
    columns: [
      {
        type: 'col',
        options: {
          span: 24,
          offset: 0,
          push: 0,
          pull: 0,
          xs: 24,
          sm: 24,
          md: 24,
          lg: 24,
          xl: 24,
          customClass: ''
        },
        list: []
      }
    ],
    options: {
      gutter: 0,
      justify: 'start',
      align: 'top',
      customClass: '',
      hidden: false,
      flex: true,
      responsive: true
    }
  },
  {
    type: 'divider',
    name: '分割线',
    icon: 'divider',
    options: {
      direction: 'horizontal',
      contentPosition: 'center',
      hidden: false
    }
  }
]
