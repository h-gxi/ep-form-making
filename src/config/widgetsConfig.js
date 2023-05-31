export const basicFields = [
  {
    type: 'input',
    name: '输入框',
    icon: 'input-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      type: 'text', // number 只允许输入数字
      min: 0, // number类型限制
      max: 9,
      maxlength: '', // 仅text类型时限制
      placeholder: '请输入内容',
      append: '',
      disabled: false,
      readonly: false,
      clearable: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: '',
      onValidate: ''
    }
  },
  {
    type: 'textarea',
    name: '多行输入',
    icon: 'textarea-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      maxlength: '100',
      rows: 2,
      autosize: false,
      showWordLimit: true,
      placeholder: '请输入多行内容',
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
    type: 'number',
    name: '步进器',
    icon: 'number-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: 0,
      min: 0,
      max: 9,
      step: 1,
      precision: 0, // 精度
      controlsPosition: '', // pc按钮位置
      themeRound: false, // h5圆角风格
      disabled: false,
      readonly: false, // h5不支持，disable-plus、disable-minus、disable-input代替
      required: false,
      requiredMessage: '不能为空！'
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: '',
      onValidate: ''
    }
  },
  {
    type: 'radio',
    name: '单选框',
    icon: 'radio-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '1',
      optionItems: [
        { label: 'radio 1', value: '1' },
        { label: 'radio 2', value: '2' },
        { label: 'radio 3', value: '3' }
      ],
      horizontal: false, // 水平排列
      styleButton: false, // pc按钮样式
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
      width: 100,
      defaultValue: [],
      optionItems: [
        { label: 'checkbox 1', value: '1' },
        { label: 'checkbox 2', value: '2' },
        { label: 'checkbox 3', value: '3' }
      ],
      horizontal: false, // 水平排列
      styleButton: false, // pc按钮样式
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
      width: 100,
      defaultValue: '1',
      optionItems: [
        { label: 'select 1', value: '1' },
        { label: 'select 2', value: '2' },
        { label: 'select 3', value: '3' }
      ],
      source: 'static', // 数据来源：static静态数据 dynamic动态数据
      action: '', // 动态数据api接口地址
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
      width: 100,
      defaultValue: null,
      format: '', // 时间格式
      placeholder: '',
      autowidth: true, // 拉伸宽度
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
      onBlur: '',
      onValidate: ''
    }
  },
  {
    type: 'date',
    name: '日期选择',
    icon: 'date-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: null,
      type: 'datetime', // 时间类型
      format: '', // 时间格式
      placeholder: '',
      autowidth: true, // 拉伸宽度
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
      onBlur: '',
      onValidate: ''
    }
  },
  {
    type: 'cascader',
    name: '级联选择',
    icon: 'cascader-field',
    options: {
      name: '',
      label: '',
      width: 100,
      // defaultValue: [],
      optionItems: [
        { label: 'select 1', value: 1, children: [{ label: 'child 1', value: 11 }] },
        { label: 'select 2', value: 2 },
        { label: 'select 3', value: 3 }
      ],
      expandTrigger: 'hover', // 展开方式 click / hover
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
    type: 'text',
    name: '描述文字',
    icon: 'text-field',
    notFormItem: true, // 非表单项
    options: {
      width: 100,
      defaultValue: 'This is a text',
      size: '', // 文字大小
      color: '', // 文字颜色
      left: '', // 左边距
      right: '', // 右边距
      top: '', // 上边距
      bottom: '18px' // 下边距
    }
  }

]

