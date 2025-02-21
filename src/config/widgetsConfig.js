export const basicFields = [
  {
    type: 'input',
    name: '文本输入',
    icon: 'input-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      type: 'text',
      min: 0, // number类型限制
      max: 9,
      maxlength: '', // 仅text类型时限制
      placeholder: '可以填写任意文本',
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
      maxlength: '3000',
      rows: 3,
      autosize: true,
      showWordLimit: true,
      ellipsis: 3, // 详情展示的行数
      expandTips: '展开',
      retractTips: '收起',
      placeholder: '可以填写任意文本',
      disabled: false,
      readonly: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    details: {
      hideLabel: false, // 是否隐藏标签名称
      extraClass: '' // 额外样式
    },
    events: {
      onChange: '',
      onFocus: '',
      onBlur: ''
    }
  },
  {
    type: 'input',
    name: '数字输入',
    icon: 'number-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      type: 'number', // number 只允许输入数字
      min: 0, // number类型限制
      max: 9999,
      placeholder: '只能填写数字',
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
    type: 'radio',
    name: '单项选择',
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
      placeholder: '请输入单选项名称',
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
    name: '多项选择',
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
      placeholder: '请输入复选项名称',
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
    name: '选择列表',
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
      defaultValue: '',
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
      defaultValue: '',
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
    name: '文字描述',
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
  },
  {
    type: 'fileupload',
    name: '附件上传',
    icon: 'fileupload',
    options: {
      name: '',
      label: '',
      width: 100,
      inputAlign: 'left', // 输入框位置
      defaultValue: [],
      btn: '添加',
      camera: false, // 手机端仅拍照上传
      action: '/api/basic/image-manage/upload', // 上传接口
      actionBlob: '/api/basic/image-manage', // 服务器地址
      reduce: true, // 使用压缩图片上传
      limit: 10, // 最大数量
      fileMaxSize: 10, // 文件大小MB
      listType: 'picture-card', // 文件列表类型
      fileTypes: ['jpg', 'xls'], // ['jpg', 'doc', 'xls', 'zip']
      tip: '最多上传10个附件', // 提示
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    },
    details: {
      hideLabel: false // 是否隐藏标签名称
    }
  },
  {
    type: 'signature',
    name: '签名',
    icon: 'signature-field',
    options: {
      name: '',
      label: '',
      width: 100,
      type: 'png',
      penColor: '#000',
      lineWidth: 3,
      backgroundColor: '',
      clearButtonText: '清空',
      confirmButtonText: '确认',
      signText: '点击去签名',
      reSignText: '重新签名',
      disabled: false,
      required: false,
      requiredMessage: '不能为空！'
    }
  }
]

