# ep-form-making

#### 介绍

基于element-plus、vant3封装的可拖拽表单设计器，低代码框架，组件同时支持PC端和移动端适配展示。

#### 使用说明

```html
npm install ep-form-making --save

// Export EpFormMaking and RenderFrom components by default
import epFormMaking from 'ep-form-making'
import 'ep-form-making/lib/style.css'

// If you do not need FormMaking in the current project, you can use the RenderFrom component
// import renderFrom from 'ep-form-making/lib/render/index.umd.js'
// import 'ep-form-making/lib/render/style.css'

const app = createApp(App)
// ...
app.use(epFormMaking) // use 第二个参数注册组件name，默认值'EpFormMaking'
// app.use(renderFrom)
app.mount('#app')
```

表单设计器组件:

```html
<ep-form-making />

/** 选项参数 */
options: {
  customShow: true, // 显示表单模板
  nameReadonly: false, // 禁止修改组件名称
  clearButtonShow: true, // 显示清空按钮
  previewButtonShow: true, // 显示预览按钮
  exportJsonButtonShow: true // 显示导出JSON按钮
}

/** 隐藏组件 */
hideFields: ['fileupload', 'imgupload']
```

render-form组件:

```html
<render-form ref="previewRef" :json-object="state" :h5="true" />

/** Json表单配置 */
jsonObject: {
  widgetList: [],
  formConfig: {}
}

/** 表单数据 */
formData: {}

/** 是否渲染H5 UI组件 */
h5: 默认false

/** 获取表单数据 */
const getFormModel = () => {
  return new Promise((resolve, reject) => {
    widgetFormRef.value.validate().then(() => {
      resolve(formModel.value)
    }).catch((error) => {
      reject(error)
    })
  })
}

/** 清空表单数据 */
const clearFormModel = () => {
  if (props.h5) {
    formModel.value = {} // vant不会重置绑定数据
    widgetFormRef.value.resetValidation()
  } else {
    widgetFormRef.value.resetFields()
  }
}
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