export const complexFields = [
  // {
  //   type: 'fileupload',
  //   name: '文件上传',
  //   icon: 'fileupload',
  //   options: {
  //     name: '',
  //     label: '',
  //     width: 100,
  //     // defaultValue: [],
  //     tokenFunc: 'funcGetToken', // 凭证接口
  //     action: '/api/fileupload', // 上传接口
  //     remove: '', // 删除接口
  //     autowidth: true, // 拉伸宽度
  //     drag: true, // 拖拽上传，仅PC端
  //     limit: 9, // 最大数量
  //     fileMaxSize: 5, // 文件大小MB
  //     fileTypes: ['doc', 'docx', 'xls', 'xlsx'],
  //     uploadTip: '上传文件的大小不能超过5MB', // 提示
  //     disabled: false,
  //     required: false,
  //     requiredMessage: '不能为空！'
  //   },
  //   events: {
  //     onSuccess: '',
  //     onRemove: ''
  //   }
  // },
  {
    type: 'imgupload',
    name: '照片上传',
    icon: 'imgupload',
    options: {
      name: 'files',
      label: '',
      width: 100,
      defaultValue: [],
      isReadonly: true, // 自定义组件禁止修改
      btn: 'Upload',
      action: '/api/imgupload/upload', // 上传接口
      imageManage: '', // 图片服务器地址 https://k12wx.xzxyun.com/api/basic/image-manage
      autowidth: true, // 拉伸宽度
      base64: true, // 使用base64压缩图片上传
      limit: 9, // 最大数量
      fileMaxSize: 10, // 文件大小MB
      fileTypes: ['jpg', 'jpeg', 'png'],
      uploadTip: '上传照片的大小不能超过10MB', // 提示
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    }
  },
  {
    type: 'card',
    name: '请假组件',
    icon: 'leave',
    options: {
      name: 'leave',
      width: 100,
      isReadonly: true // 自定义组件禁止修改
    },
    components: [
      // {
      //   type: 'select',
      //   name: '选择器',
      //   icon: 'select-field',
      //   options: {
      //     name: 'Type',
      //     label: '请假类型',
      //     width: 100,
      //     defaultValue: null,
      //     optionItems: [{ label: '年假', value: '1' }, { label: '事假', value: '2' }, { label: '病假', value: '3' }, { label: '调休假', value: 4 }, { label: '婚假', value: 5 }, { label: '丧假', value: 6 }, { label: '产假', value: 7 }, { label: '陪产假', value: 8 }, { label: '产检假', value: 9 }, { label: '哺乳假', value: 10 }, { label: '陪考假', value: 11 }, { label: '其他', value: 12 }],
      //     source: 'static',
      //     action: '/api/basic/approval/leave-types',
      //     placeholder: '请选择',
      //     isReadonly: true, // 自定义组件禁止修改
      //     required: true,
      //     requiredMessage: '请选择请假类型'
      //   },
      //   events: {
      //     onChange: '',
      //     onFocus: '',
      //     onBlur: ''
      //   }
      // },
      {
        type: 'date',
        name: '日期选择',
        icon: 'date-field',
        options: {
          name: 'BTime',
          label: '开始时间',
          width: 100,
          defaultValue: null,
          type: 'datetime',
          format: '',
          placeholder: '请选择',
          isReadonly: true, // 自定义组件禁止修改
          required: true,
          requiredMessage: '请选择开始时间'
        },
        events: {
          onChange: '',
          onFocus: '',
          onBlur: '',
          onValidate: "const { BTime, ETime } = formData;\r\nif(BTime && ETime) {\r\n  const startTime = new Date(BTime); // 开始时间\r\n  const endTime = new Date(ETime); // 结束时间\r\n  if(startTime >= endTime) {\r\n    callback('开始时间不能大于结束时间')\r\n  }\r\n}\r\ncallback()"
        }
      },
      {
        type: 'date',
        name: '日期选择',
        icon: 'date-field',
        options: {
          name: 'ETime',
          label: '结束时间',
          width: 100,
          defaultValue: null,
          type: 'datetime',
          format: '',
          placeholder: '请选择',
          isReadonly: true, // 自定义组件禁止修改
          required: true,
          requiredMessage: '请选择结束时间'
        },
        events: {
          onChange: '',
          onFocus: '',
          onBlur: '',
          onValidate: ''
        }
      }
    ]
  }
]