export const complexFields = [
  {
    type: 'computedays',
    name: '计算时长',
    icon: 'number-field',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      placeholder: '',
      append: '天',
      selectStart: '', // 关联开始日期
      selectEnd: '', // 关联结束日期
      workdayMode: 1, // 0自然日 1工作日
      holidays: [
        '2025-01-01', // 元旦
        '2025-01-29', // 春节
        '2025-01-30', // 春节
        '2025-01-31', // 春节
        '2025-02-01', // 春节
        '2025-02-02', // 春节
        '2025-02-03', // 春节
        '2025-04-04', // 清明节
        '2025-04-05', // 清明节
        '2025-04-06', // 清明节
        '2025-05-01', // 劳动节
        '2025-05-02', // 劳动节
        '2025-05-03', // 劳动节
        '2025-06-07', // 端午节
        '2025-06-08', // 端午节
        '2025-06-09', // 端午节
        '2025-09-13', // 中秋节
        '2025-09-14', // 中秋节
        '2025-09-15', // 中秋节
        '2025-10-01', // 国庆节
        '2025-10-02', // 国庆节
        '2025-10-03', // 国庆节
        '2025-10-04', // 国庆节
        '2025-10-05', // 国庆节
        '2025-10-06', // 国庆节
        '2025-10-07' // 国庆节
      ],
      workdays: [
        '2025-02-08', // 调休工作日（春节）
        '2025-02-09', // 调休工作日（春节）
        '2025-04-27', // 调休工作日（劳动节）
        '2025-05-04', // 调休工作日（劳动节）
        '2025-09-28', // 调休工作日（国庆节）
        '2025-10-11' // 调休工作日（国庆节）
      ],
      workTime: [
        { start: '09:00', end: '12:00' },
        { start: '13:00', end: '18:00' }
      ]
    }
  },
  {
    type: 'card',
    name: '请假组件',
    icon: 'leave',
    options: {
      name: 'leave',
      width: 100
    },
    hideOptions: ['labelPosition', 'inputAlign'],
    components: [
      {
        type: 'select',
        name: '选择器',
        icon: 'select-field',
        options: {
          name: 'Type',
          label: '请假类型',
          width: 100,
          defaultValue: '',
          optionItems: [{ label: '年假', value: '1' }, { label: '事假', value: '2' }, { label: '病假', value: '3' }, { label: '调休假', value: '4' }, { label: '婚假', value: '5' }, { label: '丧假', value: '6' }, { label: '产假', value: '7' }, { label: '陪产假', value: '8' }, { label: '产检假', value: '9' }, { label: '哺乳假', value: '10' }, { label: '陪考假', value: '11' }, { label: '其他', value: '12' }],
          source: 'static',
          action: '/api/basic/approval/leave-types',
          placeholder: '请选择',
          required: true,
          requiredMessage: '请选择请假类型'
        },
        hideOptions: ['name', 'width', 'source', 'action', 'max', 'required', 'requiredMessage']
      },
      {
        type: 'date',
        name: '日期选择',
        icon: 'date-field',
        options: {
          name: 'BTime',
          label: '开始时间',
          width: 100,
          defaultValue: '',
          type: 'datetime',
          format: '',
          placeholder: '请选择',
          required: true,
          requiredMessage: '请选择开始时间'
        },
        hideOptions: ['name', 'width', 'defaultValue', 'required', 'requiredMessage'],
        events: {
          onChange: "// 计算工作日天数，由百度AI自动生成\r\nfunction getWorkingDays(startDate, endDate) {\r\n  var workingDays = 0; // 初始化工作日为零\r\n\r\n  while (endDate >= startDate) {\r\n    if (!isWeekend(endDate)) { // 判断当前日期是否为周六或周日\r\n      workingDays++; // 如果不是周六或周日则加1\r\n    }\r\n\r\n    endDate.setDate(endDate.getDate() - 1); // 将结束日期向前移动一天\r\n  }\r\n\r\n  return workingDays;\r\n}\r\n// 定义 isWeekend 函数，判断传入的日期是否为周六或周日\r\nfunction isWeekend(date) {\r\n  var dayOfWeek = date.getDay(); // 获取星期几，其中 0 表示周日，6 表示周六\r\n  return dayOfWeek === 0 || dayOfWeek === 6;\r\n}\r\n// 自动计算请假时长\r\nconst { BTime, ETime, leaveDays } = formData;\r\nif (BTime && ETime) {\r\n  const startTime = new Date(BTime.replace(/\\s/, \"T\")); // 开始时间\r\n  const endTime = new Date(ETime.replace(/\\s/, \"T\")); // 结束时间\r\n  const diffDays = getWorkingDays(startTime, endTime);\r\n  formData['leaveDays'] = String(diffDays); // 这里给请假时长组件自动写入值\r\n}",
          onValidate: "const { BTime, ETime } = formData;\r\nif(BTime && ETime) {\r\n  const startTime = new Date(BTime.replace(/\\s/, \"T\")); // 开始时间\r\n  const endTime = new Date(ETime.replace(/\\s/, \"T\")); // 结束时间\r\n  if(startTime >= endTime) {\r\n    callback('开始时间不能大于结束时间')\r\n  }\r\n}\r\ncallback()"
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
          defaultValue: '',
          type: 'datetime',
          format: '',
          placeholder: '请选择',
          required: true,
          requiredMessage: '请选择结束时间'
        },
        hideOptions: ['name', 'width', 'defaultValue', 'required', 'requiredMessage'],
        events: {
          onChange: "// 计算工作日天数，由百度AI自动生成\r\nfunction getWorkingDays(startDate, endDate) {\r\n  var workingDays = 0; // 初始化工作日为零\r\n\r\n  while (endDate >= startDate) {\r\n    if (!isWeekend(endDate)) { // 判断当前日期是否为周六或周日\r\n      workingDays++; // 如果不是周六或周日则加1\r\n    }\r\n\r\n    endDate.setDate(endDate.getDate() - 1); // 将结束日期向前移动一天\r\n  }\r\n\r\n  return workingDays;\r\n}\r\n// 定义 isWeekend 函数，判断传入的日期是否为周六或周日\r\nfunction isWeekend(date) {\r\n  var dayOfWeek = date.getDay(); // 获取星期几，其中 0 表示周日，6 表示周六\r\n  return dayOfWeek === 0 || dayOfWeek === 6;\r\n}\r\n// 自动计算请假时长\r\nconst { BTime, ETime, leaveDays } = formData;\r\nif (BTime && ETime) {\r\n  const startTime = new Date(BTime.replace(/\\s/, \"T\")); // 开始时间\r\n  const endTime = new Date(ETime.replace(/\\s/, \"T\")); // 结束时间\r\n  const diffDays = getWorkingDays(startTime, endTime);\r\n  formData['leaveDays'] = String(diffDays); // 这里给请假时长组件自动写入值\r\n}"
        }
      },
      {
        type: 'input',
        name: '输入框',
        icon: 'input-field',
        options: {
          name: 'leaveDays',
          label: '请假时长',
          width: 100,
          defaultValue: '0',
          type: 'number',
          min: 0,
          max: 30,
          maxlength: '',
          placeholder: '',
          append: '天',
          readonly: true,
          required: true,
          requiredMessage: '请输入请假时长'
        },
        hideOptions: ['name', 'width', 'defaultValue', 'type', 'min', 'max', 'required', 'requiredMessage'],
        events: {
          onValidate: "// 计算工作日天数，由百度AI自动生成\r\nfunction getWorkingDays(startDate, endDate) {\r\n  var workingDays = 0; // 初始化工作日为零\r\n\r\n  while (endDate >= startDate) {\r\n    if (!isWeekend(endDate)) { // 判断当前日期是否为周六或周日\r\n      workingDays++; // 如果不是周六或周日则加1\r\n    }\r\n\r\n    endDate.setDate(endDate.getDate() - 1); // 将结束日期向前移动一天\r\n  }\r\n\r\n  return workingDays;\r\n}\r\n\r\n// 定义 isWeekend 函数，判断传入的日期是否为周六或周日\r\nfunction isWeekend(date) {\r\n  var dayOfWeek = date.getDay(); // 获取星期几，其中 0 表示周日，6 表示周六\r\n  return dayOfWeek === 0 || dayOfWeek === 6;\r\n}\r\n\r\n// 请假时长组件自定义校验，不需要验证可以删除以下代码\r\nif (value === '') {\r\n  callback(new Error('请输入请假时长'))\r\n} else {\r\n  const { BTime, ETime, leaveDays } = formData;\r\n  if (BTime && ETime) {\r\n    const startTime = new Date(BTime.replace(/\\s/, \"T\")); // 开始时间\r\n    const endTime = new Date(ETime.replace(/\\s/, \"T\")); // 结束时间\r\n    const diffDays = getWorkingDays(startTime, endTime)\r\n    if (leaveDays != diffDays) {\r\n      callback('请假时长不一致')\r\n    }\r\n  }\r\n  callback()\r\n}"
        }
      },
      {
        type: 'textarea',
        name: '多行输入',
        icon: 'textarea-field',
        options: {
          name: 'remark',
          label: '请假事由',
          width: 100,
          labelPosition: 'top',
          inputAlign: 'left',
          defaultValue: '',
          maxlength: '100',
          rows: 3,
          autosize: false,
          placeholder: '请输入',
          required: false,
          requiredMessage: '不能为空！'
        },
        hideOptions: ['name', 'width', 'defaultValue', 'required', 'requiredMessage']
      },
      { type: 'fileupload',
        name: '附件',
        icon: 'fileupload',
        options: {
          name: 'fileupload103853',
          label: '附件',
          width: 100,
          labelPosition: 'top',
          inputAlign: 'left',
          defaultValue: [],
          btn: '添加',
          camera: false,
          action: '/api/basic/image-manage/upload',
          actionBlob: '/api/basic/image-manage',
          reduce: true,
          limit: 10,
          fileMaxSize: 10,
          listType: 'picture-card',
          fileTypes: ['jpg', 'doc', 'xls', 'zip'],
          tip: '最多上传10个附件',
          isHide: false,
          disabled: false,
          required: false,
          requiredMessage: '不能为空！'
        },
        hideOptions: ['name', 'width', 'defaultValue', 'action', 'actionBlob', 'disabled', 'required', 'requiredMessage']
      }
    ]
  },
  {
    type: 'correlation',
    name: '关联审批',
    icon: 'correlation',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: [],
      selectType: false, // 可选范围 默认全部
      selectRange: [], // 选择审批
      limit: 10, // 最大数量
      tip: '最多关联10个审批', // 提示
      required: false,
      requiredMessage: '不能为空！'
    }
  },
  {
    type: 'amount',
    name: '金额',
    icon: 'amount',
    options: {
      name: '',
      label: '',
      width: 100,
      min: 0,
      max: 999999999999999,
      decimalPlaces: 2, // 精度
      omitEndZero: true, // 省略末尾0
      selectUpperSumName: '', // 关联大写金额
      placeholder: '请输入金额',
      readonly: false,
      required: false,
      requiredMessage: '不能为空！'
    }
  },
  {
    type: 'input',
    name: '大写金额',
    icon: 'amount',
    options: {
      name: '',
      label: '',
      width: 100,
      defaultValue: '',
      type: 'text',
      maxlength: '20',
      selectSumName: '', // 关联金额
      placeholder: '请输入大写金额',
      readonly: false,
      required: false,
      requiredMessage: '不能为空！'
    }
  }
]
